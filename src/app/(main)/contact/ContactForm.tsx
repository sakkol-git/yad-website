"use client";

import { useTransition } from "react";
import { Honeypot } from "@/shared/components/ui/Honeypot";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { FormField } from "@/shared/components/ui/FormField";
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
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
      <Honeypot {...register("website")} />
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <FormField label="First name" htmlFor="firstName" error={errors.firstName?.message}>
          <FormInput
            {...register("firstName")}
            autoComplete="given-name"
            required
            aria-required="true"
          />
        </FormField>
        <FormField label="Last name" htmlFor="lastName" error={errors.lastName?.message}>
          <FormInput
            {...register("lastName")}
            autoComplete="family-name"
            required
            aria-required="true"
          />
        </FormField>
      </div>

      <FormField label="Email address" htmlFor="email" error={errors.email?.message}>
        <FormInput
          type="email"
          {...register("email")}
          autoComplete="email"
          required
          aria-required="true"
        />
      </FormField>

      <FormField label="Subject" htmlFor="subject" error={errors.interest?.message}>
        <FormSelect {...register("interest")} required aria-required="true">
          <option value="">Select a topic</option>
          <option value="partnership">Partnership Inquiry</option>
          <option value="volunteer">Volunteering</option>
          <option value="donation">Donations</option>
          <option value="media">Media & Press</option>
          <option value="other">Other</option>
        </FormSelect>
      </FormField>

      <FormField label="Message" htmlFor="message" error={errors.message?.message}>
        <FormTextarea {...register("message")} rows={5} required aria-required="true" />
      </FormField>

      <Button type="submit" size="lg" className="mt-2 w-full" disabled={isPending}>
        {isPending ? "Sending..." : "Send message"}
      </Button>
    </form>
  );
}
