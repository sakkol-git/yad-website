import type * as SentryBrowser from "@/lib/sentry-browser";
import { afterLoadWhenIdle } from "@/shared/lib/when-idle";

/*
 * Error and performance reports only. No session replay and no optional cookies, so the site has
 * nothing to ask visitors' permission for. Adding visitor tracking means asking again.
 *
 * The Sentry SDK is about 120 KB of compressed JavaScript, so it is not part of the page's
 * startup code: it is fetched once the page has loaded and the browser is idle. Errors raised
 * before then are kept and reported as soon as it starts.
 */

let sentry: typeof SentryBrowser | null = null;

if (process.env.NEXT_PUBLIC_SENTRY_DSN) {
  const early: unknown[] = [];
  const onError = (event: ErrorEvent) => early.push(event.error ?? event.message);
  const onRejection = (event: PromiseRejectionEvent) => early.push(event.reason);
  window.addEventListener("error", onError);
  window.addEventListener("unhandledrejection", onRejection);

  const dsn = process.env.NEXT_PUBLIC_SENTRY_DSN;
  const start = () =>
    import("@/lib/sentry-browser").then((Sentry) => {
      Sentry.startSentry(dsn);
      sentry = Sentry;
      window.removeEventListener("error", onError);
      window.removeEventListener("unhandledrejection", onRejection);
      for (const error of early.splice(0)) Sentry.captureException(error);
    });

  afterLoadWhenIdle(start);
}

export function onRouterTransitionStart(
  ...args: Parameters<typeof SentryBrowser.captureRouterTransitionStart>
) {
  sentry?.captureRouterTransitionStart(...args);
}
