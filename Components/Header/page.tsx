"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react"; // ← Icons

export default function Navbar() {
    const [open, setOpen] = useState(false);

    return (
        <nav className="w-full fixed top-0 left-0 bg-white shadow-md z-50">
            <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">

                {/* Logo */}
                <div className="flex items-center gap-2">
                    <img src="Logo.png" alt="Logo" className="h-10" />
                    <span className="font-bold text-xl">Ride To Mechanic</span>
                </div>

                {/* Desktop Menu */}
                <ul className="hidden md:flex items-center gap-8 text-gray-700 font-medium">
                    <li><Link href="#home">Home</Link></li>
                    <li><Link href="#services">Services</Link></li>
                    <li><Link href="/Register">Become Rider</Link></li>
                </ul>

                {/* Right Buttons */}
                <div className="hidden md:flex items-center gap-4">



                    <Link
                        href="#order"
                        className="px-4 py-2 bg-orange-500 text-white rounded-lg font-semibold"
                    >
                        Order Now
                    </Link>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden"
                    onClick={() => setOpen(!open)}
                >
                    {open ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Menu */}
            {open && (
                <div className="md:hidden bg-white shadow-md px-6 pb-4">
                    <ul className="flex flex-col gap-4 text-gray-700 font-medium">
                        <li><Link href="#home">Home</Link></li>
                        <li><Link href="#services">Services</Link></li>
                        <li><Link href="/become-rider">Become Rider</Link></li>
                    </ul>

                    <div className="flex flex-col gap-3 mt-4">
                        <Link
                            href="#order"
                            className="px-4 py-2 bg-orange-500 text-center text-white rounded-lg font-semibold"
                        >
                            Order Now
                        </Link>
                    </div>
                </div>
            )}
        </nav>
    );
}
