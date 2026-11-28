"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  importLinkedImagesAction,
  type ImportResult,
  type LinkedImage,
} from "@/server/actions/media-import.actions";
import { Button } from "@/shared/components/ui/Button";

function hostOf(url: string) {
  try {
    return new URL(url).hostname;
  } catch {
    return url;
  }
}

export function ImportLinkedImages({ linked }: { linked: LinkedImage[] }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [results, setResults] = useState<ImportResult[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  const run = () =>
    startTransition(async () => {
      setError(null);
      const result = await importLinkedImagesAction({});
      if (!result.success || !result.data) {
        setError(result.error ?? "The copy didn't run. Try again.");
        return;
      }
      setResults(result.data);
      router.refresh();
    });

  const rows = results ?? linked.map((item) => ({ ...item, ok: false, message: "Not copied yet" }));
  const failed = results?.filter((r) => !r.ok).length ?? 0;

  return (
    <section className="space-y-4" aria-labelledby="linked-images">
      <h2 id="linked-images" className="text-lg font-semibold text-on-surface">
        {linked.length === 0 && !results
          ? "Every image is in our storage."
          : `${linked.length} image${linked.length === 1 ? "" : "s"} still shown from other websites`}
      </h2>
      {linked.length > 0 && (
        <Button type="button" variant="primary" size="md" disabled={isPending} onClick={run}>
          {isPending ? "Copying… this can take a minute" : "Copy images into our storage"}
        </Button>
      )}
      {error && (
        <p role="alert" className="text-sm text-error">
          {error}
        </p>
      )}
      {results && (
        <p role="status" className="text-sm">
          {results.length - failed} copied, {failed} could not be copied
          {failed ? ". Upload those again from each record's form." : "."}
        </p>
      )}
      {rows.length > 0 && (
        <ul className="divide-y divide-outline-variant/40 rounded-control border border-outline-variant/40">
          {rows.map((row, index) => (
            <li
              key={`${row.id}-${index}`}
              className="flex flex-wrap justify-between gap-2 p-3 text-sm"
            >
              <span>
                <span className="font-semibold">{row.name}</span>{" "}
                <span className="text-on-surface-variant">
                  · {row.area} · from {hostOf(row.url)}
                </span>
              </span>
              <span className={results ? (row.ok ? "text-primary" : "text-error") : ""}>
                {row.message}
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
