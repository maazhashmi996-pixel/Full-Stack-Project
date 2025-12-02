"use client";

import { useState } from "react";
import { FaBox, FaMapMarkerAlt, FaClock } from "react-icons/fa";

export default function OrderForm() {
    const [items, setItems] = useState([""]);
    const [address, setAddress] = useState("");
    const [deliveryTime, setDeliveryTime] = useState("Normal");

    // Add new item
    const addItem = () => {
        setItems([...items, ""]);
    };

    const updateItem = (value: string, index: number) => {
        const newItems = [...items];
        newItems[index] = value;
        setItems(newItems);
    };

    // Get Current Location
    const getLocation = () => {
        navigator.geolocation.getCurrentPosition(
            (pos) => {
                const { latitude, longitude } = pos.coords;
                setAddress(`https://maps.google.com/?q=${latitude},${longitude}`);
            },
            () => alert("Location access denied.")
        );
    };

    // Send WhatsApp Message
    const sendToWhatsApp = () => {
        const phone = "923339844424"; // Pakistan format (92 + number)

        const message = `
*New Order Received*
--------------------
*Items:*
${items.map((item, i) => `${i + 1}. ${item}`).join("\n")}

*Delivery Address:*
${address}

*Delivery Time:* ${deliveryTime}
--------------------
    `;

        const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
        window.open(url, "_blank");
    };

    return (
        <div className="min-h-screen bg-black-500 flex items-center justify-center px-4">
            <div className="bg-white w-full max-w-2xl rounded-xl shadow-2xl p-8">

                <h2 className="text-3xl font-bold text-center mb-8">
                    Quick Order Form
                </h2>

                {/* Items Section */}
                <div className="mb-6">
                    <div className="flex items-center gap-2 mb-2">
                        <FaBox className="text-blue-600" />
                        <h3 className="font-semibold text-lg">What do you need?</h3>
                    </div>

                    {items.map((item, index) => (
                        <input
                            key={index}
                            type="text"
                            placeholder="Describe item..."
                            className="w-full border rounded-lg px-4 py-3 mb-3"
                            value={item}
                            onChange={(e) => updateItem(e.target.value, index)}
                        />
                    ))}

                    <button
                        onClick={addItem}
                        className="w-full border-2 border-dashed rounded-lg py-3 text-gray-600 hover:bg-gray-100"
                    >
                        + Add Another Item
                    </button>
                </div>

                {/* Address Section */}
                <div className="mb-6">
                    <div className="flex items-center gap-2 mb-2">
                        <FaMapMarkerAlt className="text-blue-600" />
                        <h3 className="font-semibold text-lg">Delivery Address</h3>

                        <button
                            onClick={getLocation}
                            className="ml-auto bg-blue-600 text-white px-3 py-1 rounded text-sm"
                        >
                            Use my current location
                        </button>
                    </div>

                    <textarea
                        placeholder="Enter your delivery address..."
                        className="w-full border rounded-lg px-4 py-3"
                        rows={3}
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                    ></textarea>
                </div>

                {/* Delivery Time */}
                <div className="mb-6">
                    <div className="flex items-center gap-2 mb-2">
                        <FaClock className="text-blue-600" />
                        <h3 className="font-semibold text-lg">Delivery Time</h3>
                    </div>

                    <div className="flex gap-3">
                        <button
                            onClick={() => setDeliveryTime("Normal")}
                            className={`px-4 py-2 rounded-lg font-semibold ${deliveryTime === "Normal"
                                ? "bg-purple-600 text-white"
                                : "border"
                                }`}
                        >
                            Normal (1–2 hours)
                        </button>

                        <button
                            onClick={() => setDeliveryTime("Express")}
                            className={`px-4 py-2 rounded-lg font-semibold ${deliveryTime === "Express"
                                ? "bg-blue-600 text-white"
                                : "border"
                                }`}
                        >
                            Express (30–45 minutes)
                        </button>
                    </div>
                </div>

                {/* Submit Button */}
                <button
                    onClick={sendToWhatsApp}
                    className="w-full bg-green-600 text-white py-3 rounded-lg text-lg font-semibold"
                >
                    Complete Order On Whatsapp
                </button>
            </div>
        </div>
    );
}
