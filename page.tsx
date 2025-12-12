import Hero from "@/Components/Sections/Hero";
import DeliverSection from "@/Components/Sections/Deliver";
import HowItWorks from "@/Components/Sections/HowItWorks";
import WhyChoose from "@/Components/Sections/WhyChoose";
import OrderForm from "@/Components/Sections/OrderForm";
import VisitorCounter from "@/Components/Sections/VisitorCounter";

export default function Home() {
  return (
    <>
      <section id="home"><Hero /></section>
      <section id="services">
        <DeliverSection /> {/* readonly */}
        <HowItWorks />
        <WhyChoose />
        <VisitorCounter />
      </section>
      <section id="order"><OrderForm /></section>
    </>
  );
}
