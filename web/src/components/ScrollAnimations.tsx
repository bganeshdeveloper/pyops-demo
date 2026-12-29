"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Explicit targets keep decorative artwork, form inputs and nested card content
// out of the observer. The same controller covers all App Router pages.
const cards = [
  ".card", ".ps-card", ".wd-service-card", ".fd-service-card",
  ".pyops-stack-card", ".website-pricing-card", ".pw-benefit",
  ".px-industry-grid > li", ".pyops-roadmap-list > li", ".pyops-process-list > li",
  ".fd-process-grid > *", ".wdp-card", ".fd-tech-grid > li",
  ".fd-tech-grid > a", ".bd-use-grid > *", ".bd-industry-grid > *",
  ".fd-benefits > li", ".wd-benefits > li", ".wsh-benefits > li",
  ".wts-row", ".suc-grid > li", ".wis-tab", ".wis-panel",
  ".wct-card", ".bd-consult", ".pricing-included-panel", ".company-principles > article",
  ".company-policy-grid > article", ".company-metrics > *",
  ".company-support", ".ref-final-benefits > li", ".wlc-form-card", ".pc-result-card",
  "[data-engagement-category] ul > li",
  ".px-faq-list details", ".wfq-items details", ".bd-faq-list details",
  "[data-motion-card]",
].join(", ");

const headings = [
  ".pyops-hero-copy", ".ph-illustration", ".fd-hero-copy", ".fd-hero-art",
  ".wd-hero-copy", ".wd-art", ".wsh-copy", ".wsh-art",
  ".techpage-hero-copy", ".techpage-hero-art",
  ".fd-overview-copy", ".fd-overview-art", ".company-art",
  ".ps-heading", ".pt-heading", ".fd-heading", ".wd-services-heading",
  ".website-pricing-heading", ".pyops-roadmap-intro", ".pw-intro", ".pyops-new-heading",
  ".px-faq-intro", ".wfq-header", ".bd-faq-copy", ".px-consult-copy",
  ".wce-heading", ".wlc-copy", ".wis-heading", ".wdp-heading", ".wts-heading",
  ".suc-heading", ".ref-final-inner", ".techpage-cta", ".techpage-cta-copy", ".techpage-cta-art",
  ".pyops-process-label", ".pyops-process-result",
  "[data-section]", "[data-motion-section]",
  "section.glow > .wrap", "section > .glow", "main h1",
].join(", ");

const selector = `${cards}, ${headings}`;
const splitBlocks = [
  ".pyops-hero-copy", ".ph-illustration", ".fd-hero-copy", ".fd-hero-art",
  ".wd-hero-copy", ".wd-art", ".wsh-copy", ".wsh-art",
  ".techpage-hero-copy", ".techpage-hero-art",
  ".fd-overview-copy", ".fd-overview-art", ".company-art",
  ".pw-intro", ".px-faq-intro", ".px-consult-copy", ".wlc-copy",
].join(", ");
const zoomBlocks = ".ref-final-inner, .techpage-cta, section > .glow";
const faqRows = ".px-faq-list details, .wfq-items details, .bd-faq-list details";

