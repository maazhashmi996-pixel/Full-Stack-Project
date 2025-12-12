"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

export default function AdminLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const ADMIN_USERNAME = "admin";
  const ADMIN_PASSWORD = "1234";

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
      localStorage.setItem("isAdmin", "true");
      router.push("/admin");
    } else {
      setError("Invalid username or password");
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gradient-to-br from-orange-500 to-gray-900 p-4">
      <motion.form
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        onSubmit={handleLogin}
        className="bg-white/10 backdrop-blur-xl p-10 rounded-2xl shadow-2xl w-full max-w-md border border-white/20"
      >
        <h1 className="text-3xl font-extrabold mb-2 text-center text-white drop-shadow-lg">
          Ride To Mechanic
        </h1>
        <p className="text-center text-gray-100 mb-6 text-lg tracking-wide">
          Admin Dashboard Login
        </p>

        {error && <p className="text-red-300 mb-4 text-center font-semibold">{error}</p>}

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full mb-4 p-3 rounded-lg bg-white/20 placeholder-white/60 text-white border border-white/30 focus:border-orange-300 outline-none"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full mb-6 p-3 rounded-lg bg-white/20 placeholder-white/60 text-white border border-white/30 focus:border-orange-300 outline-none"
        />

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          type="submit"
          className="w-full bg-orange-500 text-white py-3 rounded-lg font-semibold text-lg shadow-lg hover:bg-orange-600"
        >
          Login
        </motion.button>
      </motion.form>
    </div>
  );
}
