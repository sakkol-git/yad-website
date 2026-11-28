import * as Sentry from "@sentry/nextjs";

// Error and performance reports only. No session replay and no optional cookies, so the site has
// nothing to ask visitors' permission for. Adding visitor tracking means asking again.
Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  tracesSampleRate: process.env.NODE_ENV === "production" ? 0.1 : 1,
  // Donor details must not be attached to reports.
  sendDefaultPii: false,
});

export const onRouterTransitionStart = Sentry.captureRouterTransitionStart;