export default function ScrollAnimations() {
  const pathname = usePathname();

  useEffect(() => {
    const main = document.getElementById("main");
    if (!main || !("IntersectionObserver" in window)) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let enterObserver: IntersectionObserver | undefined;
    let exitObserver: IntersectionObserver | undefined;
    let mutations: MutationObserver | undefined;
    let frame = 0;
    let registered = new Set<HTMLElement>();

    const reveal = (element: HTMLElement) => {
      if (element.dataset.pyopsMotion === "playing" || element.dataset.pyopsMotion === "shown") return;
      element.dataset.pyopsMotion = element.contains(document.activeElement) ? "shown" : "playing";
    };

    function register() {
      if (!enterObserver || !exitObserver || !main) return;
      const positions = new Map<Element, number>();
      // Remove detached cards from the observers (e.g. filtered service results).
      for (const element of registered) {
        if (!main.contains(element)) {
          enterObserver.unobserve(element);
          exitObserver.unobserve(element);
          registered.delete(element);
        }
      }

      for (const element of main.querySelectorAll<HTMLElement>(selector)) {
        if (element.parentElement?.closest(selector)) continue;
        const isCard = element.matches(cards);
        const parent = element.parentElement;
        if (isCard && parent) {
          const index = positions.get(parent) ?? 0;
          const columns = getComputedStyle(parent).gridTemplateColumns;
          const count = columns && columns !== "none" ? columns.split(" ").length : 3;
          const isFaq = element.matches(faqRows);
          const isStep = element.matches(".wdp-card, .pyops-roadmap-list > li, .fd-process-grid > *");
          // A short cascade within each actual row; FAQ rows only fade so
          // their click targets remain stable while the answer opens.
          const offset = isFaq ? (index % 5) * 80 : Math.min(index % Math.min(Math.max(count, 1), 5), 4) * (isStep ? 140 : 130);
          element.style.setProperty("--pyops-reveal-delay", `${offset}ms`);
          positions.set(parent, index + 1);
          element.dataset.pyopsCard = "";
        }
        if (registered.has(element)) continue;
        registered.add(element);
        if (element.matches(faqRows)) {
          element.dataset.pyopsDirection = "fade";
        } else if (element.matches(zoomBlocks)) {
          element.dataset.pyopsDirection = "zoom";
        } else if (element.matches(splitBlocks)) {
          const rect = element.getBoundingClientRect();
          element.dataset.pyopsDirection = rect.left + rect.width / 2 < window.innerWidth / 2 ? "left" : "right";
        } else {
          element.dataset.pyopsDirection = "up";
        }
        // The CSS waiting state keeps normal layout geometry (no transforms).
        // Content remains visible by default without this JS controller.
        element.dataset.pyopsMotion = "waiting";
        enterObserver.observe(element);
        exitObserver.observe(element);
      }
    }

    const animationFinished = (event: AnimationEvent) => {
      if (event.animationName !== "pyopsScrollRise") return;
      const element = event.target;
      if (element instanceof HTMLElement && element.dataset.pyopsMotion === "playing") {
        element.dataset.pyopsMotion = "shown";
      }
    };

    const revealFocused = (event: FocusEvent) => {
      if (event.target instanceof HTMLElement) {
        const element = event.target.closest<HTMLElement>("[data-pyops-motion]");
        if (element) element.dataset.pyopsMotion = "shown";
      }
    };

    function stop() {
      enterObserver?.disconnect();
      exitObserver?.disconnect();
      enterObserver = exitObserver = undefined;
      mutations?.disconnect();
      cancelAnimationFrame(frame);
      for (const element of registered) {
        element.removeAttribute("data-pyops-motion");
        element.removeAttribute("data-pyops-card");
        element.removeAttribute("data-pyops-direction");
        element.style.removeProperty("--pyops-reveal-delay");
      }
      registered.clear();
    }

    function start() {
      stop();
      if (preference.matches || !main) return;
      // Start when the card actually enters the viewport, not before the user
      // gets to it. Rearm only well outside the viewport to prevent flicker
      // or replay from a hover transform, a shadow, or a small scroll.
      enterObserver = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) reveal(entry.target as HTMLElement);
        }
      }, { threshold: 0, rootMargin: "0px 0px -5% 0px" });
      exitObserver = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) continue;
          const element = entry.target as HTMLElement;
          if (!element.contains(document.activeElement)) element.dataset.pyopsMotion = "waiting";
        }
      }, { threshold: 0, rootMargin: "120px 0px 120px 0px" });
      register();
      mutations = new MutationObserver(() => {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(register);
      });
      mutations.observe(main, { childList: true, subtree: true });
    }

    const openFaq = (event: Event) => {
      if (!preference.matches && event.target instanceof HTMLDetailsElement && event.target.open && event.target.matches(faqRows)) {
        event.target.dataset.pyopsMotion = "shown";
      }
    };
    main.addEventListener("toggle", openFaq, true);
    main.addEventListener("animationend", animationFinished);
    main.addEventListener("focusin", revealFocused);
    start();
    preference.addEventListener("change", start);
    return () => {
      main.removeEventListener("toggle", openFaq, true);
      main.removeEventListener("animationend", animationFinished);
      main.removeEventListener("focusin", revealFocused);
      preference.removeEventListener("change", start);
      stop();
    };
  }, [pathname]);

  return null;
}
