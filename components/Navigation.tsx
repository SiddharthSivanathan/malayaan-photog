"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const links = [
  { href: "/#portfolio", label: "Portfolio" },
  { href: "/#services", label: "Services" },
  { href: "/#process", label: "Process" },
  { href: "/packages", label: "Packages" },
  { href: "/#about", label: "About" },
  { href: "/track", label: "Track My Project" },
  { href: "/#contact", label: "Contact" },
];

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled
            ? "py-2 backdrop-blur-2xl bg-[#0e0d12]/95 border-b border-gold-400/20 shadow-[0_6px_24px_-8px_rgba(0,0,0,0.45)]"
            : "py-3 bg-gradient-to-b from-[#0e0d12]/90 via-[#0e0d12]/60 to-transparent backdrop-blur-md"
        }`}
      >
        <div className="w-full pl-3 sm:pl-4 pr-6 sm:pr-10 lg:pr-16 flex items-center justify-between">
          <Link href="/" className="flex items-center group -ml-1" aria-label="Malayaan Photography">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo.png"
              alt="Malayaan Photography"
              data-logo="true"
              style={{ height: scrolled ? "84px" : "128px" }}
              className="object-contain transition-all duration-500 group-hover:scale-105"
            />
          </Link>

          <nav className="hidden lg:flex items-center gap-9">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-xs tracking-[0.2em] uppercase text-white/75 hover:text-gold-300 transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <Link
            href="/#contact"
            className="hidden lg:inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-gold-400/60 text-gold-300 text-xs uppercase tracking-[0.2em] hover:bg-gold-400 hover:text-ink-950 transition-all"
          >
            Book Now
          </Link>

          <button
            onClick={() => setOpen(true)}
            className="lg:hidden p-2 text-white"
            aria-label="Open menu"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-ink-950/95 backdrop-blur-2xl lg:hidden"
          >
            <div className="flex items-center justify-between px-6 py-6">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo.png" alt="Malayaan Photography" data-logo="true" style={{ height: "64px" }} className="object-contain" />
              <button onClick={() => setOpen(false)} aria-label="Close">
                <X className="h-6 w-6" />
              </button>
            </div>
            <nav className="flex flex-col items-center justify-center gap-8 mt-20">
              {links.map((l, i) => (
                <motion.div
                  key={l.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06 }}
                >
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="font-display text-3xl tracking-wide hover:text-gold-600"
                  >
                    {l.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
