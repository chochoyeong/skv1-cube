"use client";

import Link from "next/link";
import { DEALERS } from "@/lib/dealers";

export default function SubscribedLnb({ currentSlug }: { currentSlug: string }) {
  return (
    <>
      {/* desktop: fixed left column */}
      <aside className="hidden lg:block fixed left-[max(1.25rem,calc(50%-46rem))] top-24 w-52">
        <p className="eyebrow text-[11px] text-muted px-2">구독 중인 CUBE</p>
        <nav className="mt-2 space-y-1">
          {DEALERS.map((d) => {
            const active = d.slug === currentSlug;
            const href = d.slug === "doyun" ? "/" : `/d/${d.slug}`;
            return (
              <Link
                key={d.slug}
                href={href}
                className={`focus-ring flex items-center gap-2.5 px-2.5 py-2 rounded-xl border transition ${
                  active ? "border-signal bg-signal/10" : "border-transparent hover:border-line hover:bg-surface"
                }`}
              >
                <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-signal to-teal grid place-items-center text-[11px] font-display font-bold text-ink shrink-0">
                  {d.avatarInitial}
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-medium truncate">{d.name} 딜러</span>
                  <span className="block text-[11px] text-muted truncate">{d.role.split(" · ")[1]}</span>
                </span>
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* mobile / tablet: horizontal strip */}
      <div className="lg:hidden mx-auto max-w-5xl px-5 pt-4">
        <p className="eyebrow text-[11px] text-muted mb-2">구독 중인 CUBE</p>
        <div className="flex gap-2 overflow-x-auto scrollbar-none pb-1">
          {DEALERS.map((d) => {
            const active = d.slug === currentSlug;
            const href = d.slug === "doyun" ? "/" : `/d/${d.slug}`;
            return (
              <Link
                key={d.slug}
                href={href}
                className={`focus-ring shrink-0 flex items-center gap-2 px-3 py-2 rounded-full border transition ${
                  active ? "border-signal bg-signal/10" : "border-line bg-surface"
                }`}
              >
                <span className="w-6 h-6 rounded-md bg-gradient-to-br from-signal to-teal grid place-items-center text-[10px] font-display font-bold text-ink">
                  {d.avatarInitial}
                </span>
                <span className="text-xs font-medium whitespace-nowrap">{d.name} 딜러</span>
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
}
