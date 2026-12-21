"use client";

import { useEffect } from "react";

/**
 * Closes the header menu when a visitor is done with it: a tap, a click or a
 * scroll anywhere outside it, the Escape key, the Tab key moving on past its
 * last link, or one of its own links being followed. The menu is a <details>
 * and opens without this. With JavaScript off it closes the way it opened, on
 * the Menu button.
 */
export function MenuClose() {
  useEffect(() => {
    const menu = document.querySelector<HTMLDetailsElement>("details.menu");
    if (!menu) return;

    const outside = (event: Event) => {
      if (
        menu.open &&
        event.target instanceof Node &&
        !menu.contains(event.target)
      ) {
        menu.open = false;
      }
    };
    // The link to Cal.com on the Book page leaves the site, and the Back
    // button can bring this page back just as it was left.
    const followed = (event: MouseEvent) => {
      if (
        menu.open &&
        event.target instanceof Element &&
        menu.contains(event.target) &&
        event.target.closest("a")
      ) {
        menu.open = false;
      }
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || !menu.open) return;
      menu.open = false;
      // The Menu button is in the sticky header, so it is already on screen.
      // Without preventScroll the browser scrolls the page to "show" it.
      menu.querySelector("summary")?.focus({ preventScroll: true });
    };

    document.addEventListener("pointerdown", outside);
    document.addEventListener("wheel", outside, { passive: true });
    document.addEventListener("focusin", outside);
    document.addEventListener("click", followed);
    document.addEventListener("keydown", escape);

    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("wheel", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("click", followed);
      document.removeEventListener("keydown", escape);
    };
  }, []);

  return null;
}
