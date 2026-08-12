import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import BestSellers from "@/components/sections/BestSellers";
import Menu from "@/components/sections/Menu";
import Gallery from "@/components/sections/Gallery";
import Reviews from "@/components/sections/Reviews";
import Location from "@/components/sections/Location";
import OpeningHours from "@/components/sections/OpeningHours";
import AnimatedDivider from "@/components/ui/AnimatedDivider";
import WhatsAppButton from "@/components/ui/WhatsAppButton";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <AnimatedDivider />
      <BestSellers />
      <Menu />
      <AnimatedDivider />
      <Gallery />
      <Reviews />
      <AnimatedDivider />
      <Location />
      <OpeningHours />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}