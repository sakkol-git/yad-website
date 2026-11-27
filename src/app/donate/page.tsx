import Navbar from "@/shared/components/layout/Navbar";
import Footer from "@/shared/components/layout/Footer";
import type { Metadata } from "next";
import { DonateHero } from "@/features/Entities/donations/components/DonateHero";
import { DonationPortal } from "@/features/Entities/donations/components/DonationOptions";
import { DonationImpact } from "@/features/Entities/donations/components/DonationImpact";

export const metadata: Metadata = {
  title: "Donate",
  description:
    "Invest in Cambodia's future leaders. Your contribution funds safe housing, digital literacy, and community education.",
};

export default function DonatePage() {
  return (
    <>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="flex-grow bg-surface-container-lowest">
        <DonateHero />
        <DonationPortal />
        <DonationImpact />
      </main>
      <Footer />
    </>
  );
}
