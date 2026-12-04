"use client";

import { PhotoPrint } from "@/shared/components/editorial/PhotoPrint";
import { PUBLIC_PHOTOS } from "@/shared/constants/public-photos";

import { CalmHeading } from "@/shared/components/editorial";
import { FormField, FORM_CARD_CLASSES } from "@/shared/components/ui/FormField";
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
            className={FORM_CARD_CLASSES}
          >
            <Honeypot />
            <h2 className="text-2xl font-bold text-primary mb-6">Application form</h2>

            <div className="mb-5 grid grid-cols-1 gap-5 md:grid-cols-2">
              <FormField label="First name" htmlFor="firstName">
                <FormInput
                  name="firstName"
                  type="text"
                  autoComplete="given-name"
                  required
                  aria-required="true"
                />
              </FormField>
              <FormField label="Last name" htmlFor="lastName">
                <FormInput
                  name="lastName"
                  type="text"
                  autoComplete="family-name"
                  required
                  aria-required="true"
                />
              </FormField>
              <FormField label="Email address" htmlFor="email">
                <FormInput
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  aria-required="true"
                />
              </FormField>
              <FormField label="Phone number" htmlFor="phone">
                <FormInput
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  required
                  aria-required="true"
                />
              </FormField>
            </div>

            <FormField label="Current education level" htmlFor="educationLevel" className="mb-5">
              <FormSelect name="educationLevel" required aria-required="true">
                <option value="">Select your level...</option>
                <option value="High School">High School</option>
                <option value="Undergraduate">Undergraduate (University)</option>
                <option value="Postgraduate">Postgraduate</option>
                <option value="Vocational">Vocational Training</option>
                <option value="Other">Other</option>
              </FormSelect>
            </FormField>

            <FormField
              label="Why do you want to join YAD Cambodia?"
              htmlFor="essay"
              description="Please tell us about your goals, background, and how you hope to contribute to our community. (Min. 100 words)"
              className="mb-8"
            >
              <FormTextarea name="essay" required aria-required="true" rows={6} minLength={100} />
            </FormField>

            <Button
              type="submit"
              size="lg"
              className="w-full"
              disabled={isSubmitting}
              aria-busy={isSubmitting}
              aria-disabled={isSubmitting}
            >
              {isSubmitting ? "Submitting..." : "Submit application"}
            </Button>
          </form>
        </div>
      </section>
      <section aria-labelledby="application-community" className="mx-auto max-w-3xl pb-12">
        <h2 id="application-community" className="mb-10 text-3xl font-medium text-primary">
          Learning and training at YAD
        </h2>
        <div className="grid items-start gap-10 md:grid-cols-2">
          {[PUBLIC_PHOTOS.dormitoryTraining, PUBLIC_PHOTOS.dormitoryCelebration].map((photo) => (
            <PhotoPrint
              key={photo.src.src}
              {...photo}
              caption={photo.alt}
              ratio="aspect-[4/3]"
              sizes="(min-width: 768px) 45vw, 90vw"
              tilt="none"
            />
          ))}
        </div>
      </section>
    </main>
  );
}
