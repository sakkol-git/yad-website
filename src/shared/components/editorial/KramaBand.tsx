import { cn } from "@/shared/lib/utils";

/** A strip of krama check used as a section divider or a closing band. */
export function KramaBand({
  tone = "coral",
  className,
}: {
  tone?: "coral" | "forest" | "saffron";
  className?: string;
}) {
  const ink = {
    coral: "[--krama-ink:rgb(232_104_74/0.55)]",
    forest: "[--krama-ink:rgb(15_76_58/0.5)]",
    saffron: "[--krama-ink:rgb(224_140_0/0.5)]",
  }[tone];
  return <div aria-hidden="true" className={cn("krama h-3 w-full", ink, className)} />;
}
