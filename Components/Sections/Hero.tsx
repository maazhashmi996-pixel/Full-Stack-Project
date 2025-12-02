import React from "react";

function Hero() {
    return (
        <section className="relative w-full min-h-screen flex items-center justify-center text-center">

            {/* Background Image Layer */}
            <div
                className="absolute inset-0 bg-cover bg-center z-0"
                style={{
                    backgroundImage:
                        "url('https://cdn.pixabay.com/photo/2024/03/26/11/57/e-commerce-8656646_1280.jpg')",
                }}
            ></div>

            {/* Overlay */}
            <div className="absolute inset-0 bg-black bg-opacity-10 z-10"></div>

            {/* Text Content */}
            <div className="relative z-20 text-white px-4 leading-relaxed drop-shadow-lg" dir="rtl">

                <h1 className="text-4xl md:text-6xl font-extrabold mb-6 text-orange-400 tracking-wide drop-shadow-2xl">
                    آپ کا حکم..... ہم حاضر!
                </h1>

                <p className="text-xl md:text-3xl font-semibold mb-4 tracking-wide">
                    Skip the hassle — your mechanic comes to you.
                </p>

                <p className="text-xl md:text-3xl font-semibold mb-4 tracking-wide">
                    Courier takes days. We take minutes.
                </p>

                <p className="text-xl md:text-2xl font-semibold mb-3 tracking-wide">
                    Skytodrive.com پر آرڈر کریں
                </p>

                <p className="text-xl md:text-2xl font-semibold tracking-wide mb-8">
                    آپ کے پاس Parcel میں 45 minutes
                </p>

                {/* Download App Button */}
                <a
                    href="/demo-app.pdf" // <-- Demo file, change to your actual app link later
                    download
                    className="
                        bg-orange-500 hover:bg-orange-600 
                        text-white font-bold 
                        px-8 py-4 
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
