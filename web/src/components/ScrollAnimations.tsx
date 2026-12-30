"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

// Shared motion, driven by actual viewport visibility. Do not select whole
// section wrappers containing multiple grids: that would make their cards
// appear together instead of producing a stagger.
const cards = [
  ".card:not(form)", ".ps-card", ".wd-service-card", ".fd-service-card", ".service-tile",
  ".pyops-stack-card", ".website-pricing-card", ".pw-benefit", ".ps-consult",
  ".px-industry-grid > li", ".pyops-roadmap-list > li", ".pyops-process-list > li",
  ".fd-process-grid > *", ".wdp-step", ".fd-tech-grid > li", ".fd-tech-grid > a",
  ".bd-use-grid > *", ".bd-industry-grid > *", ".fd-benefits > li", ".wd-benefits > li",
  ".wsh-benefits > li", ".wts-group", ".wts-tools > li", ".suc-grid > li",
  ".wis-tab", ".wis-panel", ".wct-card", ".bd-consult", ".company-principles > article",
  ".company-policy-grid > article", ".company-metrics > *", ".company-support",
  ".ref-final-benefits > li", ".pc-result-card", ".techpage-tool-grid > li",
  ".pyops-stack-card > ul > li", "[data-engagement-category] ul > li", "[data-motion-card]",
].join(", ");
const split = [
  ".pyops-hero-copy", ".ph-illustration", ".fd-hero-grid > *", ".fd-overview-grid > *",
  ".wd-hero-copy", ".wd-art", ".wsh-copy", ".wsh-art", ".techpage-hero-copy", ".techpage-hero-art",
  ".pw-intro", ".px-faq-intro", ".bd-faq-copy", ".px-consult-copy", ".wlc-copy",
  ".enterprise-hero .engineering-visual", ".rp-hero-copy", ".rp-hero-art",
].join(", ");
const zoom = ".ref-final-inner, .techpage-cta, section > .glow";
const headings = [
  ".ps-heading", ".pt-heading", ".fd-heading", ".wd-services-heading", ".website-pricing-heading",
  ".pyops-roadmap-intro", ".pyops-new-heading", ".wfq-header", ".wce-heading", ".wis-heading",
  ".wdp-heading", ".wts-heading", ".suc-heading", ".suc-header", ".pyops-process-label",
  ".pyops-process-result", ".pricing-included-panel > h2", "section > header",
  "[data-section]", "[data-motion-section]", "[data-engagement-category] h2",
  ".company-art", ".wlc-form-card", ".rp-collection-top", ".rp-policy-section", "main h1", "main section h2",
].join(", ");
const target = [cards, split, zoom, headings].join(", ");
const sideRows = ".pw-benefit, .pyops-roadmap-list > li, .pyops-process-list > li";
const faq = ".px-faq-list, .wfq-items, .bd-faq-list";

