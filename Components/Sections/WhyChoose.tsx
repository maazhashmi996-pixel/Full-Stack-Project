"use client";

import {
    FaShieldAlt,
    FaClock,
    FaDollarSign,
    FaMapMarkerAlt
} from "react-icons/fa";

export default function WhyChoose() {
    const features = [
        {
            icon: <FaShieldAlt size={40} />,
            title: "100% Reliable",
            desc: "Professional service with guaranteed delivery",
        },
        {
            icon: <FaClock size={40} />,
            title: "Express Delivery",
            desc: "Fast delivery options for urgent needs",
        },
        {
            icon: <FaDollarSign size={40} />,
            title: "Cash on Delivery",
            desc: "Pay when you receive your order",
        },
        {
            icon: <FaMapMarkerAlt size={40} />,
            title: "Real-time Tracking",
            desc: "Track your order every step of the way",
        },
    ];

    return (
        <section className="py-20 bg-gradient-to-b from-gray-100 to-gray-200 text-center">
            <h2 className="text-4xl font-bold mb-16">
                Why Choose Ride To Mechanic?
            </h2>

            {/* Mobile: 2 columns | Desktop: 4 columns */}
            <div className="
                max-w-6xl mx-auto 
                grid grid-cols-2 md:grid-cols-4 
                gap-6 px-4
            ">
                {features.map((item, index) => (
                    <div
                        key={index}
                        className="
                            group relative 
                            p-8 max-sm:p-4 
                            rounded-3xl bg-white/30 backdrop-blur-xl
                            shadow-lg border border-white/40
                            hover:shadow-2xl hover:-translate-y-2 hover:bg-white/40
                            transition-all duration-300 cursor-pointer
                        "
                    >
                        <div className="flex justify-center mb-4">
                            <div className="
                                bg-blue-600 text-white 
                                p-6 max-sm:p-3 
                                rounded-full shadow-md 
                                group-hover:scale-110 transition-transform duration-300
                            ">
                                {item.icon}
                            </div>
                        </div>

                        <h4 className="
                            text-xl max-sm:text-base 
                            font-semibold mb-2 
                            group-hover:text-blue-700 transition
                        ">
                            {item.title}
                        </h4>

                        <p className="
                            text-gray-600 max-sm:text-sm 
                            group-hover:text-gray-800 transition
                        ">
                            {item.desc}
                        </p>

                        <div className="
                            absolute inset-0 opacity-0 group-hover:opacity-20 
                            bg-blue-400 blur-2xl rounded-3xl 
                            transition duration-300 pointer-events-none
                        ">
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
