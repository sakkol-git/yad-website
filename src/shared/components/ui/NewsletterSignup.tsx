"use client";

import { Kicker, Mark } from "@/shared/components/editorial";
import { useRef, useState } from "react";
import { Button } from "./Button";
import { FormInput } from "./FormInput";

export function NewsletterSignup() {
  const submitting = useRef(false);
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || submitting.current) return;
    submitting.current = true;

    setStatus("loading");
    setMessage("");

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to subscribe.");
      }

      setStatus("success");
      setMessage(data.message || "Check your email to confirm your subscription.");
      setEmail("");
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      setStatus("error");
      setMessage(err.message || "Something went wrong. Please try again.");
    } finally {
      submitting.current = false;
    }
  };

  return (
    // A taped butter-coloured note. Straight, because it holds a form field.
    <div className="relative rounded-md bg-secondary-container text-on-secondary-container shadow-[0_18px_40px_-20px_rgb(17_20_19/0.45)]">
      <span
        aria-hidden="true"
        className="krama absolute -top-3 left-10 z-10 h-6 w-24 -rotate-2 opacity-90"
      />

      <div className="p-10 lg:p-14 relative z-10 text-center lg:text-left">
        <div className="flex flex-col lg:flex-row items-center gap-10">
          <div className="flex-1 w-full flex flex-col items-center lg:items-start">
            <Kicker className="mb-4">Newsletter</Kicker>
            <h2 className="mb-4 text-3xl leading-[1.1] tracking-tighter text-primary md:text-4xl">
              Join Our{" "}
              <Mark accent className="font-medium">
                Movement
              </Mark>
            </h2>
            <p className="max-w-md text-base leading-relaxed text-on-secondary-container/90">
              Subscribe to our newsletter for updates on our impact, inspiring stories, and ways to
              get involved.
            </p>
          </div>

          <div className="w-full lg:w-auto flex-1 max-w-md">
            {status === "success" ? (
              <div className="bg-success/10 border border-success/20 text-success p-6 rounded-md flex flex-col items-center justify-center text-center gap-3">
                <span className="material-symbols-outlined text-3xl">check_circle</span>
                <p role="status" className="font-medium text-sm">
                  {message}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email Address
                  </label>
                  <FormInput
                    id="newsletter-email"
                    type="email"
                    placeholder="your.email@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    aria-required="true"
                    aria-describedby="newsletter-email-error"
                    disabled={status === "loading"}
                    className="w-full bg-surface-container-lowest border-outline-variant/30 focus:border-primary"
                  />
                </div>
                <Button
                  type="submit"
                  disabled={status === "loading" || !email}
                  aria-busy={status === "loading"}
                  aria-disabled={status === "loading" || !email}
                  className="shrink-0 relative min-w-[160px] h-[48px] bg-primary text-white hover:bg-primary/90 rounded-md text-xs tracking-[0.2em] uppercase font-semibold transition-colors"
                >
                  <span
                    className={`absolute inset-0 flex items-center justify-center transition-opacity duration-150 ${status === "loading" ? "opacity-0" : "opacity-100"}`}
                  >
                    Subscribe
                  </span>
                  <span
                    className={`absolute inset-0 flex items-center justify-center gap-2 transition-opacity duration-150 ${status === "loading" ? "opacity-100" : "opacity-0"}`}
                    aria-hidden="true"
                  >
                    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                    </svg>
                    Subscribing...
                  </span>
                </Button>
              </form>
            )}
            <p
              id="newsletter-email-error"
              role="alert"
              aria-live="polite"
              className={`text-xs mt-3 flex items-center justify-center lg:justify-start gap-1 transition-opacity duration-200 ${
                status === "error" ? "text-error opacity-100" : "opacity-0 pointer-events-none"
              }`}
            >
              {status === "error" && (
                <span className="material-symbols-outlined text-base">error</span>
              )}
              {status === "error" ? message : ""}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
