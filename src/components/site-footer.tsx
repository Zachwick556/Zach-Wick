import { ArrowUp, Link as LinkIcon, Mail } from "lucide-react";
import NextLink from "next/link";
import { navigation, personal } from "@/data/portfolio";

function isAppRoute(href: string) {
  return href.startsWith("/") && !href.endsWith(".pdf");
}

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-black px-4 py-10 text-white sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_auto]">
        <div>
          <NextLink href="/" className="inline-flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-lg border border-white/20 bg-gradient-to-br from-white via-zinc-400 to-zinc-900 text-sm font-bold text-black">
              {personal.initials}
            </span>
            <span className="font-semibold">{personal.name}</span>
          </NextLink>
          <p className="mt-4 max-w-xl text-sm leading-6 text-slate-300">
            AI-powered business growth, marketing systems, CRM workflows,
            automation, and operational infrastructure.
          </p>
          <p className="mt-4 text-sm text-slate-500">
            (c) {new Date().getFullYear()} {personal.name}. All rights reserved.
          </p>
        </div>

        <div className="grid gap-5 sm:justify-items-end">
          <div className="flex flex-wrap gap-2 sm:justify-end">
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

          <div className="flex items-center gap-3">
            <a
              href={`mailto:${personal.email}`}
              className="grid size-10 place-items-center rounded-lg border border-white/10 text-slate-400 transition hover:bg-white/10 hover:text-white"
              aria-label={`Email ${personal.name}`}
            >
              <Mail size={18} aria-hidden="true" />
            </a>
            <a
              href={personal.linkedInUrl}
              target="_blank"
              rel="noreferrer"
              className="grid size-10 place-items-center rounded-lg border border-white/10 text-slate-400 transition hover:bg-white/10 hover:text-white"
              aria-label={`${personal.name} on LinkedIn`}
            >
              <LinkIcon size={18} aria-hidden="true" />
            </a>
            <NextLink
              href="/"
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-sm font-semibold text-slate-400 transition hover:bg-white/10 hover:text-white"
            >
              <ArrowUp size={16} aria-hidden="true" />
              Back home
            </NextLink>
          </div>
        </div>
      </div>
    </footer>
  );
}
