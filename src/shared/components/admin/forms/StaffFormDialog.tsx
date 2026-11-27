"use client";

import type { ReactNode } from "react";
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogForm,
  DialogHeader,
  DialogTitle,
  type DialogSize,
} from "@/shared/components/ui/Dialog";
import { Button } from "@/shared/components/ui/Button";
import { FormErrorSummary } from "./FormErrorSummary";
import type { useStaffForm } from "./useStaffForm";

interface StaffFormDialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  size?: DialogSize;
  /** Same verb as the toast: "Add event" / "Event added", "Save changes" / "Changes saved". */
  submitLabel: string;
  pendingLabel?: string;
  form: ReturnType<typeof useStaffForm>;
  /** Field labels for the error summary. */
  labels?: Record<string, string>;
  children: ReactNode;
}

/** Create and edit dialogs: fixed header and footer, scrolling fields, Cancel left of the main action. */
export function StaffFormDialog({
  open,
  onClose,
  title,
  description,
  size = "md",
  submitLabel,
  pendingLabel = "Saving…",
  form,
  labels,
  children,
}: StaffFormDialogProps) {
  const close = () => {
    if (form.pending) return;
    form.reset();
    onClose();
  };
  return (
    <Dialog open={open} onOpenChange={(next) => !next && close()}>
      <DialogContent size={size}>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          {description && <DialogDescription>{description}</DialogDescription>}
        </DialogHeader>
        <DialogForm {...form.formProps} aria-busy={form.pending || undefined}>
          <DialogBody>
            <FormErrorSummary
              errors={form.errors}
              formError={form.formError}
              fieldId={form.fieldId}
              labels={labels}
            />
            <div className="space-y-5">{children}</div>
          </DialogBody>
          <DialogFooter>
            <Button
              type="button"
              size="md"
              variant="neutral"
              onClick={close}
              disabled={form.pending}
            >
              Cancel
            </Button>
            <Button type="submit" size="md" variant="primary" disabled={form.pending}>
              {form.pending ? pendingLabel : submitLabel}
            </Button>
          </DialogFooter>
        </DialogForm>
      </DialogContent>
    </Dialog>
  );
}
