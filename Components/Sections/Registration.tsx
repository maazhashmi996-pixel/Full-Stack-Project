"use client";
import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
    FaUser,
    FaEnvelope,
    FaPhone,
    FaHome,
    FaCalendar,
    FaIdCard,
    FaCamera,
} from "react-icons/fa";

export default function RegistrationForm() {
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        dob: "",
        address: "",
        phone: "",
        cnic: "",
        photo: "", // base64
    });

    const formRef = useRef<HTMLDivElement | null>(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => entries[0].isIntersecting && setVisible(true),
            { threshold: 0.3 }
        );
        if (formRef.current) observer.observe(formRef.current);
        return () => observer.disconnect();
    }, []);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onloadend = () => {
            setFormData((prev) => ({
                ...prev,
                photo: reader.result as string,
            }));
        };
        reader.readAsDataURL(file);
    };

    const sendToWhatsApp = () => {
        const { firstName, lastName, email, dob, address, phone, cnic, photo } =
            formData;

        // ✅ Validation
        if (
            !firstName ||
            !lastName ||
            !email ||
            !dob ||
            !address ||
            !phone ||
            !cnic ||
            !photo
        ) {
            alert("Please fill all fields and upload profile picture");
            return;
        }

        const riders = JSON.parse(localStorage.getItem("riders") || "[]");

        // ❌ Duplicate email check
        const alreadyExists = riders.find((r: any) => r.email === email);
        if (alreadyExists) {
            alert("This email is already registered!");
            return;
        }

        // ✅ Rider Object (Dashboard Compatible)
        const newRider = {
            id: Date.now(),
            firstName,
            lastName,
            email,
            dob,
            address,
            phone,
            cnic,
            photo,
            status: "Pending",
            createdAt: new Date().toLocaleString(),
        };

        riders.push(newRider);
        localStorage.setItem("riders", JSON.stringify(riders));

        // ✅ WhatsApp message
        const whatsappNumber = "923339844424";
        const message = `
*New Rider Registration*
------------------------
*Name:* ${firstName} ${lastName}
*Email:* ${email}
*Phone:* ${phone}
*CNIC:* ${cnic}
*DOB:* ${dob}
*Address:* ${address}
------------------------
`;

        window.open(
            `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
            "_blank"
        );

        alert("Registration submitted successfully!");

        // ✅ Reset
        setFormData({
            firstName: "",
            lastName: "",
            email: "",
            dob: "",
            address: "",
            phone: "",
            cnic: "",
            photo: "",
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
                    Rider Registration
                </h2>

                <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Input icon={<FaUser />} label="First Name" name="firstName" value={formData.firstName} onChange={handleChange} />
                    <Input icon={<FaUser />} label="Last Name" name="lastName" value={formData.lastName} onChange={handleChange} />
                    <Input icon={<FaEnvelope />} label="Email" name="email" value={formData.email} onChange={handleChange} />
                    <Input icon={<FaPhone />} label="Phone" name="phone" value={formData.phone} onChange={handleChange} />
                    <Input icon={<FaIdCard />} label="CNIC" name="cnic" value={formData.cnic} onChange={handleChange} />
                    <Input icon={<FaCalendar />} label="Date of Birth" name="dob" type="date" value={formData.dob} onChange={handleChange} />

                    {/* PHOTO UPLOAD */}
                    <div className="md:col-span-2">
                        <label className="font-semibold flex items-center gap-2">
                            <FaCamera className="text-orange-500" /> Profile Picture
                        </label>
                        <input
                            type="file"
                            accept="image/*"
                            onChange={handlePhotoChange}
                            className="w-full border rounded-lg px-4 py-3 mt-1"
                        />

                        {formData.photo && (
                            <img
                                src={formData.photo}
                                alt="Preview"
                                className="mt-3 w-24 h-24 rounded-full object-cover border"
                            />
                        )}
                    </div>

                    {/* ADDRESS */}
                    <div className="md:col-span-2">
                        <label className="font-semibold flex items-center gap-2">
                            <FaHome className="text-orange-500" /> Address
                        </label>
                        <textarea
                            name="address"
                            value={formData.address}
                            onChange={handleChange}
                            rows={3}
                            className="w-full border rounded-lg px-4 py-3 mt-1"
                        />
                    </div>
                </form>

                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={sendToWhatsApp}
                    className="w-full mt-8 bg-orange-500 text-white py-3 rounded-lg text-lg font-semibold"
                >
                    Submit & Send to WhatsApp
                </motion.button>
            </motion.div>
        </section>
    );
}

/* 🔁 Reusable Input */
const Input = ({ icon, label, ...props }: any) => (
    <div>
        <label className="font-semibold flex items-center gap-2">
            <span className="text-orange-500">{icon}</span> {label}
        </label>
        <input
            {...props}
            className="w-full border rounded-lg px-4 py-3 mt-1"
        />
    </div>
);
