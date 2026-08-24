"use client";

import { featuredSeries as s } from "data/series";

export default function SeriesSection() {
  return (
    <section id="series" className="container-site py-14" aria-label="Featured series">
      <div className="mb-8 flex flex-col gap-1">
        <span className="text-xs font-extrabold uppercase tracking-[0.08em] text-monolith-muted">
          {s.matchCount} Matches
        </span>
        <h2 className="font-editorial text-[30px] leading-tight sm:text-[38px]">
          {s.name}
        </h2>
        <p className="text-sm font-semibold text-monolith-muted">
          {s.teamA} vs {s.teamB}
        </p>
      </div>

      <ol className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-monolith-border bg-monolith-border sm:grid-cols-5">
        {s.legs.map((leg) => (
          <li key={leg.index} className="bg-white p-5">
            <div className="mb-2 font-editorial text-2xl text-monolith-green">{leg.index}</div>
            <div className="text-sm font-bold">{leg.venue}</div>
            <div className="text-xs font-semibold text-monolith-faint">{leg.dates}</div>
          </li>
        ))}
      </ol>
    </section>
  );
}