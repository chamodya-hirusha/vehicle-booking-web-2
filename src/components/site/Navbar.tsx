"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, MessageCircle, Compass } from "lucide-react";
import { NAV, BRAND, waLink } from "@/lib/site";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const path = usePathname() || "/";

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24);
    fn(); window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  useEffect(() => { setOpen(false); }, [path]);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? "py-2" : "py-4"}`}>
      <div className="mx-auto max-w-7xl px-4">
        <nav className={`flex items-center justify-between rounded-2xl px-4 py-3 transition-all ${scrolled ? "glass-strong shadow-elev" : "glass"}`}>
          <Link href="/" className="flex items-center gap-2 group">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-sunset shadow-sunset">
              <Compass className="h-5 w-5 text-primary-foreground" />
            </span>
            <span className="font-display text-lg font-semibold tracking-tight text-foreground">{BRAND}</span>
          </Link>

          <ul className="hidden lg:flex items-center gap-1">
            {NAV.map((item) => {
              const isActive = item.to === "/" ? path === "/" : path === item.to;
              return (
                <li key={item.to}>
                  <Link
                    href={item.to}
                    className={`relative px-3 py-2 text-sm font-medium transition-colors hover:text-foreground ${isActive ? "text-foreground" : "text-foreground/80"}`}
                  >
                    <span className="relative">
                      {item.label}
                      {isActive && (
                        <span className="absolute -bottom-1 left-0 right-0 h-px bg-sunset animate-fade-in" />
                      )}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href={waLink()}
              target="_blank" rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-sunset px-4 py-2 text-sm font-semibold text-primary-foreground shadow-sunset transition-transform hover:scale-[1.03]"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </a>
            <button
              onClick={() => setOpen((v) => !v)}
              className="lg:hidden grid h-10 w-10 place-items-center rounded-xl glass text-foreground"
              aria-label="Toggle menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {open && (
          <div className="lg:hidden mt-2 glass-strong rounded-2xl p-4 animate-fade-in">
            <ul className="flex flex-col gap-1">
              {NAV.map((item) => (
                <li key={item.to}>
                  <Link href={item.to} className="block rounded-lg px-3 py-2.5 text-sm font-medium text-foreground/85 hover:bg-foreground/5">{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </header>
  );
}
