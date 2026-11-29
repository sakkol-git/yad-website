"use client";

import { CalmHeading } from "@/shared/components/editorial";
import { FormInput } from "@/shared/components/ui/FormInput";
import { FormSelect } from "@/shared/components/ui/FormSelect";
import { FormTextarea } from "@/shared/components/ui/FormTextarea";
import { Honeypot } from "@/shared/components/ui/Honeypot";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/shared/components/ui/Button";
import { submitStudentApplicationAction } from "@/server/actions/apply.actions";
import { toast } from "sonner";

export default function ApplyPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isDirty, setIsDirty] = useState(false);
  const submitting = useRef(false);

  useEffect(() => {
    if (!isDirty) return;
    const warn = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = "";
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [isDirty]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting.current) return;
    submitting.current = true;
    setIsSubmitting(true);

    const formData = new FormData(e.currentTarget);
    try {
      const result = await submitStudentApplicationAction(formData);
      if (!result.success || result.error) {
        toast.error(result.error || "Failed to submit application");
        return;
      }
      setIsDirty(false);
      setIsSuccess(true);
    } catch {
      toast.error(
        "Your application could not be submitted. Your answers are still here. Please try again.",
      );
    } finally {
      submitting.current = false;
      setIsSubmitting(false);
    }
  }

  if (isSuccess) {
    return (
      <main className="bg-background px-4 pb-section-gap pt-32 sm:px-6 lg:pt-40">
        <CalmHeading
          className="mx-auto max-w-3xl"
          kicker="Student Applications"
          title="Application Submitted"
          intro="Thank you for applying to YAD Cambodia."
        />
        <div className="max-w-2xl mx-auto px-6 py-20 text-center">
          <span aria-hidden="true" className="material-symbols-outlined text-6xl text-primary mb-6">
            check_circle
          </span>
          <h2 className="text-2xl font-bold text-on-surface mb-4">
            We've received your application!
          </h2>
          <p className="text-on-surface-variant mb-8">
            Our team will review your application and get back to you within 2-3 weeks.
          </p>
          <Button asChild>
            <a href="/">Return home</a>
          </Button>
        </div>
      </main>
    );
  }

  return (
    <main className="bg-background px-4 pb-section-gap pt-32 sm:px-6 lg:pt-40">
      <CalmHeading
        className="mx-auto max-w-3xl"
        kicker="Join YAD"
        title="Student Applications"
        intro="Apply for our dormitory programs, scholarships, and youth development initiatives."
      />

      <section className="py-16 bg-background">
        <div className="max-w-3xl mx-auto">
          <form
            onChange={() => setIsDirty(true)}
            onSubmit={handleSubmit}
            className="rounded-md border border-outline-variant/40 bg-surface p-6 shadow-[0_18px_40px_-24px_rgb(17_20_19/0.25)] sm:p-8"
          >
            <Honeypot />
            <h2 className="text-2xl font-bold text-primary mb-6">Application Form</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label htmlFor="firstName" className="block text-sm font-bold mb-2">
                  First Name
                </label>
                <FormInput
                  id="firstName"
                  name="firstName"
                  required
                  aria-required="true"
                  type="text"
                  className="bg-surface font-normal placeholder:text-on-surface-variant focus-visible:ring-2 focus-visible:ring-primary"
                  placeholder="John"
                />
              </div>
              <div>
                <label htmlFor="lastName" className="block text-sm font-bold mb-2">
                  Last Name
                </label>
                <FormInput
                  id="lastName"
                  name="lastName"
                  required
                  aria-required="true"
                  type="text"
                  className="bg-surface font-normal placeholder:text-on-surface-variant focus-visible:ring-2 focus-visible:ring-primary"
                  placeholder="Doe"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-bold mb-2">
                  Email Address
                </label>
                <FormInput
                  id="email"
                  name="email"
                  required
                  aria-required="true"
                  type="email"
                  className="bg-surface font-normal placeholder:text-on-surface-variant focus-visible:ring-2 focus-visible:ring-primary"
                  placeholder="john.doe@example.com"
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-bold mb-2">
                  Phone Number
                </label>
                <FormInput
                  id="phone"
                  name="phone"
                  required
                  aria-required="true"
                  type="tel"
                  className="bg-surface font-normal placeholder:text-on-surface-variant focus-visible:ring-2 focus-visible:ring-primary"
                  placeholder="+855 12 345 678"
                />
              </div>
            </div>

            <div className="mb-6">
              <label htmlFor="educationLevel" className="block text-sm font-bold mb-2">
                Current Education Level
              </label>
              <FormSelect
                id="educationLevel"
                name="educationLevel"
                required
                aria-required="true"
                className="h-14 appearance-auto focus:ring-primary bg-surface font-normal placeholder:text-on-surface-variant focus-visible:ring-2 focus-visible:ring-primary"
              >
                <option value="">Select your level...</option>
                <option value="High School">High School</option>
                <option value="Undergraduate">Undergraduate (University)</option>
                <option value="Postgraduate">Postgraduate</option>
                <option value="Vocational">Vocational Training</option>
                <option value="Other">Other</option>
              </FormSelect>
            </div>

            <div className="mb-8">
              <label htmlFor="essay" className="block text-sm font-bold mb-2">
                Why do you want to join YAD Cambodia?
              </label>
              <p className="text-xs text-on-surface-variant mb-3">
                Please tell us about your goals, background, and how you hope to contribute to our
                community. (Min. 100 words)
              </p>
              <FormTextarea
                id="essay"
                name="essay"
                required
                aria-required="true"
                rows={6}
                minLength={100}
                className="bg-surface font-normal placeholder:text-on-surface-variant focus-visible:ring-2 focus-visible:ring-primary"
                placeholder="I want to join YAD because..."
              />
            </div>

            <div className="flex justify-end">
              <Button
                type="submit"
                size="lg"
                disabled={isSubmitting}
                aria-busy={isSubmitting}
                aria-disabled={isSubmitting}
              >
                {isSubmitting ? "Submitting..." : "Submit Application"}
              </Button>
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}
