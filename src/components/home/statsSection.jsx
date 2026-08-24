"use client";

import { Zap, TrendingUp, Target, CircleOff } from "lucide-react";
import { insideTheNumbers } from "data/players";

const icons = { zap: Zap, "trending-up": TrendingUp, target: Target, "circle-off": CircleOff };

export default function StatsSection() {
  return (
    <section id="stats" className="container-site py-14" aria-label="Inside the numbers">
      <h2 className="mb-6 text-[13px] font-extrabold uppercase tracking-[0.08em]">
        Inside the Numbers
      </h2>
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-monolith-border bg-monolith-border lg:grid-cols-4">
        {insideTheNumbers.map((s) => {
          const Icon = icons[s.icon];
          return (
            <div key={s.label} className="bg-white px-5 py-7 text-center">
              <Icon size={30} className="mx-auto mb-3 text-monolith-green" strokeWidth={1.6} />
              <div className="text-[26px] font-extrabold tracking-tight">{s.value}</div>
              <div className="mt-1 text-[11px] font-bold uppercase tracking-[0.03em] text-monolith-faint">
                {s.label}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}