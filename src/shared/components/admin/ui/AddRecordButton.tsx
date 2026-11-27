"use client";

import Link from "next/link";
import { Button } from "@/shared/components/ui/Button";
import { useUrlParams } from "@/shared/hooks/useUrlParams";

/** The page header's main action. Opens the page's create dialog through `?new=1`. */
export function AddRecordButton({ label }: { label: string }) {
  const { hrefWith } = useUrlParams();
  return (
    <Button asChild size="md" variant="primary">
      <Link href={hrefWith({ new: "1" }, { resetPage: false })} scroll={false}>
        <span aria-hidden="true" className="material-symbols-outlined text-[20px]">
          add
        </span>
        {label}
      </Link>
    </Button>
  );
}
