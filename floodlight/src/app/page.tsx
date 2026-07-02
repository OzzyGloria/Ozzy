import Hero from "@/components/sections/Hero";
import TrustStrip from "@/components/sections/TrustStrip";
import Reel from "@/components/sections/Reel";
import Sessions from "@/components/sections/Sessions";
import Difference from "@/components/sections/Difference";
import HowItWorks from "@/components/sections/HowItWorks";
import Testimonials from "@/components/sections/Testimonials";
import BookingForm from "@/components/sections/BookingForm";
import Faq from "@/components/sections/Faq";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <main id="main">
        <Hero />
        <TrustStrip />
        {/* Real footage: <Reel src="/media/showreel.mp4" poster="/media/showreel-poster.jpg" /> — see ReelSlot.tsx */}
        <Reel />
        <Sessions />
        <Difference />
        <HowItWorks />
        <Testimonials />
        <BookingForm />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
