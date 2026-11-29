import { PaperCard, type PaperTone } from "@/shared/components/editorial";
interface ImpactPathCardProps {
  tone: PaperTone;
  icon: string;
  title: string;
  description: string;
  linkLabel: string;
  linkHref: string;
}
export function ImpactPathCard({
  tone,
  icon,
  title,
  description,
  linkLabel,
  linkHref,
}: ImpactPathCardProps) {
  return (
    <PaperCard tone={tone} href={linkHref} tape>
      <span aria-hidden="true" className="material-symbols-outlined mb-6 text-3xl">
        {icon}
      </span>
      <h3 className="text-2xl font-semibold">{title}</h3>
      <p className="mt-4 leading-relaxed">{description}</p>
      <span className="mt-6 inline-block font-semibold underline underline-offset-4">
        {linkLabel}
      </span>
    </PaperCard>
  );
}
