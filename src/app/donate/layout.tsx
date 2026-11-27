import Navbar from "@/shared/components/layout/Navbar";
import Footer from "@/shared/components/layout/Footer";

export default function DonateLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <div id="main-content" tabIndex={-1} className="flex-grow bg-surface-container-lowest">
        {children}
      </div>
      <Footer />
    </div>
  );
}
