import { createClient } from "@/shared/lib/supabase/server";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Button } from "@/shared/components/ui/Button";
import { Metadata } from "next";
import { PageHero, PaperCard, Statement } from "@/shared/components/editorial";

type PageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const supabase = await createClient();
  const { data: donor } = await supabase
    .from("public_donors")
    .select("name, description")
    .eq("id", resolvedParams.id)
    .single();

  if (!donor) {
    return {
      title: "Donor Not Found",
    };
  }

  return {
    title: `${donor.name} - YAD Supporter`,
    description: donor.description || `Read about ${donor.name}'s support for YAD Cambodia.`,
  };
}

export default async function DonorDetailPage({ params }: PageProps) {
  const resolvedParams = await params;
  const supabase = await createClient();

  const { data: donor, error } = await supabase
    .from("public_donors")
    .select("*")
    .eq("id", resolvedParams.id)
    .single();

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const typedDonor = donor as any;

  if (error || !typedDonor) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-background pb-24">
      <PageHero
        kicker="Verified Supporter"
        title={<span className="break-words">{typedDonor.name}</span>}
        intro={typedDonor.country || "Global Supporter"}
        image={
          typedDonor.avatar_url
            ? {
                src: typedDonor.avatar_url,
                alt: `Portrait of ${typedDonor.name}`,
              }
            : undefined
        }
      >
        {!typedDonor.avatar_url && (
          <span
            aria-hidden="true"
            className="material-symbols-outlined rounded-md bg-surface p-5 text-5xl text-primary shadow-sm"
          >
            person
          </span>
        )}
        <Link
          href="/donors"
          className="inline-flex items-center gap-2 rounded-sm text-sm font-bold text-primary underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4"
        >
          <span aria-hidden="true" className="material-symbols-outlined text-base">
            arrow_back
          </span>
          Back to All Donors
        </Link>
      </PageHero>

      <div className="container mx-auto max-w-5xl px-4 pt-16 sm:px-6 lg:pt-20">
        <PaperCard>
          {typedDonor.description && (
            <p className="mb-10 break-words text-xl leading-relaxed text-on-surface md:text-2xl">
              &ldquo;{typedDonor.description}&rdquo;
            </p>
          )}
          <dl className="grid grid-cols-1 gap-8 sm:grid-cols-2">
            <div>
              <dt className="mb-3 text-sm font-bold text-on-surface-variant">Donation Date</dt>
              <dd className="text-lg text-on-surface">
                {typedDonor.donation_date
                  ? new Date(typedDonor.donation_date).toLocaleDateString(undefined, {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })
                  : "Ongoing Support"}
              </dd>
            </div>
            {typedDonor.amount && (
              <div>
                <dt className="mb-3 text-sm font-bold text-on-surface-variant">Contribution</dt>
                <dd className="flex items-start gap-2 text-2xl font-semibold text-primary">
                  <span aria-hidden="true" className="material-symbols-outlined mt-1 text-xl">
                    favorite
                  </span>
                  <span className="min-w-0 break-words">${typedDonor.amount.toLocaleString()}</span>
                </dd>
              </div>
            )}
          </dl>
        </PaperCard>

        <div className="mt-12">
          <PaperCard tone="butter" className="text-center">
            <div className="py-6 md:px-8 md:py-10">
              <Statement className="break-words text-3xl text-primary sm:text-4xl lg:text-5xl">
                Join {typedDonor.name} in Making a Difference
              </Statement>
              <p className="mx-auto mb-10 mt-6 max-w-2xl text-base leading-relaxed">
                Your support helps us continue our mission of empowering Cambodian youth through
                education and community development.
              </p>
              <Button size="lg" asChild>
                <Link href="/donate">Become a Donor Today</Link>
              </Button>
            </div>
          </PaperCard>
        </div>
      </div>
    </main>
  );
}
