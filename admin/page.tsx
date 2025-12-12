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
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(BarElement, CategoryScale, LinearScale, ArcElement, Tooltip, Legend);

export default function AdminDashboard() {
  const router = useRouter();

  const [profilePic, setProfilePic] = useState<string | null>(null);
  const [activeMenu, setActiveMenu] = useState("overview");
  const [loading, setLoading] = useState(true);

  const [visitors, setVisitors] = useState(0);
  const [requests, setRequests] = useState<any[]>([]);
  const [riders, setRiders] = useState<any[]>([]);

  // ⭐ Visitor Analytics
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

    // -------- VISITOR COUNTER ----------
    let count = Number(localStorage.getItem("visitorsCount") || 0) + 1;
    localStorage.setItem("visitorsCount", String(count));
    setVisitors(count);

    // -------- DAILY VISITORS ----------
    const today = new Date().toLocaleDateString();
    let daily = JSON.parse(localStorage.getItem("dailyVisitors") || "{}");

    daily[today] = (daily[today] || 0) + 1;
    localStorage.setItem("dailyVisitors", JSON.stringify(daily));
    setDailyVisitors(daily);

    // -------- PAGES VISITED ----------
    const pages = JSON.parse(localStorage.getItem("pagesVisited") || "[]");
    pages.push({
      page: window.location.pathname,
      time: new Date().toLocaleTimeString(),
    });

    localStorage.setItem("pagesVisited", JSON.stringify(pages));
    setPagesVisited(pages);

    // -------- LAST VISIT ----------
    let last = new Date().toLocaleString();
    setLastVisit(last);
    localStorage.setItem("lastVisit", last);

    // -------- UNIQUE VS RETURNING ----------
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

    const req = JSON.parse(localStorage.getItem("registrationRequests") || "[]");
    const rid = JSON.parse(localStorage.getItem("approvedRiders") || "[]");

    setRequests(req);
    setRiders(rid);

    setLoading(false);
  }, []);

  // ------- PROFILE CHANGE ----------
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

  const approveRequest = (id: number) => {
    const approved = requests.find((r) => r.id === id);
    if (!approved) return;

    const updatedRequests = requests.filter((r) => r.id !== id);
    const updatedRiders = [...riders, approved];

    setRequests(updatedRequests);
    setRiders(updatedRiders);

    localStorage.setItem("registrationRequests", JSON.stringify(updatedRequests));
    localStorage.setItem("approvedRiders", JSON.stringify(updatedRiders));
  };

  const declineRequest = (id: number) => {
    const updated = requests.filter((r) => r.id !== id);
    setRequests(updated);
    localStorage.setItem("registrationRequests", JSON.stringify(updated));
  };

  const deleteRider = (id: number) => {
    const updated = riders.filter((r) => r.id !== id);
    setRiders(updated);
    localStorage.setItem("approvedRiders", JSON.stringify(updated));
  };

  if (loading) return <div className="text-center text-xl p-20">Loading...</div>;

  const barData = {
    labels: ["Visitors", "Riders", "Requests"],
    datasets: [
      {
        label: "Statistics",
        data: [visitors, riders.length, requests.length],
        backgroundColor: ["#fb923c", "#ea580c", "#f97316"],
      },
    ],
  };

  return (
    <div className="flex h-screen bg-gray-100 overflow-hidden">
      {/* Sidebar */}
      <div className="w-72 bg-gray-900 text-white p-6 flex flex-col">
        <div className="text-center mb-8">
          <label htmlFor="profileUpload">
            <img
              src={profilePic || "/default-avatar.png"}
              alt="Admin"
              className="w-28 h-28 rounded-full mx-auto border-4 border-orange-500 cursor-pointer object-cover"
            />
          </label>
          <input
            id="profileUpload"
            type="file"
            accept="image/*"
            onChange={handleProfileChange}
            className="hidden"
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
          className="flex items-center gap-3 mt-auto bg-red-600 p-3 rounded-lg hover:bg-red-700"
        >
          <LogOut /> Logout
        </button>
      </div>

      {/* MAIN CONTENT */}
      <div className="flex-1 p-10 overflow-y-auto">

        {activeMenu === "overview" && (
          <>
            <h1 className="text-3xl font-bold mb-6">Dashboard Overview</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-6 bg-white rounded-xl shadow-lg border-l-4 border-orange-500"
              >
                <h2 className="text-xl font-bold">Visitors</h2>
                <p className="text-4xl font-extrabold mt-2">{visitors}</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-6 bg-white rounded-xl shadow-lg border-l-4 border-orange-500"
              >
                <h2 className="text-xl font-bold">Riders Registered</h2>
                <p className="text-4xl font-extrabold mt-2">{riders.length}</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-6 bg-white rounded-xl shadow-lg border-l-4 border-orange-500"
              >
                <h2 className="text-xl font-bold">Pending Requests</h2>
                <p className="text-4xl font-extrabold mt-2">{requests.length}</p>
              </motion.div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg mt-10">
              <h3 className="text-xl font-bold mb-4">Overall Statistics</h3>
              <Bar data={barData} />
            </div>
          </>
        )}
        {/* USERS SECTION */}
        {activeMenu === "users" && (
          <>
            <h1 className="text-3xl font-bold mb-6">User & Visitor Analytics</h1>

            {/* 4 Analytics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="p-5 bg-white shadow-lg rounded-xl border-l-4 border-blue-500">
                <h2 className="text-xl font-semibold">Total Visitors</h2>
                <p className="text-4xl mt-2 font-bold">{visitors}</p>
              </div>

              <div className="p-5 bg-white shadow-lg rounded-xl border-l-4 border-green-500">
                <h2 className="text-xl font-semibold">Unique Visitors</h2>
                <p className="text-4xl mt-2 font-bold">{uniqueVisitors}</p>
              </div>

              <div className="p-5 bg-white shadow-lg rounded-xl border-l-4 border-purple-500">
                <h2 className="text-xl font-semibold">Returning</h2>
                <p className="text-4xl mt-2 font-bold">{returningVisitors}</p>
              </div>

              <div className="p-5 bg-white shadow-lg rounded-xl border-l-4 border-orange-500">
                <h2 className="text-xl font-semibold">Last Visit</h2>
                <p className="text-md mt-2">{lastVisit}</p>
              </div>
            </div>

            {/* Daily Visitors Chart */}
            <div className="bg-white p-6 rounded-xl mt-10 shadow-xl">
              <h2 className="text-xl font-bold mb-4">Daily Visitors</h2>

              <Bar
                data={{
                  labels: Object.keys(dailyVisitors),
                  datasets: [
                    {
                      label: "Visitors",
                      data: Object.values(dailyVisitors),
                      backgroundColor: "#4f46e5",
                    },
                  ],
                }}
              />
            </div>

            {/* Pages Visited */}
            <div className="bg-white p-6 rounded-xl mt-10 shadow-xl">
              <h2 className="text-xl font-bold mb-4">Pages Visited</h2>

              {pagesVisited.length === 0 ? (
                <p>No pages visited yet.</p>
              ) : (
                <div className="space-y-2">
                  {pagesVisited.slice(-15).map((p, index) => (
                    <div
                      key={index}
                      className="p-3 bg-gray-100 rounded-lg border flex justify-between"
                    >
                      <span>Page: {p.page}</span>
                      <span className="text-sm text-gray-600">
                        Time: {p.time}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}

        {/* RIDERS SECTION */}
        {activeMenu === "riders" && (
          <>
            <h1 className="text-3xl font-bold mb-6">Approved Riders</h1>

            {riders.length === 0 ? (
              <p>No riders approved yet.</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {riders.map((rider) => (
                  <div
                    key={rider.id}
                    className="p-6 bg-white shadow-lg rounded-xl border-l-4 border-green-500"
                  >
                    <h2 className="text-xl font-bold">
                      {rider.firstName} {rider.lastName}
                    </h2>
                    <p>Email: {rider.email}</p>
                    <p>Phone: {rider.phone}</p>
                    <p>Address: {rider.address}</p>

                    <button
                      onClick={() => deleteRider(rider.id)}
                      className="mt-5 px-4 py-2 bg-red-600 text-white rounded-lg"
                    >
                      Delete Rider
                    </button>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {/* REQUESTS SECTION */}
        {activeMenu === "requests" && (
          <>
            <h1 className="text-3xl font-bold mb-6">New Rider Requests</h1>

            {requests.length === 0 ? (
              <p>No pending requests.</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {requests.map((user) => (
                  <div
                    key={user.id}
                    className="p-6 bg-white shadow-lg rounded-xl border-l-4 border-orange-500"
                  >
                    <h2 className="text-xl font-bold">
                      {user.firstName} {user.lastName}
                    </h2>
                    <p>Email: {user.email}</p>
                    <p>Phone: {user.phone}</p>
                    <p>Address: {user.address}</p>

                    <div className="mt-4 flex gap-3">
                      <button
                        onClick={() => approveRequest(user.id)}
                        className="px-4 py-2 bg-green-600 text-white rounded-lg"
                      >
                        Approve
                      </button>

                      <button
                        onClick={() => declineRequest(user.id)}
                        className="px-4 py-2 bg-red-600 text-white rounded-lg"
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
