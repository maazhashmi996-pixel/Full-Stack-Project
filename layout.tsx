import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/Components/Header/page";
import Footer from "@/Components/Footer/page";
import ClientWrapper from "./client-wrapper";

export const metadata: Metadata = {
  title: "Ride to Mechanic | Fast & Reliable Bike & Car Services",
  description:
    "Ride to Mechanic provides on-demand bike and car repair services with expert mechanics at your doorstep.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <ClientWrapper>
          {children}
        </ClientWrapper>
      </body>
    </html>
  );
}
