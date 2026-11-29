/**
 * GSAP is loaded only by the few scroll-scrubbed sections that need it (the About page's pinned
 * Core Purpose panels and the Our Story timeline), and only on screens where they run. Everything
 * else animates with CSS (see reveal.ts), so GSAP is not part of any page's initial JavaScript.
 */
export async function loadScrollTrigger() {
  const [{ gsap }, { ScrollTrigger }] = await Promise.all([
    import("gsap"),
    import("gsap/ScrollTrigger"),
  ]);
  gsap.registerPlugin(ScrollTrigger);
  return { gsap, ScrollTrigger };
}
