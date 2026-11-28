import type { Metadata } from "next";
import Image from "next/image";
import Footer from "@/shared/components/layout/Footer";
import Navbar from "@/shared/components/layout/Navbar";

export const metadata: Metadata = {
  title: "Donate to YAD",
  description: "Support education, housing and community programs in Cambodia.",
};

export default function DonatePage() {
  return (
    <>
      <Navbar />
      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto w-full max-w-xl flex-grow px-5 pb-20 pt-28 text-center"
      >
        <h1 className="text-4xl font-light tracking-tight">Donate to YAD</h1>
        <p className="mt-3 text-on-surface-variant">
          Your gift supports education, housing and community programs in Cambodia.
        </p>
        <div className="mt-6 rounded-control border border-outline-variant/30 bg-surface p-6">
          <Image
            src="/assets/images/Bank-image-qr.jpg"
            alt="YAD ACLEDA Bank donation QR code, merchant ID 24482224"
            width={398}
            height={566}
            className="mx-auto h-auto w-full max-w-xs"
            unoptimized
            preload
          />
          <p className="mt-4 font-semibold">ACLEDA Bank · YAD</p>
          <p className="mt-2">
            Scan with your banking app and check the account name and currency before confirming.
          </p>
          <a
            className="mt-3 inline-block py-2 text-primary underline"
            href="/assets/images/Bank-image-qr.jpg"
            download
          >
            Save QR image
          </a>
        </div>
      </main>
      <Footer />
    </>
  );
}
