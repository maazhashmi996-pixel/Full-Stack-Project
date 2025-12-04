"use client";

import { useState } from "react";

export default function ContactForm() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");

    const sendToWhatsApp = () => {
        const phone = "923339844424";

        const text = `
*New Message Received*
--------------------
*Name:* ${name}
*Email:* ${email}

*Message:* 
${message}
--------------------
        `;

        const url = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
        window.open(url, "_blank");
    };

    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
            <div
                className="
                    bg-white w-full max-w-md rounded-2xl shadow-2xl p-8
                    transition-all duration-300 hover:shadow-orange-300 hover:-translate-y-1
                "
            >
                <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">
                    Contact Us
                </h2>

                {/* Name */}
                <div className="mb-5">
                    <label className="font-semibold mb-1 block">Full Name</label>
                    <input
                        type="text"
                        placeholder="Enter your name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="
                            w-full border rounded-lg px-4 py-3 outline-none
                            focus:border-orange-500 focus:shadow-lg
                            transition-all duration-300
                        "
                    />
                </div>

                {/* Email */}
                <div className="mb-5">
                    <label className="font-semibold mb-1 block">Email</label>
                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="
                            w-full border rounded-lg px-4 py-3 outline-none
                            focus:border-orange-500 focus:shadow-lg
                            transition-all duration-300
                        "
                    />
                </div>

                {/* Message */}
                <div className="mb-5">
                    <label className="font-semibold mb-1 block">Message</label>
                    <textarea
                        placeholder="Type your message..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        rows={4}
                        className="
                            w-full border rounded-lg px-4 py-3 outline-none
                            focus:border-orange-500 focus:shadow-lg
                            transition-all duration-300
                        "
                    ></textarea>
                </div>

                {/* Orange WhatsApp Button */}
                <button
                    onClick={sendToWhatsApp}
                    className="
                        w-full py-3 rounded-xl text-white text-lg font-bold
                        bg-orange-500 hover:bg-orange-600 active:scale-95
                        shadow-lg hover:shadow-orange-400 transition-all duration-300
                        animate-[pulse_2s_infinite]
                    "
                >
                    Send Message on WhatsApp
                </button>
            </div>
        </div>
    );
}
