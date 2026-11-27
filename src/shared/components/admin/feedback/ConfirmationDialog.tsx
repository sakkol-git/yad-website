"use client";

import { useRef } from "react";
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/components/ui/Dialog";
import { Button } from "@/shared/components/ui/Button";

interface ConfirmationDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  /** A question naming the record: "Delete Sokha Chan?" */
  title: string;
  /** What will happen, in plain words. */
  description: string;
  /** Repeats the verb: "Delete donor", not "Confirm". */
  confirmText: string;
  /** Shown while working: "Deleting…". */
  pendingText?: string;
  cancelText?: string;
  isDestructive?: boolean;
  isLoading?: boolean;
  children?: React.ReactNode;
}

/** Confirms every delete, reject, cancel or money action. Cancel has focus when the action is destructive. */
export function ConfirmationDialog({
  isOpen,
  onClose,
  onConfirm,
  title,
  description,
  confirmText,
  pendingText = "Working…",
  cancelText = "Cancel",
  isDestructive = false,
  isLoading = false,
  children,
}: ConfirmationDialogProps) {
  const openerRef = useRef<HTMLElement>(null);
  const cancelRef = useRef<HTMLButtonElement>(null);
  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && !isLoading && onClose()}>
      <DialogContent
        size="sm"
        role="alertdialog"
        onOpenAutoFocus={(event) => {
          openerRef.current =
            document.activeElement instanceof HTMLElement ? document.activeElement : null;
          if (isDestructive && cancelRef.current) {
            event.preventDefault();
            cancelRef.current.focus();
          }
        }}
        onCloseAutoFocus={(event) => {
          if (openerRef.current?.isConnected) {
            event.preventDefault();
            openerRef.current.focus();
          }
        }}
      >
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>
        <DialogBody className="space-y-3">
          <DialogDescription className="text-on-surface">{description}</DialogDescription>
          {children}
        </DialogBody>
        <DialogFooter>
          <Button
            ref={cancelRef}
            size="md"
            variant="neutral"
            onClick={onClose}
            disabled={isLoading}
          >
            {cancelText}
          </Button>
          <Button
            size="md"
            variant={isDestructive ? "danger" : "primary"}
            onClick={onConfirm}
            disabled={isLoading}
            aria-busy={isLoading || undefined}
          >
            {isLoading ? pendingText : confirmText}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
