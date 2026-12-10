"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Brand } from "@/components/logo";

const links = [
  { label: "About", href: "/#about" },
  { label: "Problems", href: "/#problems" },
  { label: "Services", href: "/#services" },
  { label: "Workshop", href: "/#workshop" },
  { label: "Team", href: "/#team" },
  { label: "Startups", href: "/#startups" },
  { label: "Record", href: "/#record" },
  { label: "Contact", href: "/#contact" },
];

const mobileLinks = [{ label: "Home", href: "/" }, ...links];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const menu = menuRef.current;
    const previous = document.activeElement as HTMLElement | null;
    const focusable = () =>
      Array.from(
        menu?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ) ?? [],
      );

    menu?.querySelector<HTMLElement>(".menu-close")?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }
      if (event.key !== "Tab") return;
      const items = focusable();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      (previous ?? toggleRef.current)?.focus();
    };
  }, [open]);

  return (
    <>
      <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
        <div className="shell header__inner">
          <Link href="/" className="brand-link" aria-label="IEDC@SAINTGITS home">
            <Brand />
          </Link>

          <nav className="header__nav" aria-label="Primary">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="header__link">
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="header__actions">
            <Link href="/login" className="header__signin">
              Portal
            </Link>
            <Link href="/idea-portal" className="btn btn--maroon btn--small">
              Start an idea
              <ArrowUpRight aria-hidden="true" size={16} strokeWidth={2} />
            </Link>
            <button
              ref={toggleRef}
              type="button"
              className="menu-toggle"
              aria-expanded={open}
              aria-controls="site-menu"
              aria-label="Open menu"
              onClick={() => setOpen(true)}
            >
              <Menu aria-hidden="true" size={22} />
            </button>
          </div>
        </div>
      </header>

      <div
        ref={menuRef}
        id="site-menu"
        className={`menu${open ? " is-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        aria-hidden={!open}
        inert={!open}
      >
        <div className="shell menu__top">
          <Brand />
          <button
            type="button"
            className="menu-close"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
          >
            <X aria-hidden="true" size={26} />
          </button>
        </div>
        <nav className="shell menu__nav" aria-label="Menu">
          {mobileLinks.map((link, index) => (
            <Link
              key={link.href}
              href={link.href}
              className="menu__link"
              onClick={() => setOpen(false)}
              tabIndex={open ? 0 : -1}
            >
              <span className="menu__index">{String(index + 1).padStart(2, "0")}</span>
              <span>{link.label}</span>
              <ArrowUpRight aria-hidden="true" size={22} />
            </Link>
          ))}
        </nav>
        <div className="shell menu__foot">
          <Link href="/idea-portal" className="btn btn--maroon" onClick={() => setOpen(false)}>
            Start an idea
            <ArrowUpRight aria-hidden="true" size={16} />
          </Link>
          <p>
            iedc@saintgits.org
            <br />
            +91 481 2430349
          </p>
        </div>
      </div>
    </>
  );
}
