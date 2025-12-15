"use client";

import React, { useState, useEffect } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

function Hero() {
    const images = [
        "/bike.png",
        "/car.jpg",
        "/fuel.jpg",
    ];

    const [current, setCurrent] = useState(0);

    // Auto Slide
    useEffect(() => {
        const interval = setInterval(() => {
            nextSlide();
        }, 4000);

        return () => clearInterval(interval);
    }, [current]);

    const nextSlide = () => {
        setCurrent((prev) => (prev + 1) % images.length);
    };

    const prevSlide = () => {
        setCurrent((prev) => (prev - 1 + images.length) % images.length);
    };

    return (
        <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden">

            {/* Background Images */}
            {images.map((img, index) => (
                <div
                    key={index}
                    className={`absolute inset-0 bg-cover bg-center transition-all duration-700 ease-in-out ${index === current ? "opacity-100 scale-100" : "opacity-0 scale-110"
                        }`}
                    style={{
                        backgroundImage: `url(${img})`,
                    }}
                ></div>
            ))}

            {/* ✅ Equal Radial Gradient Overlay */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.35),rgba(0,0,0,0.75))] z-10"></div>

            {/* Arrows */}
            <div className="absolute inset-0 flex justify-between items-center px-6 z-20 opacity-0 hover:opacity-100 transition-opacity duration-300">
                <button
                    onClick={prevSlide}
                    className="text-white text-3xl p-3 bg-black/40 hover:bg-black/60 rounded-full"
                >
                    <FaChevronLeft />
                </button>
                <button
                    onClick={nextSlide}
                    className="text-white text-3xl p-3 bg-black/40 hover:bg-black/60 rounded-full"
                >
                    <FaChevronRight />
                </button>
            </div>

            {/* Text Content */}
            <div className="relative z-30 text-white px-4 text-center leading-relaxed drop-shadow-lg" dir="rtl">

                <h1 className="text-4xl md:text-6xl font-extrabold mb-6 text-orange-400 tracking-wide drop-shadow-2xl">
                    آپ کا حکم..... ہم حاضر!
                </h1>

                <p className="text-xl md:text-3xl font-semibold mb-4 tracking-wide">
                    Skip the hassle — your mechanic comes to you.
                </p>

                <p className="text-xl md:text-3xl font-semibold mb-4 tracking-wide">
                    Courier takes days. We take minutes.
                </p>

                {/* ✅ Responsive gap + button */}
                <a
                    href="/demo-app.pdf"
                    download
                    className="
                        inline-block
                        mt-8 md:mt-10 lg:mt-12
                        bg-orange-500 hover:bg-orange-600 
                        text-white font-bold 
                        px-6 py-3 md:px-8 md:py-4
                        text-base md:text-lg
                        rounded-full 
                        shadow-xl 
                        transition 
                        duration-300 
                        transform 
                        hover:scale-105
                    "
                >
                    Download App
                </a>
            </div>
        </section>
    );
}

export default Hero;
