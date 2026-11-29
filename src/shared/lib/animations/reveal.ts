/**
 * Scroll reveals without an animation library.
 *
 * Content is rendered visible. On the client, an element that starts below the screen is hidden
 * (it is out of sight, so nothing flickers) and shown with a CSS transition when it scrolls in.
 * Anything already on screen when the page loads is left alone, so the first paint is never undone.
 * The hidden state is defined only under `prefers-reduced-motion: no-preference` in globals.css.
 *
 * One shared IntersectionObserver serves every element on the page: no scroll listeners and no
 * layout reads in JavaScript.
 */

export type RevealState = "hidden" | "shown" | "done";

type Handler = (entry: IntersectionObserverEntry) => void;

/**
 * Reveal when the element's top passes 85% of the screen height. The area also reaches far above
 * the screen, so an element counts as "in view" once it has been scrolled past: a fast scroll or
 * an anchor jump that carries it from below the screen to above it in one frame still reveals it.
 */
const ROOT_MARGIN = "100000px 0px -15% 0px";

let observer: IntersectionObserver | null = null;
const handlers = new WeakMap<Element, Handler>();

function getObserver() {
  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) handlers.get(entry.target)?.(entry);
      },
      { rootMargin: ROOT_MARGIN },
    );
  }
  return observer;
}

/**
 * Watches `el`. `onHide` runs once if the element starts below the screen; `onShow` runs once when
 * it comes into view after that. Returns a cleanup function.
 */
export function observeReveal(el: Element, onHide: () => void, onShow: () => void): () => void {
  if (typeof IntersectionObserver === "undefined") return () => {};
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};

  const io = getObserver();
  let first = true;
  let hidden = false;

  const stop = () => {
    io.unobserve(el);
    handlers.delete(el);
  };

  handlers.set(el, (entry) => {
    if (first) {
      first = false;
      // Already on screen, or above it (e.g. a restored scroll position): leave it visible.
      const startsBelow = entry.boundingClientRect.top >= window.innerHeight;
      if (entry.isIntersecting || !startsBelow) {
        stop();
        return;
      }
      hidden = true;
      onHide();
      return;
    }
    if (hidden && entry.isIntersecting) {
      stop();
      onShow();
    }
  });
  io.observe(el);
  return stop;
}

/** Sets `data-reveal` to "done" once the reveal transition ends, so the element's own transitions apply again. */
export function settleAfter(el: HTMLElement, attribute: string, ms: number) {
  const id = window.setTimeout(() => el.setAttribute(attribute, "done"), ms);
  return () => window.clearTimeout(id);
}
