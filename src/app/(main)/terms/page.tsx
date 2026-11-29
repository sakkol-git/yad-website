import { SectionContainer } from "@/shared/components/layout/SectionContainer";
import type { Metadata } from "next";
import { CalmHeading } from "@/shared/components/editorial";
export const metadata: Metadata = {
  title: "Terms of Service | YAD Cambodia",
  description:
    "Terms and conditions for using the Youth Advancement for Development (YAD) website.",
};

export default function TermsOfServicePage() {
  return (
    <main className="bg-background pb-section-gap">
      <SectionContainer as="div" padY={false}>
        <CalmHeading
          className="mx-auto max-w-[68ch] px-6 pb-12 pt-32 sm:px-8 lg:pt-40"
          kicker="Legal"
          title="Terms of Service."
          intro={
            <>
              Effective Date:{" "}
              {new Date().toLocaleDateString("en-US", { month: "long", year: "numeric" })}
            </>
          }
        />

        <div className="mx-auto max-w-[68ch] rounded-md border border-outline-variant/40 bg-surface p-6 shadow-[0_18px_40px_-24px_rgb(17_20_19/0.25)] sm:p-8">
          <div className="space-y-16">
            <section>
              <h2 className="text-2xl font-semibold tracking-tight text-on-surface mb-6">
                1. Acceptance of Terms
              </h2>
              <p className="text-base font-normal text-on-surface-variant leading-relaxed">
                By accessing and using the Youth Advancement for Development ("YAD") website, you
                agree to be bound by these Terms of Service. If you do not agree with any part of
                these terms, please do not use our website.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold tracking-tight text-on-surface mb-6">
                2. Use of Content
              </h2>
              <p className="text-base font-normal text-on-surface-variant leading-relaxed">
                All content on this website, including text, graphics, logos, and images, is the
                property of YAD Cambodia or its content suppliers and is protected by international
                copyright laws. You may not reproduce, distribute, or modify any content without
                explicit written permission.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold tracking-tight text-on-surface mb-6">
                3. Donations
              </h2>
              <p className="text-base font-normal text-on-surface-variant leading-relaxed">
                All donations made through our website are voluntary and non-refundable. By
                donating, you confirm that you are authorized to use the payment method provided. We
                use secure third-party processors and do not store your full financial information.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold tracking-tight text-on-surface mb-6">
                4. Limitation of Liability
              </h2>
              <p className="text-base font-normal text-on-surface-variant leading-relaxed">
                YAD provides this website on an "as is" and "as available" basis. We make no
                warranties, expressed or implied, regarding the website's operation or the
                information contained within it. We will not be liable for any damages arising from
                the use of this site.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold tracking-tight text-on-surface mb-6">
                5. Changes to Terms
              </h2>
              <p className="text-base font-normal text-on-surface-variant leading-relaxed">
                We reserve the right to modify these Terms of Service at any time. Any changes will
                be posted on this page with an updated effective date. Your continued use of the
                site constitutes acceptance of the modified terms.
              </p>
            </section>
          </div>
        </div>
      </SectionContainer>
    </main>
  );
}
