import { useState } from "react";
import Header from "../components/Header";
import ComparisonTable from "../components/landing/sections/ComparisonTable";
import FaqSection from "../components/landing/sections/FaqSection";
import FlavorSelector from "../components/landing/sections/FlavorSelector";
import Footer from "../components/landing/sections/Footer";
import HeroSection from "../components/landing/sections/HeroSection";
import HowItWorksSection from "../components/landing/sections/HowItWorksSection";
import LeadFormSection from "../components/landing/sections/LeadFormSection";
import PouchContentsSection from "../components/landing/sections/PouchContentsSection";

export default function LandingPage() {
  const [leadSubmitted, setLeadSubmitted] = useState(false);

  const handleLeadSubmit = (event) => {
    event.preventDefault();
    // MVP only: this form does not send data yet. Later, connect it to checkout, CRM, email, or Google Sheets.
    setLeadSubmitted(true);
  };

  return (
    <main dir="rtl" className="relative min-h-screen overflow-x-hidden text-center text-white">
      <div className="background-lightning" aria-hidden="true" />
      <Header />
      <HeroSection />
      <FlavorSelector />
      <PouchContentsSection />
      <HowItWorksSection />
      <ComparisonTable />
      <FaqSection />
      <LeadFormSection onSubmit={handleLeadSubmit} submitted={leadSubmitted} />
      <Footer />
    </main>
  );
}
