/**
 * Runs `task` once the page has finished loading and the browser is idle, so optional work
 * (error reporting, the signed-in state) never competes with what the visitor sees first.
 * Returns a function that cancels it if it has not started yet.
 */
export function afterLoadWhenIdle(task: () => void, timeout = 4000): () => void {
  let cancelled = false;
  let idleId: number | undefined;
  let timerId: ReturnType<typeof setTimeout> | undefined;

  const run = () => {
    if (!cancelled) task();
  };
  const schedule = () => {
    if (cancelled) return;
    if ("requestIdleCallback" in window) idleId = window.requestIdleCallback(run, { timeout });
    else timerId = setTimeout(run, 1500);
  };

  if (document.readyState === "complete") schedule();
  else window.addEventListener("load", schedule, { once: true });

  return () => {
    cancelled = true;
    window.removeEventListener("load", schedule);
    if (idleId !== undefined) window.cancelIdleCallback(idleId);
    if (timerId !== undefined) clearTimeout(timerId);
  };
}
