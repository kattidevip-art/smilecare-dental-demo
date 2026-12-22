"use client";

import { useEffect, useRef, useState } from "react";
import { navLinks } from "@/lib/site";
import Logo from "./Logo";

export default function Header() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white">
      <div className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#home" onClick={close} className="rounded-lg">
          <Logo />
        </a>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2.5 text-[0.95rem] font-medium text-heading hover:bg-teal-light hover:text-teal-dark"
            >
              {link.label}
            </a>
          ))}
          <a
            data-button
            href="#contact"
            className="ml-3 rounded-full transition-colors bg-teal-dark px-6 py-3 text-[0.95rem] font-semibold text-white hover:bg-heading"
          >
            Book Now
          </a>
        </nav>

        <button
          ref={toggleRef}
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="grid size-12 shrink-0 place-items-center rounded-xl bg-teal-light text-teal-dark lg:hidden"
        >
          <svg
            viewBox="0 0 24 24"
            className="size-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d={open ? "M6 6l12 12M18 6 6 18" : "M4 7h16M4 12h16M4 17h16"} />
          </svg>
        </button>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Mobile"
        hidden={!open}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-b border-line bg-white px-5 pb-6 pt-2 shadow-lg shadow-heading/10 sm:px-8 lg:hidden"
      >
        <ul>
          {navLinks.map((link) => (
            <li key={link.href} className="border-b border-line">
              <a
                href={link.href}
                onClick={close}
                className="block py-4 text-lg font-medium text-heading"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          data-button
          href="#contact"
          onClick={close}
          className="mt-5 block rounded-full bg-teal-dark px-6 py-4 text-center font-semibold text-white"
        >
          Book Now
        </a>
      </nav>
    </header>
  );
}
