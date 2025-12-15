"use client";
import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { FaUser, FaEnvelope, FaPhone, FaHome, FaCalendar } from "react-icons/fa";

export default function RegistrationForm() {
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        dob: "",
        address: "",
        phone: "",
    });

    const formRef = useRef<HTMLDivElement | null>(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting) setVisible(true);
            },
            { threshold: 0.3 }
        );

        if (formRef.current) observer.observe(formRef.current);
        return () => observer.disconnect();
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    const sendToWhatsApp = () => {
        const phone = "923339844424";

        // ✅ SAVE DATA FOR DASHBOARD (UPDATED)
        const riders = JSON.parse(localStorage.getItem("riders") || "[]");

        const newRider = {
            id: Date.now(),
            firstName: formData.firstName,
            lastName: formData.lastName,
            email: formData.email,
            dob: formData.dob,
            address: formData.address,
            phone: formData.phone,
            status: "Pending",
            createdAt: new Date().toLocaleString(),
        };

        riders.push(newRider);
        localStorage.setItem("riders", JSON.stringify(riders));

        // ✅ WHATSAPP MESSAGE
        const message = `
*New Registration*
-----------------------
*First Name:* ${formData.firstName}
*Last Name:* ${formData.lastName}
*Email:* ${formData.email}
*Date of Birth:* ${formData.dob}
*Address:* ${formData.address}
*Phone:* ${formData.phone}
-----------------------
        `;

        const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
        window.open(url, "_blank");

        // ✅ RESET FORM
        setFormData({
            firstName: "",
            lastName: "",
            email: "",
            dob: "",
            address: "",
            phone: "",
        });
    };

    return (
        <section
            ref={formRef}
            className={`min-h-screen flex items-center justify-center p-6 transition-all duration-700 ${visible ? "opacity-100 scale-100" : "opacity-0 scale-95"
                }`}
        >
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={visible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8 }}
                className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl p-10"
            >
                <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">
                    Registration Form
                </h2>

                <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* First Name */}
                    <div>
                        <label className="font-semibold mb-1 flex items-center gap-2">
                            <FaUser className="text-blue-600" /> First Name
                        </label>
                        <input
                            type="text"
                            name="firstName"
                            value={formData.firstName}
                            onChange={handleChange}
                            className="w-full border rounded-lg px-4 py-3 mt-1 focus:ring focus:ring-blue-300"
                            placeholder="Enter first name"
                        />
                    </div>

                    {/* Last Name */}
                    <div>
                        <label className="font-semibold mb-1 flex items-center gap-2">
                            <FaUser className="text-blue-600" /> Last Name
                        </label>
                        <input
                            type="text"
                            name="lastName"
                            value={formData.lastName}
                            onChange={handleChange}
                            className="w-full border rounded-lg px-4 py-3 mt-1 focus:ring focus:ring-blue-300"
                            placeholder="Enter last name"
                        />
                    </div>

                    {/* Email */}
                    <div>
                        <label className="font-semibold mb-1 flex items-center gap-2">
                            <FaEnvelope className="text-blue-600" /> Email
                        </label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            className="w-full border rounded-lg px-4 py-3 mt-1 focus:ring focus:ring-blue-300"
                            placeholder="Enter your email"
                        />
                    </div>

                    {/* Phone */}
                    <div>
                        <label className="font-semibold mb-1 flex items-center gap-2">
                            <FaPhone className="text-blue-600" /> Phone Number
                        </label>
                        <input
                            type="text"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            className="w-full border rounded-lg px-4 py-3 mt-1 focus:ring focus:ring-blue-300"
                            placeholder="03XX-XXXXXXX"
                        />
                    </div>

                    {/* DOB */}
                    <div>
                        <label className="font-semibold mb-1 flex items-center gap-2">
                            <FaCalendar className="text-blue-600" /> Date of Birth
                        </label>
                        <input
                            type="date"
                            name="dob"
                            value={formData.dob}
                            onChange={handleChange}
                            className="w-full border rounded-lg px-4 py-3 mt-1 focus:ring focus:ring-blue-300"
                        />
                    </div>

                    {/* Address */}
                    <div className="md:col-span-2">
                        <label className="font-semibold mb-1 flex items-center gap-2">
                            <FaHome className="text-blue-600" /> Address
                        </label>
                        <textarea
                            name="address"
                            value={formData.address}
                            onChange={handleChange}
                            rows={3}
                            className="w-full border rounded-lg px-4 py-3 mt-1 focus:ring focus:ring-blue-300"
                            placeholder="Enter your full address..."
                        />
                    </div>
                </form>

                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={sendToWhatsApp}
                    className="w-full mt-8 bg-orange-500 text-white py-3 rounded-lg text-lg font-semibold shadow-lg hover:bg-orange-600 transition"
                >
                    Submit & Send to WhatsApp
                </motion.button>
            </motion.div>
        </section>
    );
}
