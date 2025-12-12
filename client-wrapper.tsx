"use client";

import { usePathname } from "next/navigation";
import Navbar from "@/Components/Header/page";
import Footer from "@/Components/Footer/page";

export default function ClientWrapper({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();
    const isAdmin = pathname?.startsWith("/admin");

    return (
        <>
            {!isAdmin && <Navbar />}
            {children}
            {!isAdmin && <Footer />}
        </>
    );
}
