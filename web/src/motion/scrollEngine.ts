import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export interface SceneMotionSpec {
  id: string;
  trigger: string;
  start?: string;
  end?: string;
  scrub?: number | boolean;
  setup: (tl: gsap.core.Timeline, root: HTMLElement) => void;
}

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Prepares SVG path elements with stroke-dasharray / stroke-dashoffset
 * so ScrollTrigger timelines can draw them progressively and reverse cleanly.
 */
export function prepareDrawPaths(container: ParentNode, selector = '.sketch-draw'): SVGGeometryElement[] {
  const nodes = Array.from(container.querySelectorAll<SVGGeometryElement>(selector));
  for (const el of nodes) {
    if (typeof el.getTotalLength === 'function') {
      const length = Math.ceil(el.getTotalLength());
      el.style.strokeDasharray = `${length}`;
      const isHero = Boolean(el.closest('.scene-opening'));
      el.style.strokeDashoffset = `${isHero ? Math.round(length * 0.25) : Math.round(length * 0.45)}`;
    }
  }
  return nodes;
}

/**
 * Reusable GSAP + ScrollTrigger scene orchestrator.
 * - Scroll down progresses timelines
 * - Scroll up reverses timelines cleanly
 * - Scroll stops pauses scrub timelines automatically
 * - Respects prefers-reduced-motion: reduce (leaves all elements visible in final readable state)
 * - No scroll hijacking or aggressive pinning
 */
export function mountWorkshopScenes(
  root: HTMLElement,
  scenes: SceneMotionSpec[],
  idleAnimations?: (root: HTMLElement) => gsap.core.Tween[]
): () => void {
  if (prefersReducedMotion()) {
    // Ensure every draw path and annotation is immediately visible without motion
    const paths = root.querySelectorAll<SVGGeometryElement>('.sketch-draw');
    paths.forEach((p) => {
      p.style.strokeDasharray = 'none';
      p.style.strokeDashoffset = '0';
    });
    return () => {};
  }

  const ctx = gsap.context(() => {
    for (const scene of scenes) {
      const triggerEl = root.querySelector<HTMLElement>(scene.trigger);
      if (!triggerEl) continue;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: triggerEl,
          start: scene.start ?? 'top 80%',
          end: scene.end ?? 'bottom 35%',
          scrub: scene.scrub ?? 0.65,
          invalidateOnRefresh: true,
        },
      });

      scene.setup(tl, triggerEl);
    }

    if (idleAnimations) {
      idleAnimations(root);
    }
  }, root);

  return () => {
    ctx.revert();
  };
}