export default function ScrollAnimations() {
  const pathname = usePathname();
  const progress = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const main = document.getElementById("main");
    if (!main || !("IntersectionObserver" in window)) return;
    const html = document.documentElement;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    // Optional explicit preview override for a user's browser/OS which has
    // disabled animations. The default always follows the accessibility setting.
    const requested = new URLSearchParams(window.location.search).get("motion");
    let force = requested === "on";
    try {
      if (requested === "on") sessionStorage.setItem("pyops-motion-preview", "on");
      if (requested === "off") sessionStorage.removeItem("pyops-motion-preview");
      force = sessionStorage.getItem("pyops-motion-preview") === "on";
    } catch { /* Private browser storage can be unavailable. */ }

    let enter: IntersectionObserver | undefined;
    let exit: IntersectionObserver | undefined;
    let mutations: MutationObserver | undefined;
    let frame = 0;
    let progressFrame = 0;
    const registered = new Set<HTMLElement>();

    function progressUpdate() {
      cancelAnimationFrame(progressFrame);
      progressFrame = requestAnimationFrame(() => {
        const range = html.scrollHeight - window.innerHeight;
        const value = range > 0 ? Math.min(1, Math.max(0, window.scrollY / range)) : 0;
        progress.current?.style.setProperty("--pyops-scroll-progress", String(value));
      });
    }

    function reveal(el: HTMLElement) {
      if (el.dataset.pyopsMotion !== "waiting") return;
      el.dataset.pyopsMotion = el.contains(document.activeElement) ? "shown" : "playing";
    }

    function register() {
      if (!enter || !exit || !main) return;
      for (const el of registered) {
        if (!main.contains(el)) {
          enter.unobserve(el);
          exit.unobserve(el);
          registered.delete(el);
        }
      }

      const positions = new Map<Element, number>();
      for (const el of main.querySelectorAll<HTMLElement>(target)) {
        // FAQ answers are deliberately never hidden by an animation.
        if (el.closest(faq) || el.closest("form") && !el.matches(".wlc-form-card")) continue;
        const isCard = el.matches(cards);
        // Section/heading targets must not swallow a grid of independently
        // animated cards. Nested content is revealed with the outer card.
        if (el.parentElement?.closest(cards)) continue;
        if (!isCard && el.parentElement?.closest(target)) continue;
        if (!isCard && el.querySelector(cards) && !el.matches(zoom)) continue;
        if (isCard && el.parentElement?.closest(zoom)) continue;

        const parent = el.parentElement;
        const isSideRow = el.matches(sideRows);
        if (isCard && parent) {
          const index = positions.get(parent) ?? 0;
          const grid = getComputedStyle(parent).gridTemplateColumns;
          const columns = grid && grid !== "none" ? grid.split(" ").length : 1;
          // A visible cascade across each row; vertical lists also stagger.
          const slot = columns > 1 ? index % Math.min(columns, 6) : index % 4;
          el.style.setProperty("--pyops-reveal-delay", `${slot * 130}ms`);
          positions.set(parent, index + 1);
          el.dataset.pyopsCard = "";
        }

        if (registered.has(el)) continue;
        registered.add(el);
        if (el.matches(zoom)) {
          el.dataset.pyopsDirection = "zoom";
        } else if (isSideRow) {
          el.dataset.pyopsDirection = "left";
        } else if (el.matches(split)) {
          const rect = el.getBoundingClientRect();
          el.dataset.pyopsDirection = rect.left + rect.width / 2 < window.innerWidth / 2 ? "left" : "right";
        } else {
          el.dataset.pyopsDirection = "up";
        }
        el.dataset.pyopsMotion = "waiting";
        enter.observe(el);
        exit.observe(el);
      }
      progressUpdate();
    }

    function stop() {
      enter?.disconnect();
      exit?.disconnect();
      enter = exit = undefined;
      mutations?.disconnect();
      cancelAnimationFrame(frame);
      for (const el of registered) {
        delete el.dataset.pyopsMotion;
        delete el.dataset.pyopsDirection;
        delete el.dataset.pyopsCard;
        el.style.removeProperty("--pyops-reveal-delay");
      }
      registered.clear();
    }

    function start() {
      stop();
      html.dataset.pyopsMotionMode = force ? "full" : media.matches ? "reduced" : "full";
      if (html.dataset.pyopsMotionMode === "reduced") return;
      // Reveal when the content is visibly inside the screen, so the user
      // actually watches it enter instead of the animation finishing early.
      enter = new IntersectionObserver(entries => {
        for (const entry of entries) if (entry.isIntersecting) reveal(entry.target as HTMLElement);
      }, { threshold: 0, rootMargin: "0px 0px -12% 0px" });
      exit = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          if (!el.contains(document.activeElement)) el.dataset.pyopsMotion = "waiting";
        }
      }, { threshold: 0, rootMargin: "32px 0px 32px 0px" });
      register();
      mutations = new MutationObserver(() => {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(register);
      });
      mutations.observe(main!, { childList: true, subtree: true });
    }

    const ended = (event: AnimationEvent) => {
      if (event.animationName !== "pyopsScrollRise") return;
      const el = event.target;
      if (el instanceof HTMLElement && el.dataset.pyopsMotion === "playing") el.dataset.pyopsMotion = "shown";
    };
    const focus = (event: FocusEvent) => {
      if (!(event.target instanceof HTMLElement)) return;
      let el = event.target.closest<HTMLElement>("[data-pyops-motion]");
      while (el) {
        el.dataset.pyopsMotion = "shown";
        el = el.parentElement?.closest<HTMLElement>("[data-pyops-motion]") ?? null;
      }
    };

    main.addEventListener("animationend", ended);
    main.addEventListener("focusin", focus);
    window.addEventListener("scroll", progressUpdate, { passive: true });
    window.addEventListener("resize", progressUpdate, { passive: true });
    media.addEventListener("change", start);
    start();
    progressUpdate();
    return () => {
      main.removeEventListener("animationend", ended);
      main.removeEventListener("focusin", focus);
      window.removeEventListener("scroll", progressUpdate);
      window.removeEventListener("resize", progressUpdate);
      media.removeEventListener("change", start);
      cancelAnimationFrame(progressFrame);
      stop();
    };
  }, [pathname]);

  return <div className="pyops-scroll-progress" ref={progress} aria-hidden="true"/>;
}
