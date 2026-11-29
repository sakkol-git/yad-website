import Navbar from "@/shared/components/layout/Navbar";
import Footer from "@/shared/components/layout/Footer";
import { PageTransition } from "@/shared/components/layout/PageTransition";

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="public-site flex flex-col min-h-screen bg-background">
      <Navbar />
      <div id="main-content" tabIndex={-1} className="flex-grow">
        <PageTransition>{children}</PageTransition>
      </div>
      <Footer />
    </div>
  );
}
