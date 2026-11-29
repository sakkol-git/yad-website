/**
 * The parts of the Sentry SDK the browser uses. Loaded with `import()` from
 * `src/instrumentation-client.ts`; named imports keep the chunk free of the rest of the SDK.
 */
import { captureException, captureRouterTransitionStart, init } from "@sentry/nextjs";

export { captureException, captureRouterTransitionStart };

export function startSentry(dsn: string) {
  init({
    dsn,
    tracesSampleRate: process.env.NODE_ENV === "production" ? 0.1 : 1,
    // Donor details must not be attached to reports.
    sendDefaultPii: false,
  });
}
