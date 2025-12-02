"use client";
import {
    Fuel,
    Wrench,
    Bike,
    Car,
    Truck,
    Package,
    Bus,
    Cog,
    Hammer
} from "lucide-react";

export default function DeliverSection() {
    const services = [
        {
            icon: <Fuel size={40} className="text-orange-400" />,
            title: "Fuel Delivery",
            urdu: "فیول ڈلیوری",
            desc: "Fast fuel delivered anywhere",
        },
        {
            icon: <Wrench size={40} className="text-orange-400" />,
            title: "Book Mechanic",
            urdu: "مکینک بُک کریں",
            desc: "On-spot mechanic booking",
        },
        {
            icon: <Bike size={40} className="text-orange-400" />,
            title: "Bike Ride",
            urdu: "بائیک رائیڈ",
            desc: "Quick and fast bike ride",
        },
        {
            icon: <Car size={40} className="text-orange-400" />,
            title: "Rickshaw Ride",
            urdu: "رکشہ رائیڈ",
            desc: "Safe and affordable ride",
        },
        {
            icon: <Truck size={40} className="text-orange-400" />,
            title: "Loader Service",
            urdu: "لوڈر سروس",
            desc: "Heavy items moving service",
        },
        {
            icon: <Package size={40} className="text-orange-400" />,
            title: "Pickup Delivery",
            urdu: "پِک اَپ ڈلیوری",
            desc: "Urgent pickup for goods",
        },
        {
            icon: <Bus size={40} className="text-orange-400" />,
            title: "Van Ride",
            urdu: "وین سروس",
            desc: "Family & cargo van service",
        },
        {
            icon: <Cog size={40} className="text-orange-400" />,
            title: "Car Spare Parts",
            urdu: "کار اسپیئر پارٹس",
            desc: "Quick spare parts delivery",
        },
        {
            icon: <Hammer size={40} className="text-orange-400" />,
            title: "Auto Accessories",
            urdu: "آٹو ایکسیسریز",
            desc: "Automotive accessories delivery",
        },
    ];

    return (
        <section className="py-20 bg-gradient-to-b from-gray-900 to-black text-white">

            <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-extrabold drop-shadow-lg">
                    What We Can Deliver?
                </h2>
                <p className="text-gray-300 text-xl mt-2">ہم کیا پہنچا سکتے ہیں؟</p>
            </div>

            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 px-6">
                {services.map((item, index) => (
                    <div
                        key={index}
                        className="relative group p-7 rounded-3xl bg-white/10 border border-white/20 backdrop-blur-xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 overflow-hidden"
                    >
                        <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                            {item.icon}
                        </div>

                        <h3 className="text-xl font-bold">{item.title}</h3>
                        <p className="text-orange-400 text-sm font-semibold">{item.urdu}</p>
                        <p className="text-gray-300 text-sm mt-2">{item.desc}</p>

                        <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 bg-gradient-to-r from-orange-500/20 to-red-500/20 blur-xl transition duration-300 pointer-events-none"></div>

                        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-orange-500 to-red-600 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
                    </div>
                ))}
            </div>
        </section>
    );
}
