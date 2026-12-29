import { useEffect, useRef } from "react";

// Read geometry together, then update only the elements inside the viewport.
export function useHomeScroll(itemCount: number) {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const page = root.current;
    if (!page) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const elements = Array.from(page.querySelectorAll<HTMLElement>("[data-scroll]"));
    let frame = 0;
    function update() {
      frame = 0;
      const height = window.innerHeight;
      const positions = elements.map(el => el.getBoundingClientRect());
      elements.forEach((el, i) => {
        const { top, height: size } = positions[i];
        const progress = Math.min(1, Math.max(0, (height - top) / (height + size)));
        const reveal = Math.min(1, Math.max(0, (height - top) / Math.min(280, height * .35)));
        el.style.setProperty("--travel", progress.toFixed(3));
        el.style.setProperty("--enter", reveal.toFixed(3));
      });
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    function stop() {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
      frame = 0;
    }
    function sync() {
      stop();
      if (reduced.matches) return;
      update();
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", schedule);
    }
    sync();
    reduced.addEventListener("change", sync);
    return () => {
      stop();
      reduced.removeEventListener("change", sync);
    };
  }, [itemCount]);
  return root;
}
