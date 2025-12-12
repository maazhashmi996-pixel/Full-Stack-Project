import Image from "next/image";
import { FaFacebook, FaInstagram, FaTwitter, FaTiktok } from "react-icons/fa";

export default function Footer() {
    return (
        <footer className="relative text-white">
            {/* Background Image */}
            <div className="absolute inset-0">
                <Image
                    src="https://cdn.pixabay.com/photo/2024/03/26/11/57/e-commerce-8656646_1280.jpg"
                    alt="footer bg"
                    fill={true}
                    sizes="100vw"
                    className="object-cover opacity-30"
                />
            </div>

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/70"></div>

            <div className="relative container mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-10">

                {/* Column 1 - Logo & Urdu Text */}
                <div>
                    <div className="flex items-center gap-3 mb-5">
                        <Image src="/Logo.png" alt="logo" width={100} height={200} />
                        <div>
                            <h2 className="text-2xl font-bold">رائیڈ ٹو مکینک</h2>
                            <p className="text-sm opacity-80">Ridetomechanic.com</p>
                        </div>
                    </div>
                    <p className="text-orange-400 font-semibold text-lg">
                        آپ کا حکم........ ہم حاضر! ...
                    </p>
                </div>

                {/* Column 2 */}
                <div>
                    <h3 className="text-xl font-bold mb-4">Quick Links</h3>
                    <ul className="space-y-2 opacity-90">
                        <li>Services</li>
                        <li>How It Works</li>
                        <li>Order Now</li>
                        <li>Contact Us</li>
                    </ul>
                </div>

                {/* Column 3 */}
                <div>
                    <h3 className="text-xl font-bold mb-4">Contact Us</h3>
                    <ul className="space-y-2 opacity-90">
                        <li>WhatsApp: +923077078771</li>
                        <li>Phone: +923077078771</li>
                        <li>Ridetomechanic@gmail.com</li>
                    </ul>

                    {/* Social Icons */}
                    <div className="flex gap-4 text-2xl mt-4">
                        <a
                            href="https://facebook.com"
                            target="_blank"
                            className="hover:text-red-500 transition duration-300"
                        >
                            <FaFacebook />
                        </a>

                        <a
                            href="https://instagram.com"
                            target="_blank"
                            className="hover:text-red-500 transition duration-300"
                        >
                            <FaInstagram />
                        </a>

                        <a
                            href="https://twitter.com"
                            target="_blank"
                            className="hover:text-red-500 transition duration-300"
                        >
                            <FaTwitter />
                        </a>

                        <a
                            href="https://tiktok.com"
                            target="_blank"
                            className="hover:text-red-500 transition duration-300"
                        >
                            <FaTiktok />
                        </a>
                    </div>

                </div>

                {/* Column 4 */}
                <div>
                    <h3 className="text-xl font-bold mb-4">Register Your Store</h3>
                    <ul className="space-y-2 opacity-90">
                        <li>Ridetomechanic.com</li>
                        <li>Become Rider</li>
                    </ul>
                </div>
            </div>

            {/* Bottom Line */}
            <div className="border-t border-gray-500/40 mt-6"></div>

            {/* Copyright */}
            <div className="relative text-center py-5 opacity-90">
                ©2025 Ridetomechanic.com. All rights reserved.
                <br />
                Shop Anything. Delivered Instantly
            </div>
        </footer>
    );
}
