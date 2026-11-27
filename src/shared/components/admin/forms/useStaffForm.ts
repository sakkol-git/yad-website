"use client";

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type FocusEvent,
  type FormEvent,
} from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import type { z } from "zod";

type Values = Record<string, FormDataEntryValue>;
type Result = { success: boolean; error?: string };

interface StaffFormOptions {
  /** Checked in the browser for inline errors; the server action checks again. */
  schema?: z.ZodType;
  /** Turns form values into what the schema expects (numbers, booleans). */
  prepare?: (values: Values) => Record<string, unknown>;
  onSubmit: (values: Record<string, unknown>, formData: FormData) => Promise<Result>;
  /** Toast after saving, with the same verb as the button: "Event added", "Changes saved". */
  successMessage: string;
  onSuccess?: () => void;
}

const NETWORK_ERROR =
  "Couldn't save. Check your connection and try again; your changes are still here.";

/**
 * The one submit behaviour for staff forms: inline errors on blur and submit, a summary, focus on the
 * first error, a single submit at a time, values kept on error, then toast, refresh and close.
 */
export function useStaffForm({
  schema,
  prepare,
  onSubmit,
  successMessage,
  onSuccess,
}: StaffFormOptions) {
  const router = useRouter();
  const baseId = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [focusRequest, setFocusRequest] = useState(0);

  const read = useCallback(() => {
    const formData = new FormData(formRef.current ?? undefined);
    const raw = Object.fromEntries(formData.entries());
    return { formData, values: prepare ? prepare(raw) : raw };
  }, [prepare]);

  const validate = useCallback(
    (values: Record<string, unknown>) => {
      if (!schema) return {};
      const result = schema.safeParse(values);
      if (result.success) return {};
      const found: Record<string, string> = {};
      for (const issue of result.error.issues) {
        const key = String(issue.path[0] ?? "");
        if (key && !found[key]) found[key] = issue.message;
      }
      return found;
    },
    [schema],
  );

  useEffect(() => {
    if (!focusRequest) return;
    formRef.current?.querySelector<HTMLElement>("[aria-invalid='true']")?.focus();
  }, [focusRequest]);

  const onBlur = useCallback(
    (event: FocusEvent<HTMLFormElement>) => {
      const name = (event.target as unknown as HTMLInputElement).name;
      if (!name || !schema) return;
      const fieldError = validate(read().values)[name];
      setErrors((current) => {
        if (current[name] === fieldError) return current;
        const next = { ...current };
        if (fieldError) next[name] = fieldError;
        else delete next[name];
        return next;
      });
    },
    [read, schema, validate],
  );

  const handleSubmit = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      if (pending) return;
      const { formData, values } = read();
      const found = validate(values);
      setErrors(found);
      if (Object.keys(found).length > 0) {
        setFormError(null);
        setFocusRequest((n) => n + 1);
        return;
      }
      setPending(true);
      setFormError(null);
      try {
        const result = await onSubmit(values, formData);
        if (!result.success) {
          setFormError(result.error || NETWORK_ERROR);
          return;
        }
        toast.success(successMessage);
        router.refresh();
        onSuccess?.();
      } catch {
        setFormError(NETWORK_ERROR);
      } finally {
        setPending(false);
      }
    },
    [pending, read, validate, onSubmit, successMessage, router, onSuccess],
  );

  const reset = useCallback(() => {
    setErrors({});
    setFormError(null);
  }, []);

  return {
    formRef,
    errors,
    formError,
    pending,
    /** Spread on the <form>. */
    formProps: { ref: formRef, onSubmit: handleSubmit, onBlur, noValidate: true },
    /** A stable id for a field, for FormField and the error summary links. */
    fieldId: (name: string) => `${baseId}-${name}`,
    reset,
  };
}
