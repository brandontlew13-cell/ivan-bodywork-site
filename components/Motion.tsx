"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * When the site moves: on a screen, with motion not reduced and JavaScript
 * on. The motion block in app/globals.css opens with the same test. Change
 * one and change the other.
 */
const MOTION =
  "screen and (prefers-reduced-motion: no-preference) and (scripting: enabled)";

/** How much of the light bar is lit before the page is scrolled. */
const LIT_AT_TOP = 0.14;

const clamp = (value: number) => Math.min(1, Math.max(0, value));

/** Where an element is on the screen right now, and how big. */
const boxOf = (element: Element) => element.getBoundingClientRect();

/**
 * How far a box has crossed the screen: 0 as it comes in at the bottom, 1 as
 * it leaves at the top.
 */
const crossed = (box: DOMRect, screen: number) =>
  (screen - box.top) / (screen + box.height);

/**
 * How far a stuck element has slid down the taller box around it, from 0 to
 * 1. Null when the box is no taller than the element, which is how a layout
 * without a pinned section reads.
 */
function slid(around: DOMRect, stuck: DOMRect): number | null {
  const room = around.height - stuck.height;
  return room > 1 ? clamp((stuck.top - around.top) / room) : null;
}

/**
 * The site's motion. It draws the light bar and, as the page is scrolled,
 * hands three numbers to the motion block in app/globals.css:
 *   --lit    on <html>: how much of the light bar is lit, 0.14 to 1
 *   --p      on the home page's studio section: how far its photo has
 *            opened, 0 to 1
 *   --drift  on each photo frame: where the photo sits in its frame, -1 to 1
 * The CSS does the moving. With motion reduced or JavaScript off the CSS
 * block is skipped, and this sets nothing.
 */
export function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    const media = window.matchMedia(MOTION);
    const root = document.documentElement;

    // Each photo frame, and the point in its crossing where its photo sits
    // centred. That point is set at the first measurement: a photo on screen
    // when the page opens rests where it is, and one further down rests when
    // its frame is halfway up the screen.
    const frames = Array.from(
      document.querySelectorAll<HTMLElement>(".drift-frame"),
      (frame): { frame: HTMLElement; rest: number | null } => ({
        frame,
        rest: null,
      }),
    );

    const reveal = document.querySelector<HTMLElement>(".studio-reveal");
    const pin = reveal?.querySelector<HTMLElement>(".studio-pin");
    const track = reveal?.querySelector<HTMLElement>(".studio-track");
    const photo = reveal?.querySelector<HTMLElement>(".studio-photo");

    let queued = 0;

    // Measure everything first and write afterwards, so the browser lays the
    // page out once per update.
    const update = () => {
      queued = 0;
      if (!media.matches) return;
      const screen = window.innerHeight;

      const length = root.scrollHeight - screen;
      const scrolled = length > 0 ? clamp(window.scrollY / length) : 1;
      const lit = LIT_AT_TOP + (1 - LIT_AT_TOP) * scrolled;

      // Wide screens pin the whole section. Narrower ones pin the photo
      // alone. A screen too short for either pins nothing and shows it open.
      const opened =
        reveal && pin && track && photo
          ? (slid(boxOf(reveal), boxOf(pin)) ??
            slid(boxOf(track), boxOf(photo)) ??
            1)
          : null;

      const drifts = frames.map((entry) => {
        const box = boxOf(entry.frame);
        const at = crossed(box, screen);
        const rest = (entry.rest ??= at > 0 && at < 1 ? at : 0.5);
        const onScreen = box.bottom >= 0 && box.top <= screen;
        return {
          frame: entry.frame,
          drift: onScreen ? (at - rest) / Math.max(rest, 1 - rest) : null,
        };
      });

      root.style.setProperty("--lit", lit.toFixed(4));
      if (reveal && opened !== null) {
        reveal.style.setProperty("--p", opened.toFixed(4));
      }
      for (const { frame, drift } of drifts) {
        if (drift !== null) {
          frame.style.setProperty("--drift", drift.toFixed(3));
        }
      }
    };

    // At most one update per frame, however fast the scroll events arrive.
    const request = () => {
      if (!queued) queued = window.requestAnimationFrame(update);
    };

    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    media.addEventListener("change", request);
    // The first measurement waits for the next frame, so it is not added to
    // the work of starting the page.
    request();

    return () => {
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      media.removeEventListener("change", request);
      window.cancelAnimationFrame(queued);
    };
    // Runs again on each page, because the photos on screen are new ones.
  }, [pathname]);

  return (
    <div aria-hidden="true" className="light-bar">
      <span />
    </div>
  );
}
