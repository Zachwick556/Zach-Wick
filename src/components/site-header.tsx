"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import NextLink from "next/link";
import { navigation, personal } from "@/data/portfolio";

function isAppRoute(href: string) {
  return href.startsWith("/") && !href.endsWith(".pdf");
}

export function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/90 backdrop-blur-xl">
      <nav
        className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
        aria-label="Primary navigation"
      >
        <NextLink href="/" className="flex items-center gap-3" onClick={() => setIsOpen(false)}>
          <span className="grid size-10 place-items-center rounded-lg border border-white/20 bg-gradient-to-br from-white via-zinc-400 to-zinc-900 text-sm font-bold text-black shadow-lg shadow-black/40">
            {personal.initials}
          </span>
          <span className="hidden text-sm font-semibold text-slate-100 sm:block">
            {personal.name}
          </span>
        </NextLink>

        <div className="hidden items-center gap-1 lg:flex">
          {navigation.map((item) => (
            isAppRoute(item.href) ? (
              <NextLink
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-400 transition hover:bg-white/10 hover:text-white"
              >
                {item.label}
              </NextLink>
            ) : (
              <a
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-400 transition hover:bg-white/10 hover:text-white"
              >
                {item.label}
              </a>
            )
          ))}
        </div>

        <a
          href={`mailto:${personal.email}`}
          className="hidden rounded-lg border border-white/30 bg-white px-4 py-2 text-sm font-semibold text-black shadow-lg shadow-black/30 transition hover:-translate-y-0.5 hover:bg-zinc-200 lg:inline-flex"
        >
          Contact me
        </a>

        <button
          type="button"
          className="inline-flex size-10 items-center justify-center rounded-lg border border-white/10 bg-slate-900 text-slate-100 shadow-sm lg:hidden"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((current) => !current)}
        >
          {isOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </nav>

      {isOpen ? (
        <div className="border-t border-white/10 bg-slate-950 px-4 py-4 shadow-2xl shadow-black/50 lg:hidden">
          <div className="mx-auto grid max-w-7xl gap-2">
            {navigation.map((item) => (
              isAppRoute(item.href) ? (
                <NextLink
                  key={item.href}
                  href={item.href}
                  className="rounded-lg px-3 py-3 text-base font-medium text-slate-300 transition hover:bg-white/10 hover:text-white"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </NextLink>
              ) : (
                <a
                  key={item.href}
                  href={item.href}
                  className="rounded-lg px-3 py-3 text-base font-medium text-slate-300 transition hover:bg-white/10 hover:text-white"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </a>
              )
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}
