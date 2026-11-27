"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { statusLabel } from "@/shared/lib/status";

type Result = { success: boolean; error?: string };

/**
 * Status changes from a table row: the new status shows at once, reverts if the server refuses, and the
 * changed row flashes once. Toasts use the same words as the menu: "Marked as reviewed".
 */
export function useStatusChange<Row extends { id: string; status: string }>(
  save: (id: string, status: string) => Promise<Result>,
) {
  const router = useRouter();
  const [overrides, setOverrides] = useState<Record<string, string>>({});
  const [pendingId, setPendingId] = useState<string | null>(null);
  const [changedId, setChangedId] = useState<string | null>(null);

  useEffect(() => {
    if (!changedId) return;
    const timer = setTimeout(() => setChangedId(null), 1500);
    return () => clearTimeout(timer);
  }, [changedId]);

  const change = useCallback(
    async (row: Row, status: string, successMessage?: string) => {
      if (status === (overrides[row.id] ?? row.status)) return;
      setOverrides((current) => ({ ...current, [row.id]: status }));
      setPendingId(row.id);
      const revert = () =>
        setOverrides((current) => {
          const next = { ...current };
          delete next[row.id];
          return next;
        });
      try {
        const result = await save(row.id, status);
        if (!result.success) {
          revert();
          toast.error(
            result.error || "Couldn't change the status. Refresh the page and try again.",
          );
          return;
        }
        setChangedId(row.id);
        toast.success(successMessage ?? `Marked as ${statusLabel(status).toLowerCase()}`);
        router.refresh();
      } catch {
        revert();
        toast.error("Couldn't change the status. Check your connection and try again.");
      } finally {
        setPendingId(null);
      }
    },
    [overrides, save, router],
  );

  return {
    statusOf: (row: Row) => overrides[row.id] ?? row.status,
    change,
    pendingId,
    rowClassName: (row: Row) => (row.id === changedId ? "row-confirm" : undefined),
  };
}
