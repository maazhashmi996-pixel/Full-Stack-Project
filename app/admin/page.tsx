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

export default function AdminDashboard() {
  const router = useRouter();

  const [profilePic, setProfilePic] = useState<string | null>(null);
  const [activeMenu, setActiveMenu] = useState("overview");
  const [loading, setLoading] = useState(true);

  const [visitors, setVisitors] = useState(0);
  const [riders, setRiders] = useState<any[]>([]);

  // analytics
  const [dailyVisitors, setDailyVisitors] = useState<any>({});
  const [pagesVisited, setPagesVisited] = useState<any[]>([]);
  const [lastVisit, setLastVisit] = useState("");
  const [uniqueVisitors, setUniqueVisitors] = useState(0);
  const [returningVisitors, setReturningVisitors] = useState(0);

  useEffect(() => {
    const isAdmin = localStorage.getItem("isAdmin");
    if (!isAdmin) router.push("/admin/login");

    const savedPic = localStorage.getItem("adminProfilePic");
    if (savedPic) setProfilePic(savedPic);

    // Visitors count
    let count = Number(localStorage.getItem("visitorsCount") || 0) + 1;
    localStorage.setItem("visitorsCount", String(count));
    setVisitors(count);

    // Daily visitors
    const today = new Date().toLocaleDateString();
    const daily = JSON.parse(localStorage.getItem("dailyVisitors") || "{}");
    daily[today] = (daily[today] || 0) + 1;
    localStorage.setItem("dailyVisitors", JSON.stringify(daily));
    setDailyVisitors(daily);

    // Pages visited
    const pages = JSON.parse(localStorage.getItem("pagesVisited") || "[]");
    pages.push({
      page: window.location.pathname,
      time: new Date().toLocaleTimeString(),
    });
    localStorage.setItem("pagesVisited", JSON.stringify(pages));
    setPagesVisited(pages);

    // Last visit
    const last = new Date().toLocaleString();
    setLastVisit(last);
    localStorage.setItem("lastVisit", last);

    // Unique visitors
    let visitorId = localStorage.getItem("visitorId");
    let uniqueList = JSON.parse(localStorage.getItem("uniqueVisitors") || "[]");

    if (!visitorId) {
      visitorId = `v-${Date.now()}`;
      localStorage.setItem("visitorId", visitorId);
      uniqueList.push(visitorId);
      localStorage.setItem("uniqueVisitors", JSON.stringify(uniqueList));
    }

    setUniqueVisitors(uniqueList.length);
    setReturningVisitors(count - uniqueList.length);

    // 🔥 LOAD RIDERS (FULL DETAILS)
    const storedRiders = JSON.parse(localStorage.getItem("riders") || "[]");
    setRiders(storedRiders);

    setLoading(false);
  }, []);

  // Profile image
  const handleProfileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      const img = reader.result as string;
      setProfilePic(img);
      localStorage.setItem("adminProfilePic", img);
    };
    reader.readAsDataURL(file);
  };

  // Approve rider
  const approveRider = (id: number) => {
    const updated = riders.map((r) =>
      r.id === id ? { ...r, status: "Approved" } : r
    );
    setRiders(updated);
    localStorage.setItem("riders", JSON.stringify(updated));
  };

  // Delete / Decline
  const deleteRider = (id: number) => {
    const updated = riders.filter((r) => r.id !== id);
    setRiders(updated);
    localStorage.setItem("riders", JSON.stringify(updated));
  };

  if (loading) return <div className="p-20 text-xl">Loading...</div>;

  const pending = riders.filter((r) => r.status === "Pending");
  const approved = riders.filter((r) => r.status === "Approved");

  const barData = {
    labels: ["Visitors", "Approved Riders", "Pending Requests"],
    datasets: [
      {
        label: "Statistics",
        data: [visitors, approved.length, pending.length],
        backgroundColor: ["#fb923c", "#22c55e", "#f97316"],
      },
    ],
  };

  return (
    <div className="flex h-screen bg-gray-100 overflow-hidden">
      {/* SIDEBAR */}
      <div className="w-72 bg-gray-900 text-white p-6 flex flex-col">
        <div className="text-center mb-8">
          <label htmlFor="profileUpload">
            <img
              src={profilePic || "/default-avatar.png"}
              className="w-28 h-28 rounded-full mx-auto border-4 border-orange-500 cursor-pointer object-cover"
            />
          </label>
          <input
            id="profileUpload"
            type="file"
            className="hidden"
            onChange={handleProfileChange}
          />
          <h2 className="text-xl mt-3 font-semibold">Admin Panel</h2>
        </div>

        <div className="flex-1 space-y-3">
          {[
            { key: "overview", label: "Overview", icon: <LayoutDashboard /> },
            { key: "users", label: "Users", icon: <Users /> },
            { key: "riders", label: "Riders", icon: <Bike /> },
            { key: "requests", label: "Requests", icon: <ClipboardList /> },
          ].map((item) => (
            <button
              key={item.key}
              onClick={() => setActiveMenu(item.key)}
              className={`flex items-center gap-3 w-full p-3 rounded-lg ${activeMenu === item.key ? "bg-orange-600" : "bg-gray-800"
                }`}
            >
              {item.icon} {item.label}
            </button>
          ))}
        </div>

        <button
          onClick={() => {
            localStorage.removeItem("isAdmin");
            router.push("/admin/login");
          }}
          className="flex gap-3 bg-red-600 p-3 rounded-lg mt-auto"
        >
          <LogOut /> Logout
        </button>
      </div>

      {/* MAIN */}
      <div className="flex-1 p-10 overflow-y-auto">
        {/* OVERVIEW */}
        {activeMenu === "overview" && (
          <>
            <h1 className="text-3xl font-bold mb-6">Dashboard Overview</h1>

            <div className="grid md:grid-cols-3 gap-6">
              <Stat title="Visitors" value={visitors} />
              <Stat title="Approved Riders" value={approved.length} />
              <Stat title="Pending Requests" value={pending.length} />
            </div>

            <div className="bg-white p-6 rounded-xl mt-10 shadow-lg">
              <Bar data={barData} />
            </div>
          </>
        )}

        {/* APPROVED RIDERS – FULL DETAILS */}
        {activeMenu === "riders" && (
          <>
            <h1 className="text-3xl font-bold mb-6">Approved Riders</h1>

            {approved.length === 0 ? (
              <p>No approved riders.</p>
            ) : (
              <div className="grid md:grid-cols-2 gap-6">
                {approved.map((r) => (
                  <RiderCard
                    key={r.id}
                    rider={r}
                    onDelete={deleteRider}
                  />
                ))}
              </div>
            )}
          </>
        )}

        {/* PENDING REQUESTS – FULL DETAILS */}
        {activeMenu === "requests" && (
          <>
            <h1 className="text-3xl font-bold mb-6">
              Pending Rider Requests
            </h1>

            {pending.length === 0 ? (
              <p>No pending requests.</p>
            ) : (
              <div className="grid md:grid-cols-2 gap-6">
                {pending.map((r) => (
                  <div
                    key={r.id}
                    className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-orange-500"
                  >
                    <h2 className="text-xl font-bold mb-2">
                      {r.firstName} {r.lastName}
                    </h2>

                    <p><b>Email:</b> {r.email}</p>
                    <p><b>Phone:</b> {r.phone}</p>
                    <p><b>DOB:</b> {r.dob}</p>
                    <p><b>Address:</b> {r.address}</p>
                    <p className="text-sm text-gray-500 mt-1">
                      <b>Registered At:</b> {r.createdAt}
                    </p>

                    <div className="mt-4 flex gap-3">
                      <button
                        onClick={() => approveRider(r.id)}
                        className="bg-green-600 text-white px-4 py-2 rounded"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => deleteRider(r.id)}
                        className="bg-red-600 text-white px-4 py-2 rounded"
                      >
                        Decline
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

/* REUSABLE COMPONENTS */

const Stat = ({ title, value }: any) => (
  <motion.div className="bg-white p-6 rounded-xl shadow border-l-4 border-orange-500">
    <h2 className="text-xl font-bold">{title}</h2>
    <p className="text-4xl font-extrabold mt-2">{value}</p>
  </motion.div>
);

const RiderCard = ({ rider, onDelete }: any) => (
  <div className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-green-500">
    <h2 className="text-xl font-bold mb-2">
      {rider.firstName} {rider.lastName}
    </h2>
    <p><b>Email:</b> {rider.email}</p>
    <p><b>Phone:</b> {rider.phone}</p>
    <p><b>DOB:</b> {rider.dob}</p>
    <p><b>Address:</b> {rider.address}</p>
    <p className="text-sm text-gray-500 mt-1">
      <b>Status:</b> {rider.status}
    </p>
    <p className="text-sm text-gray-500">
      <b>Created:</b> {rider.createdAt}
    </p>

    <button
      onClick={() => onDelete(rider.id)}
      className="mt-4 bg-red-600 text-white px-4 py-2 rounded"
    >
      Delete Rider
    </button>
  </div>
);
