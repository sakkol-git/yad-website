"use client";

import { useTransition } from "react";
import { Honeypot } from "@/shared/components/ui/Honeypot";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { FormInput } from "@/shared/components/ui/FormInput";
import { FormSelect } from "@/shared/components/ui/FormSelect";
import { FormTextarea } from "@/shared/components/ui/FormTextarea";
import { Button } from "@/shared/components/ui/Button";
import { quickFormSchema } from "@/server/validators/contact.schema";
import { submitQuickFormAction } from "@/server/actions/contact.actions";
import type { z } from "zod";

type ContactFormValues = z.infer<typeof quickFormSchema>;

export function ContactForm() {
  const [isPending, startTransition] = useTransition();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(quickFormSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      interest: "" as any,
      message: "",
    },
  });

  const onSubmit = (data: ContactFormValues) => {
    startTransition(async () => {
      try {
        const response = await submitQuickFormAction(data);
        if (!response.success) {
          toast.error(response.error || "Failed to send message.");
          return;
        }

        toast.success("Message sent successfully! We'll be in touch soon.");
        reset();
      } catch {
        toast.error("Failed to send message. Please try again.");
      }
    });
  };

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
      <Honeypot {...register("website")} />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="flex flex-col gap-2">
          <label htmlFor="firstName" className="kicker-label text-on-surface">
            First Name <span className="text-primary">*</span>
          </label>
          <FormInput
            id="firstName"
            {...register("firstName")}
            aria-invalid={!!errors.firstName}
            aria-describedby={errors.firstName ? "firstName-error" : undefined}
            required
            aria-required="true"
            placeholder="John"
            className="font-normal placeholder:text-on-surface-variant border-outline-variant/50 focus:border-primary focus:ring-2 focus:ring-primary h-12"
          />
          {errors.firstName && (
            <span role="alert" id="firstName-error" className="text-error text-xs">
              {errors.firstName.message}
            </span>
          )}
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="lastName" className="kicker-label text-on-surface">
            Last Name <span className="text-primary">*</span>
          </label>
          <FormInput
            id="lastName"
            {...register("lastName")}
            aria-invalid={!!errors.lastName}
            aria-describedby={errors.lastName ? "lastName-error" : undefined}
            required
            aria-required="true"
            placeholder="Doe"
            className="font-normal placeholder:text-on-surface-variant border-outline-variant/50 focus:border-primary focus:ring-2 focus:ring-primary h-12"
          />
          {errors.lastName && (
            <span role="alert" id="lastName-error" className="text-error text-xs">
              {errors.lastName.message}
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="email" className="kicker-label text-on-surface">
          Email Address <span className="text-primary">*</span>
        </label>
        <FormInput
          type="email"
          id="email"
          {...register("email")}
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "email-error" : undefined}
          required
          aria-required="true"
          placeholder="john@example.com"
          className="font-normal placeholder:text-on-surface-variant border-outline-variant/50 focus:border-primary focus:ring-2 focus:ring-primary h-12"
        />
        {errors.email && (
          <span role="alert" id="email-error" className="text-error text-xs">
            {errors.email.message}
          </span>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="subject" className="kicker-label text-on-surface">
          Subject <span className="text-primary">*</span>
        </label>
        <FormSelect
          id="subject"
          {...register("interest")}
          aria-invalid={!!errors.interest}
          aria-describedby={errors.interest ? "interest-error" : undefined}
          required
          aria-required="true"
          className="appearance-auto w-full bg-surface border border-outline-variant/50 px-4 h-12 text-sm font-normal text-on-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-colors duration-150"
        >
          <option value="">Select a topic</option>
          <option value="partnership">Partnership Inquiry</option>
          <option value="volunteer">Volunteering</option>
          <option value="donation">Donations</option>
          <option value="media">Media & Press</option>
          <option value="other">Other</option>
        </FormSelect>
        {errors.interest && (
          <span role="alert" id="interest-error" className="text-error text-xs">
            {errors.interest.message}
          </span>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="message" className="kicker-label text-on-surface">
          Message <span className="text-primary">*</span>
        </label>
        <FormTextarea
          id="message"
          {...register("message")}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
          rows={5}
          required
          aria-required="true"
          placeholder="How can we help you?"
          className="w-full bg-surface border border-outline-variant/50 px-4 py-3 text-sm font-normal text-on-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-colors duration-150 resize-y"
        />
        {errors.message && (
          <span role="alert" id="message-error" className="text-error text-xs">
            {errors.message.message}
          </span>
        )}
      </div>

      <Button
        type="submit"
        disabled={isPending}
        variant="default"
        size="lg"
        className="mt-4 bg-primary text-white hover:bg-primary/90 h-12 uppercase tracking-widest text-xs font-bold transition-colors duration-150 disabled:opacity-50"
      >
        {isPending ? "Sending..." : "Send Message"}
      </Button>
    </form>
  );
}
