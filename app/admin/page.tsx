"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  Users,
  Bike,
  ClipboardList,
  LogOut,
} from "lucide-react";

import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

type Rider = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address?: string;
  dob?: string;
  cnic?: string;
  photo?: string;
  status: "Pending" | "Approved";
};

export default function AdminDashboard() {
  const router = useRouter();

  const [activeMenu, setActiveMenu] = useState("overview");
  const [loading, setLoading] = useState(true);

  const [visitors, setVisitors] = useState(0);
  const [uniqueVisitors, setUniqueVisitors] = useState(0);
  const [returningVisitors, setReturningVisitors] = useState(0);

  const [riders, setRiders] = useState<Rider[]>([]);
  const [search, setSearch] = useState("");
  const [editingRider, setEditingRider] = useState<Rider | null>(null);
  const [profilePic, setProfilePic] = useState<string | null>(null);
  const [viewRider, setViewRider] = useState<Rider | null>(null);

  /* ================= AUTH + ANALYTICS ================= */
  useEffect(() => {
    if (!localStorage.getItem("isAdmin")) {
      router.push("/admin/login");
      return;
    }

    const total = Number(localStorage.getItem("visitorsCount") || 0) + 1;
    localStorage.setItem("visitorsCount", String(total));
    setVisitors(total);

    let visitorId = localStorage.getItem("visitorId");
    let unique = JSON.parse(localStorage.getItem("uniqueVisitors") || "[]");

    if (!visitorId) {
      visitorId = `v-${Date.now()}`;
      localStorage.setItem("visitorId", visitorId);
      unique.push(visitorId);
      localStorage.setItem("uniqueVisitors", JSON.stringify(unique));
    }

    setUniqueVisitors(unique.length);
    setReturningVisitors(total - unique.length);
    setLoading(false);
  }, []);

  useEffect(() => {
    const savedPic = localStorage.getItem("adminProfilePic");
    if (savedPic) {
      setProfilePic(savedPic);
    }
  }, []);

  /* ================= RIDER SYNC ================= */
  useEffect(() => {
    const sync = () => {
      const data = JSON.parse(localStorage.getItem("riders") || "[]");
      setRiders(data);
    };
    sync();
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  const approveRider = (id: number) => {
    const updated: Rider[] = riders.map((r) =>
      r.id === id ? { ...r, status: "Approved" as const } : r
    );

    localStorage.setItem("riders", JSON.stringify(updated));
    setRiders(updated);
  };

  const deleteRider = (id: number) => {
    const updated = riders.filter((r) => r.id !== id);
    localStorage.setItem("riders", JSON.stringify(updated));
    setRiders(updated);
  };

  const handleProfileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64 = reader.result as string;
      localStorage.setItem("adminProfilePic", base64);
      setProfilePic(base64);
    };
    reader.readAsDataURL(file);
  };

  if (loading) return <div className="p-20">Loading...</div>;

  const pending = riders.filter((r) => r.status === "Pending");
  const approved = riders.filter((r) => r.status === "Approved");

  const barData = {
    labels: ["Visitors", "Approved Riders", "Pending Requests"],
    datasets: [
      {
        label: "Stats",
        data: [visitors, approved.length, pending.length],
        backgroundColor: ["#fb923c", "#22c55e", "#f97316"],
      },
    ],
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* SIDEBAR */}
      <aside className="w-72 bg-gray-900 text-white p-6 flex flex-col">
        <h2 className="text-2xl font-bold mb-8 text-center">Admin Panel</h2>

        {[
          { k: "overview", l: "Overview", i: <LayoutDashboard /> },
          { k: "users", l: "Users", i: <Users /> },
          { k: "riders", l: "Riders", i: <Bike /> },
          { k: "requests", l: "Requests", i: <ClipboardList /> },
        ].map((m) => (
          <button
            key={m.k}
            onClick={() => setActiveMenu(m.k)}
            className={`flex items-center gap-3 p-3 rounded mb-2 ${activeMenu === m.k ? "bg-orange-600" : "bg-gray-800"
              }`}
          >
            {m.i} {m.l}
          </button>
        ))}

        <button
          onClick={() => {
            localStorage.removeItem("isAdmin");
            router.push("/admin/login");
          }}
          className="mt-auto bg-red-600 p-3 rounded flex gap-3"
        >
          <LogOut /> Logout
        </button>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 p-8 overflow-y-auto">
        {/* TOP PROFILE BAR */}
        <div className="bg-white p-4 rounded-xl shadow flex justify-end items-center mb-6">
          <div className="flex items-center gap-3">
            <img
              src={profilePic || "/default-avatar.png"}
              className="w-12 h-12 rounded-full object-cover border"
              alt="Admin"
            />

            <label className="cursor-pointer text-sm text-orange-600 font-semibold">
              Change
              <input
                type="file"
                accept="image/*"
                hidden
                onChange={handleProfileChange}
              />
            </label>
          </div>
        </div>

        {/* OVERVIEW */}
        {activeMenu === "overview" && (
          <>
            <h1 className="text-3xl font-bold mb-6">Overview</h1>
            <div className="grid md:grid-cols-3 gap-6">
              <Stat title="Visitors" value={visitors} />
              <Stat title="Approved Riders" value={approved.length} />
              <Stat title="Pending Requests" value={pending.length} />
            </div>
            <div className="bg-white p-6 rounded-xl mt-8">
              <Bar data={barData} />
            </div>
          </>
        )}

        {/* USERS */}
        {activeMenu === "users" && (
          <>
            <h1 className="text-3xl font-bold mb-6">Users Analytics</h1>
            <div className="grid md:grid-cols-3 gap-6">
              <Stat title="Total Visits" value={visitors} />
              <Stat title="Unique Visitors" value={uniqueVisitors} />
              <Stat title="Returning Visitors" value={returningVisitors} />
            </div>
          </>
        )}

        {/* RIDERS */}
        {activeMenu === "riders" && (
          <div className="bg-white rounded-2xl shadow p-6">
            <div className="flex justify-between items-center mb-6">
              <h1 className="text-2xl font-bold">Approved Riders</h1>
              <span className="text-sm text-gray-500">Total: {approved.length}</span>
            </div>

            <input
              placeholder="Search by name, phone, CNIC or ID"
              className="mb-6 w-full rounded-lg border border-gray-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <div className="overflow-x-auto w-full">
              <table className="min-w-full border-separate border-spacing-y-3">
                <thead className="bg-gray-100">
                  <tr className="text-left text-sm text-gray-500">
                    <th className="px-4 py-2">ID</th>
                    <th className="px-4 py-2">Photo</th>
                    <th className="px-4 py-2">Name</th>
                    <th className="px-4 py-2">Email</th>
                    <th className="px-4 py-2">Phone</th>
                    <th className="px-4 py-2">CNIC</th>
                    <th className="px-4 py-2">DOB</th>
                    <th className="px-4 py-2">Address</th>
                    <th className="px-4 py-2">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {approved
                    .filter((r) =>
                      `${r.firstName} ${r.lastName} ${r.phone} ${r.cnic} ${r.id}`
                        .toLowerCase()
                        .includes(search.toLowerCase())
                    )
                    .map((r, index) => (
                      <tr
                        key={r.id}
                        className="bg-white shadow-sm rounded-lg text-sm hover:shadow-md transition"
                      >
                        <td className="px-4 py-3 font-medium">{String(index + 1).padStart(2, "0")}</td>
                        <td className="px-4 py-3">
                          <img
                            src={r.photo || "/default-avatar.png"}
                            className="w-10 h-10 rounded-full object-cover border"
                            alt="Rider"
                          />
                        </td>
                        <td className="px-4 py-3 font-medium">{r.firstName} {r.lastName}</td>
                        <td className="px-4 py-3">{r.email || "N/A"}</td>
                        <td className="px-4 py-3">{r.phone || "N/A"}</td>
                        <td className="px-4 py-3">{r.cnic || "N/A"}</td>
                        <td className="px-4 py-3">{r.dob || "N/A"}</td>
                        <td className="px-4 py-3">
                          <p className="max-w-[180px] truncate">{r.address || "N/A"}</p>
                          {r.address && (
                            <button
                              onClick={() => setViewRider(r)}
                              className="text-gray-500 text-lg leading-none"
                              title="View full details"
                            >
                              ⋯
                            </button>
                          )}
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex gap-2">
                            <button
                              onClick={() => setEditingRider(r)}
                              className="px-3 py-1 rounded-lg bg-blue-500 text-white hover:bg-blue-600 transition"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => confirm("Delete rider?") && deleteRider(r.id)}
                              className="px-3 py-1 rounded-lg bg-red-500 text-white hover:bg-red-600 transition"
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* REQUESTS */}
        {/* REQUESTS */}
        {activeMenu === "requests" && (
          <div className="bg-white rounded-2xl shadow p-6">
            <h1 className="text-2xl font-bold mb-6">Pending Requests</h1>

            <div className="grid gap-4">
              {pending.map((r) => (
                <div
                  key={r.id}
                  className="border rounded-xl p-4 hover:shadow transition flex flex-col md:flex-row items-start md:items-center gap-4"
                >
                  {/* Rider Photo */}
                  <img
                    src={r.photo || "/default-avatar.png"}
                    alt="Rider"
                    className="w-20 h-20 rounded-full object-cover border"
                  />

                  {/* Rider Details */}
                  <div className="flex-1 grid grid-cols-1 gap-1 text-sm">
                    <p><b>Name:</b> {r.firstName} {r.lastName}</p>
                    <p><b>Phone:</b> {r.phone}</p>
                    <p><b>DOB:</b> {r.dob}</p>
                    <p><b>Address:</b> {r.address}</p>
                    <p><b>Email:</b> {r.email}</p>
                    <p><b>CNIC:</b> {r.cnic}</p>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3 mt-2 md:mt-0">
                    <button
                      onClick={() => approveRider(r.id)}
                      className="px-4 py-2 rounded-lg bg-green-500 text-white hover:bg-green-600 transition"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => confirm("Delete request?") && deleteRider(r.id)}
                      className="px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 transition"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </main>

      {/* EDIT RIDER MODAL */}
      {editingRider && (
        <EditRiderModal
          rider={editingRider}
          onClose={() => setEditingRider(null)}
          onSave={(updated) => {
            const list = riders.map((r) =>
              r.id === updated.id ? updated : r
            );
            setRiders(list);
            localStorage.setItem("riders", JSON.stringify(list));
            setEditingRider(null);
          }}
        />
      )}

      {/* VIEW RIDER MODAL */}
      {viewRider && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl w-full max-w-xl p-6 relative">
            <button
              onClick={() => setViewRider(null)}
              className="absolute top-3 right-3 text-xl font-bold text-gray-500 hover:text-black"
            >
              ✕
            </button>

            <h2 className="text-2xl font-bold mb-4">Rider Full Information</h2>

            <div className="grid grid-cols-2 gap-3 text-sm">
              <p><b>Name:</b> {viewRider.firstName} {viewRider.lastName}</p>
              <p><b>Email:</b> {viewRider.email}</p>
              <p><b>Phone:</b> {viewRider.phone}</p>
              <p><b>CNIC:</b> {viewRider.cnic}</p>
              <p><b>DOB:</b> {viewRider.dob}</p>
              <p className="col-span-2"><b>Address:</b> {viewRider.address}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ================= COMPONENTS ================= */

const Stat = ({ title, value }: any) => (
  <motion.div className="bg-white p-6 rounded-xl shadow border-l-4 border-orange-500">
    <h2 className="font-bold">{title}</h2>
    <p className="text-3xl">{value}</p>
  </motion.div>
);

const EditRiderModal = ({
  rider,
  onClose,
  onSave,
}: {
  rider: Rider;
  onClose: () => void;
  onSave: (r: Rider) => void;
}) => {
  const [data, setData] = useState<Rider>(rider);

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
      <div className="bg-white p-6 rounded-xl w-full max-w-lg">
        <h2 className="text-xl font-bold mb-4">Edit Rider</h2>

        {["firstName", "lastName", "email", "phone", "cnic", "dob", "address"].map(
          (f) => (
            <input
              key={f}
              className="w-full border p-2 mb-2 rounded"
              value={(data as any)[f] || ""}
              onChange={(e) =>
                setData({ ...data, [f]: e.target.value })
              }
            />
          )
        )}

        <div className="flex justify-end gap-3">
          <button onClick={onClose} className="bg-gray-400 px-4 py-2 rounded">
            Cancel
          </button>
          <button
            onClick={() => onSave(data)}
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};
