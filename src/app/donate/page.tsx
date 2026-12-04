import { PublicPhotoSection } from "@/shared/components/editorial/PublicPhotoSection";
import type { Metadata } from "next";
import Image from "next/image";
import { CalmHeading } from "@/shared/components/editorial";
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
        className="mx-auto w-full max-w-xl flex-grow px-5 pb-20 pt-32 lg:pt-40"
      >
        <CalmHeading
          kicker="Support YAD"
          title="Donate to YAD"
          intro="Your gift supports education, housing and community programs in Cambodia."
        />
        <div className="mt-10 text-center rounded-md border border-outline-variant/40 bg-surface p-6 shadow-[0_18px_40px_-24px_rgb(17_20_19/0.25)] sm:p-8">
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
            className="mt-3 inline-block rounded-control py-2 text-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            href="/assets/images/Bank-image-qr.jpg"
            download
          >
            Save QR image
          </a>
        </div>
        <PublicPhotoSection collection="donate" />
      </main>
      <Footer />
    </>
  );
}
