import type { Metadata } from "next";
import { BreadcrumbSchema } from "@/shared/components/seo/BreadcrumbSchema";
import { VisionHero } from "@/features/Static/about/mission/VisionHero";
import { MissionLoop } from "@/features/Static/about/mission/MissionLoop";
import { ValuesStrip } from "@/features/Static/about/mission/ValuesStrip";
import {
  ProgramsGetInvolved,
  ServiceLearning,
} from "@/features/Static/programs/components/ProgramsConnection";

const DESCRIPTION =
  "YAD's vision is to transform and empower youth to become future leaders who drive positive change in society. Read our mission and how our programs carry it out.";

export const metadata: Metadata = {
  title: "Mission & Vision",
  description: DESCRIPTION,
  alternates: { canonical: "/about/mission-vision" },
  openGraph: {
    title: "Mission & Vision | YAD Cambodia",
    description: DESCRIPTION,
    url: "https://yadkh.org/about/mission-vision",
  },
};

export default function MissionVisionPage() {
  const breadcrumbs = [
    { name: "Home", url: "https://yadkh.org" },
    { name: "About Us", url: "https://yadkh.org/about" },
    { name: "Mission & Vision", url: "https://yadkh.org/about/mission-vision" },
  ];

  return (
    <main className="overflow-x-clip">
      <BreadcrumbSchema items={breadcrumbs} />
      <VisionHero />
      <MissionLoop />
      <ServiceLearning kicker="Our mission in practice" />
      <ValuesStrip />
      <div className="pb-section-gap bg-background">
        <ProgramsGetInvolved />
      </div>
    </main>
  );
}
