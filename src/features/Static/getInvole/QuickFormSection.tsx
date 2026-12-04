"use client";

import { Honeypot } from "@/shared/components/ui/Honeypot";
import { useEffect, useRef, useState, useTransition } from "react";
import { FormInput } from "@/shared/components/ui/FormInput";
import { FormField, FORM_CARD_CLASSES } from "@/shared/components/ui/FormField";
import { FormTextarea } from "@/shared/components/ui/FormTextarea";
import { cn } from "@/shared/lib/utils";
import { Button } from "@/shared/components/ui/Button";
import { RevealOnScroll } from "@/shared/components/animations/RevealOnScroll";
import { Kicker, Statement } from "@/shared/components/editorial";
import { submitQuickFormAction } from "@/server/actions/contact.actions";

const CHOICE_CLASSES =
  "flex h-12 items-center justify-center rounded-control border border-outline/80 px-4 text-base font-semibold text-on-surface transition-colors peer-checked:border-primary peer-checked:bg-primary peer-checked:text-on-primary peer-focus-visible:ring-2 peer-focus-visible:ring-primary peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-surface";

export function QuickFormSection() {
  const [formState, setFormState] = useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [isPending, startTransition] = useTransition();
  const confirmation = useRef<HTMLHeadingElement>(null);

  // The confirmation is much shorter than the form it replaces, which would leave a phone
  // scrolled past it. Bring it into view and move focus to its heading.
  useEffect(() => {
    if (formState !== "success") return;
    confirmation.current?.focus({ preventScroll: true });
    confirmation.current?.scrollIntoView({ block: "center" });
  }, [formState]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage("");
    const formData = new FormData(e.currentTarget);

    startTransition(async () => {
      const result = await submitQuickFormAction(formData);
      if (!result.success || result.error) {
        setErrorMessage(result.error || "Submission failed");
        setFormState("error");
      } else {
        setFormState("success");
      }
    });
  };

  if (formState === "success") {
    return (
      <section
        id="involvement-form"
        className="scroll-mt-24 py-24 md:py-32 px-6 md:px-12 lg:px-16 bg-background"
      >
        <div className={cn(FORM_CARD_CLASSES, "mx-auto max-w-3xl text-center")}>
          <h2
            ref={confirmation}
            tabIndex={-1}
            className="font-headline-lg text-4xl text-primary mb-6 tracking-tight focus:outline-none"
          >
            Message received
          </h2>
          <p className="font-body-lg text-on-surface-variant mb-10 leading-relaxed">
            Thank you for getting in touch. Our team will review your message and respond.
          </p>
          <Button variant="outline" onClick={() => setFormState("idle")}>
            Send another message
          </Button>
        </div>
      </section>
    );
  }

  return (
    <section
      id="involvement-form"
      className="scroll-mt-24 py-24 md:py-32 px-6 md:px-12 lg:px-16 bg-background"
    >
      <RevealOnScroll className="max-w-4xl mx-auto">
        <div className="mb-16">
          <Kicker>Take action</Kicker>
          <Statement>Tell us how you’d like to help</Statement>
          <p className="font-body-lg text-on-surface-variant max-w-2xl leading-relaxed">
            Tell us about your interests and how you would like to get involved.
          </p>
        </div>

        <form onSubmit={handleSubmit} className={cn(FORM_CARD_CLASSES, "space-y-5")}>
          <Honeypot />
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <FormField label="First name" htmlFor="quick-first-name">
              <FormInput
                name="firstName"
                type="text"
                autoComplete="given-name"
                required
                aria-required="true"
                disabled={isPending}
                aria-invalid={formState === "error"}
                aria-describedby={formState === "error" ? "quick-form-error" : undefined}
              />
            </FormField>
            <FormField label="Last name" htmlFor="quick-last-name">
              <FormInput
                name="lastName"
                type="text"
                autoComplete="family-name"
                required
                aria-required="true"
                disabled={isPending}
                aria-invalid={formState === "error"}
                aria-describedby={formState === "error" ? "quick-form-error" : undefined}
              />
            </FormField>
          </div>

          <FormField label="Email address" htmlFor="quick-email">
            <FormInput
              name="email"
              type="email"
              autoComplete="email"
              required
              aria-required="true"
              disabled={isPending}
              aria-invalid={formState === "error"}
              aria-describedby={formState === "error" ? "quick-form-error" : undefined}
            />
          </FormField>

          <fieldset disabled={isPending}>
            <legend className="mb-2 text-sm font-semibold text-on-surface">I’d like to</legend>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              <label className="cursor-pointer">
                <input className="peer sr-only" name="interest" type="radio" value="fund" />
                <span className={CHOICE_CLASSES}>Fund projects</span>
              </label>
              <label className="cursor-pointer">
                <input
                  className="peer sr-only"
                  name="interest"
                  type="radio"
                  value="mentor"
                  defaultChecked
                />
                <span className={CHOICE_CLASSES}>Volunteer</span>
              </label>
              <label className="cursor-pointer">
                <input className="peer sr-only" name="interest" type="radio" value="partner" />
                <span className={CHOICE_CLASSES}>Partnership</span>
              </label>
            </div>
          </fieldset>

          <FormField label="Message" htmlFor="quick-message" optional>
            <FormTextarea name="message" rows={3} disabled={isPending} />
          </FormField>

          {formState === "error" && (
            <div
              id="quick-form-error"
              role="alert"
              className="rounded-control border border-error/30 bg-error/10 p-4 text-sm text-error"
            >
              {errorMessage || "An unexpected error occurred. Please try again."}
            </div>
          )}

          <Button
            className="mt-2 w-full"
            type="submit"
            size="lg"
            disabled={isPending}
            aria-busy={isPending}
            aria-disabled={isPending}
          >
            {isPending ? "Sending..." : "Send message"}
          </Button>
        </form>
      </RevealOnScroll>
    </section>
  );
}
