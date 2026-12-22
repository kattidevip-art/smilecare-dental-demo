"use client";

import { useRef, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

/*
 * All website motion lives here. Elements opt in with data attributes:
 *   data-hero="title | item | curve"  plays once when the page opens
 *   data-reveal                       fades up when scrolled into view
 *   data-button                       reacts to hovering and pressing
 */
export default function Animations({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Visitors who ask their device for less motion get the still website.
      mm.add(
        "(prefers-reduced-motion: no-preference)",
        (_context, contextSafe) => {
          const isPhone = window.innerWidth < 768;

          // 1. Hero entrance
          const split = SplitText.create("[data-hero='title']", {
            type: "words",
            mask: "words",
          });

          gsap
            .timeline({ defaults: { ease: "power3.out" } })
            .set("[data-hero='title']", { autoAlpha: 1 })
            .from(split.words, {
              yPercent: 110,
              duration: 0.8,
              stagger: 0.06,
              onComplete: () => split.revert(),
            })
            .fromTo(
              "[data-hero='item']",
              { autoAlpha: 0, y: 18 },
              { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.1 },
              0.35,
            )
            // The teal smile slides out from behind the photo.
            .fromTo(
              "[data-hero='curve']",
              { autoAlpha: 1, y: -40 },
              { y: 0, duration: 1.1 },
              0.45,
            );

          // 2. Scroll reveals. Anything already on screen is left alone.
          const reveals = gsap.utils
            .toArray<HTMLElement>("[data-reveal]")
            .filter((el) => el.getBoundingClientRect().top > window.innerHeight);

          if (reveals.length) {
            gsap.set(reveals, { opacity: 0, y: isPhone ? 22 : 36 });
            ScrollTrigger.batch(reveals, {
              start: "top 90%",
              once: true,
              onEnter: (batch) => {
                // After a menu jump, show the skipped items at once so the
                // section on screen never waits for them.
                const [visible, skipped] = [
                  batch.filter((el) => el.getBoundingClientRect().bottom > 0),
                  batch.filter((el) => el.getBoundingClientRect().bottom <= 0),
                ];
                if (skipped.length) {
                  gsap.set(skipped, { clearProps: "opacity,transform" });
                }
                if (visible.length) {
                  gsap.to(visible, {
                    opacity: 1,
                    y: 0,
                    duration: isPhone ? 0.55 : 0.75,
                    ease: "power2.out",
                    stagger: 0.09,
                    overwrite: true,
                    clearProps: "opacity,transform",
                  });
                }
              },
            });
          }

          // 3. Buttons: a small lift for a mouse, a gentle press for everyone.
          const removers = gsap.utils
            .toArray<HTMLElement>("[data-button]")
            .map((button) => {
              const scaleTo = (scale: number, duration: number) =>
                gsap.to(button, {
                  scale,
                  duration,
                  ease: "power2.out",
                  overwrite: "auto",
                });
              const safe = contextSafe as unknown as <T>(fn: T) => T;
              const enter = safe((event: PointerEvent) => {
                if (event.pointerType === "mouse") scaleTo(1.04, 0.25);
              });
              const press = safe(() => scaleTo(0.96, 0.12));
              const release = safe((event: PointerEvent) =>
                scaleTo(event.pointerType === "mouse" ? 1.04 : 1, 0.25),
              );
              const reset = safe(() => scaleTo(1, 0.25));

              button.addEventListener("pointerenter", enter);
              button.addEventListener("pointerdown", press);
              button.addEventListener("pointerup", release);
              button.addEventListener("pointerleave", reset);
              button.addEventListener("pointercancel", reset);

              return () => {
                button.removeEventListener("pointerenter", enter);
                button.removeEventListener("pointerdown", press);
                button.removeEventListener("pointerup", release);
                button.removeEventListener("pointerleave", reset);
                button.removeEventListener("pointercancel", reset);
              };
            });

          return () => removers.forEach((remove) => remove());
        },
        root,
      );
    },
    { scope: root },
  );

  return <div ref={root}>{children}</div>;
}
