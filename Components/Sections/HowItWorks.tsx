"use client";
import { useEffect, useRef, useState } from "react";
import { FaWhatsapp, FaShoppingBag, FaBicycle } from "react-icons/fa";
import { SiAppstore } from "react-icons/si";

export default function HowItWorks() {
    const sectionRef = useRef(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting) {
                    setVisible(true);
                }
            },
            { threshold: 0.3 }
        );
        if (sectionRef.current) observer.observe(sectionRef.current);
        return () => observer.disconnect();
    }, []);

    const steps = [
        {
            number: "01",
            icon: <SiAppstore size={35} />,
            title: "Order via App",
            desc: "Ab aap hamari App kay zariye bhi connect ho sakty hain — fast & easy.",
        },
        {
            number: "02",
            icon: <FaShoppingBag size={35} />,
            title: "We Shop for You",
            desc: "Our team selects the best items and handles everything.",
        },
        {
            number: "03",
            icon: <FaBicycle size={35} />,
            title: "Express Delivery",
            desc: "Your order is delivered fast — safe & reliable.",
        },
    ];

    return (
        <section
            ref={sectionRef}
            className={`py-20 bg-gradient-to-b from-gray-50 to-white transition-all duration-700 ${
                visible ? "opacity-100 scale-100" : "opacity-0 scale-95"
            }`}
        >
            <h2 className="text-4xl font-extrabold text-gray-900 mb-16 text-center">
                How It Works
            </h2>

            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 px-6">
                {steps.map((step, idx) => (
                    <div
                        key={idx}
                        className="group p-8 max-sm:p-3 rounded-2xl bg-white shadow-lg border border-gray-100 transition-transform duration-300 hover:-translate-y-2 hover:shadow-2xl"
                    >
                        <div className="text-blue-600 text-3xl max-sm:text-lg font-bold mb-2">
                            {step.number}
                        </div>

                        <div className="flex justify-center mb-3">
                            <div className="p-6 max-sm:p-2 rounded-full bg-blue-600 text-white shadow-md group-hover:scale-110 transition-transform">
                                {step.icon}
                            </div>
                        </div>

                        <h4 className="text-xl max-sm:text-base font-semibold mb-1">
                            {step.title}
                        </h4>

                        <p className="text-gray-600 max-sm:text-sm leading-tight">
                            {step.desc}
                        </p>
                    </div>
                ))}
            </div>

            {/* Download CTA */}
            <div className="mt-20 text-center">
                <p className="text-2xl font-semibold text-gray-800 mb-6">
                    Download our app for instant orders — fast, simple & reliable!
                </p>

                <a
                    href="/demo-app.pdf"
                    download
                    className="inline-block bg-orange-500 hover:bg-orange-600 text-white font-bold px-10 py-4 rounded-full shadow-xl transition duration-300 transform hover:scale-105"
                >
                    Download App
                </a>
            </div>
        </section>
    );
}
