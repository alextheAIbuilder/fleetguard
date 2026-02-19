import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Dashboard from "@/components/Dashboard";
import ROICalculator from "@/components/ROICalculator";
import ClientLogos from "@/components/ClientLogos";
import CaseStudies from "@/components/CaseStudies";
import Pricing from "@/components/Pricing";
import DemoForm from "@/components/DemoForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <ClientLogos />
      <Services />
      <Dashboard />
      <ROICalculator />
      <CaseStudies />
      <Pricing />
      <DemoForm />
      <Footer />
    </main>
  );
}
