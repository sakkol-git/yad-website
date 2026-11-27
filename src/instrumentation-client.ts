import * as Sentry from "@sentry/nextjs";
import {
  CONSENT_EVENT,
  readConsent,
  type ConsentPreference,
} from "@/shared/lib/consent-preference";

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  tracesSampleRate: process.env.NODE_ENV === "production" ? 0.1 : 1,
  // Donor details must not be attached to reports.
  sendDefaultPii: false,
  replaysSessionSampleRate: 0.1,
  replaysOnErrorSampleRate: 1.0,
});

// Session replay records what a visitor does, so it waits for consent.
let replayStarted = false;
function applyConsent(consent: ConsentPreference | null) {
  if (consent === "accepted" && !replayStarted) {
    replayStarted = true;
    Sentry.addIntegration(Sentry.replayIntegration({ maskAllText: true, blockAllMedia: true }));
  } else if (consent === "declined" && replayStarted) {
    void Sentry.getReplay()?.stop();
  }
}

applyConsent(readConsent());
window.addEventListener(CONSENT_EVENT, (event) => {
  applyConsent((event as CustomEvent<ConsentPreference>).detail);
});

export const onRouterTransitionStart = Sentry.captureRouterTransitionStart;
