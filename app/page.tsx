import Footer from "@/Components/Footer/page";
import Navbar from "@/Components/Header/page";
import DeliverSection from "@/Components/Sections/Deliver";
import Hero from "@/Components/Sections/Hero";
import HowItWorks from "@/Components/Sections/HowItWorks";
import OrderForm from "@/Components/Sections/OrderForm";
import WhyChoose from "@/Components/Sections/WhyChoose";
import Image from "next/image";

export default function Home() {
  return (
    <>

      <Navbar />
      <section id="home">
        <Hero />
      </section>

      <section id="services">
        <DeliverSection />
        <HowItWorks />
        <WhyChoose />
      </section>

      <section id="order">
        <OrderForm />
      </section>
      <Footer />


    </>
  );
}
