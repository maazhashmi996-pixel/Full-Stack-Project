"use client";

import { useEffect, useState } from "react";
import { Users } from "lucide-react";
import { motion } from "framer-motion";

export default function DailyVisitorCounter() {
    const [count, setCount] = useState(0);

    useEffect(() => {
        const today = new Date().toISOString().split("T")[0];
        const storedData = JSON.parse(localStorage.getItem("dailyVisitors") || "{}");

        if (storedData.date === today) {
            setCount(storedData.count);
        } else {
            const newData = { date: today, count: 1 };
            localStorage.setItem("dailyVisitors", JSON.stringify(newData));
            setCount(1);
        }
    }, []);

    useEffect(() => {
        const today = new Date().toISOString().split("T")[0];
        const storedData = JSON.parse(localStorage.getItem("dailyVisitors") || "{}");

        if (storedData.date === today) {
            const updatedCount = storedData.count + 1;
            localStorage.setItem(
                "dailyVisitors",
                JSON.stringify({ date: today, count: updatedCount })
            );
            setCount(updatedCount);
        }
    }, []);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-2xl shadow-md p-6 flex items-center gap-4"
        >
            <div className="bg-orange-100 p-4 rounded-xl">
                <Users className="text-orange-500" size={32} />
            </div>
            <div>
                <p className="text-gray-500 text-sm">Daily Visitors</p>
                <h2 className="text-2xl font-bold">{count}</h2>
            </div>
        </motion.div>
    );
}
