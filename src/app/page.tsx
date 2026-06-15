import { GiveawayHeader } from "@/components/GiveawayHeader";
import { Hero } from "@/components/Hero";
import { Ticker } from "@/components/Ticker";
import { PrizeSection } from "@/components/PrizeSection";
import { ReferralSystem } from "@/components/ReferralSystem";
import { ServicesGrid } from "@/components/ServicesGrid";
import { LinksGrid } from "@/components/LinksGrid";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#080808] text-white">
      <GiveawayHeader />
      <Hero />
      <Ticker />
      <PrizeSection />
      <ReferralSystem />
      <ServicesGrid />
      <LinksGrid />
      <Footer />
    </main>
  );
}