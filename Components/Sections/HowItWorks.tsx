import { FaWhatsapp, FaShoppingBag, FaBicycle } from "react-icons/fa";

export default function HowItWorks() {
    return (
        <section className="py-20 bg-gradient-to-b from-gray-50 to-white">

            <h2 className="text-4xl font-extrabold text-gray-900 mb-16 text-center">
                How It Works
            </h2>

            {/* Steps */}
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 px-6">

                {/* Step 1 */}
                <div className="group p-8 rounded-2xl bg-white shadow-lg border border-gray-100 transition-transform duration-300 hover:-translate-y-2 hover:shadow-2xl">
                    <div className="text-blue-600 text-3xl font-bold mb-4">01</div>
                    <div className="flex justify-center mb-6">
                        <div className="p-6 rounded-full bg-blue-600 text-white shadow-md group-hover:scale-110 transition-transform">
                            <FaWhatsapp size={35} />
                        </div>
                    </div>
                    <h4 className="text-xl font-semibold mb-2">Order via WhatsApp</h4>
                    <p className="text-gray-600">Send your order with a simple message — quick & easy.</p>
                </div>

                {/* Step 2 */}
                <div className="group p-8 rounded-2xl bg-white shadow-lg border border-gray-100 transition-transform duration-300 hover:-translate-y-2 hover:shadow-2xl">
                    <div className="text-blue-600 text-3xl font-bold mb-4">02</div>
                    <div className="flex justify-center mb-6">
                        <div className="p-6 rounded-full bg-blue-600 text-white shadow-md group-hover:scale-110 transition-transform">
                            <FaShoppingBag size={35} />
                        </div>
                    </div>
                    <h4 className="text-xl font-semibold mb-2">We Shop for You</h4>
                    <p className="text-gray-600">Our team selects the best items and handles everything.</p>
                </div>

                {/* Step 3 */}
                <div className="group p-8 rounded-2xl bg-white shadow-lg border border-gray-100 transition-transform duration-300 hover:-translate-y-2 hover:shadow-2xl">
                    <div className="text-blue-600 text-3xl font-bold mb-4">03</div>
                    <div className="flex justify-center mb-6">
                        <div className="p-6 rounded-full bg-blue-600 text-white shadow-md group-hover:scale-110 transition-transform">
                            <FaBicycle size={35} />
                        </div>
                    </div>
                    <h4 className="text-xl font-semibold mb-2">Express Delivery</h4>
                    <p className="text-gray-600">Your order is delivered fast — safe & reliable.</p>
                </div>

            </div>

            {/* ----- Download App CTA Box Added Below ----- */}
            <div className="mt-20 text-center">
                <p className="text-2xl font-semibold text-gray-800 mb-6">
                    Download our app for instant orders — fast, simple & reliable!
                </p>

                <a
                    href="/demo-app.pdf"   // Demo file; replace later
                    download
                    className="
                        inline-block
                        bg-orange-500 hover:bg-orange-600
                        text-white font-bold
                        px-10 py-4
                        rounded-full shadow-xl 
                        transition duration-300 
                        transform hover:scale-105
                    "
                >
                    Download App
                </a>
            </div>

        </section>
    );
}
