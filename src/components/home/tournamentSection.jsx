"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { tournaments } from "data/tournaments";

export default function TournamentSection() {
  return (
    <section className="container-site py-14" aria-label="Tournaments">
      <h2 className="mb-6 text-[13px] font-extrabold uppercase tracking-[0.08em]">
        Tournaments
      </h2>

      <ul className="divide-y divide-monolith-border rounded-lg border border-monolith-border bg-white">
        {tournaments.map((t) => (
          <li key={t.id}>
            <Link
              href={`/tournaments/${t.id}`}
              className="flex items-center gap-4 px-5 py-4 transition-colors hover:bg-monolith-surface-soft"
            >
              <span
                className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-md bg-monolith-surface-soft text-xs font-extrabold text-monolith-green"
                aria-hidden="true"
              >
                {t.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-bold">{t.name}</span>
                <span className="block text-xs font-semibold text-monolith-faint">
                  {t.format} · {t.region}
                </span>
              </span>
              <span className="hidden text-xs font-bold text-monolith-muted sm:block">
                {t.stage}
              </span>
              <ArrowRight size={16} className="flex-shrink-0 text-monolith-faint" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}