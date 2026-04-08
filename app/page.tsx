import HeroSection from "@/components/HeroSection";
import CountdownSection from "@/components/CountdownSection";
import ValueSection from "@/components/ValueSection";
import AgendaSection from "@/components/AgendaSection";
import WhySection from "@/components/WhySection";
import StageSection from "@/components/StageSection";
import TicketSection from "@/components/TicketSection";
import DressCodeSection from "@/components/DressCodeSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <HeroSection />
      <CountdownSection />
      <ValueSection />
      <AgendaSection />
      <WhySection />
      <StageSection />
      <TicketSection />
      <DressCodeSection />
      <Footer />
    </main>
  );
}
