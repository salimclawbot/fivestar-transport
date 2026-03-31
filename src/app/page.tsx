import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import DiagonalDivider from "@/components/DiagonalDivider";
import Stats from "@/components/Stats";
import Services from "@/components/Services";
import SocialProof from "@/components/SocialProof";
import WhyUs from "@/components/WhyUs";
import Testimonials from "@/components/Testimonials";
import Areas from "@/components/Areas";
import QuoteForm from "@/components/QuoteForm";
import Footer from "@/components/Footer";
import MobileCallBar from "@/components/MobileCallBar";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <DiagonalDivider />
      <Stats />
      <Services />
      <SocialProof />
      <WhyUs />
      <Testimonials />
      <Areas />
      <QuoteForm />
      <Footer />
      <MobileCallBar />
    </>
  );
}
