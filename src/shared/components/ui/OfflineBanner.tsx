"use client";

import { useNetworkStatus } from "@/shared/hooks/useNetworkStatus";

export function OfflineBanner() {
  const { isOnline } = useNetworkStatus();

  if (isOnline) return null;

  return (
    <div
      data-public-panel
      className={`
        fixed inset-x-3 top-[max(.75rem,env(safe-area-inset-top))] z-[101] mx-auto max-w-md pointer-events-none
        bg-surface/80 backdrop-blur-xl border border-outline-variant/30
        shadow-ambient rounded-md px-6 py-3
        flex items-center gap-3
        transition-[opacity,transform] duration-300 ease-in-out

      `}
      role="alert"
    >
      <span
        className="w-2 h-2 shrink-0 rounded-full bg-error motion-safe:animate-pulse"
        aria-hidden="true"
      />
      <p className="font-label-md text-sm text-on-surface">
        You&apos;re offline. Reconnect before submitting a form or payment.
      </p>
    </div>
  );
}
