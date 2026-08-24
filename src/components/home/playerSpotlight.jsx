"use client";

import { ArrowRight } from "lucide-react";
import ImagePlaceholder from "../ui/ImagePlaceholder";
import { spotlightPlayer as p } from "data/players";

export default function PlayerSpotlight() {
  return (
    <section className="overflow-hidden" aria-label="Player spotlight">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        <div className="container-site flex flex-col justify-center py-16 lg:!px-0 lg:!pl-12 xl:!pl-16">
          <span className="text-xs font-extrabold uppercase tracking-[0.08em] text-monolith-muted">
            {p.role}
          </span>
          <h2 className="my-3 font-editorial text-[48px] leading-[0.95] sm:text-[64px]">
            {p.name.split(" ").map((word) => (
              <span key={word} className="block">
                {word}
              </span>
            ))}
          </h2>
          <div className="mb-6 flex gap-8">
            {p.stats.map((s) => (
              <div key={s.label}>
                <div className="text-2xl font-extrabold">{s.value}</div>
                <div className="mt-0.5 text-[11px] font-bold uppercase tracking-[0.03em] text-monolith-faint">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
          <a href="#" className="flex w-fit items-center gap-1 text-sm font-bold text-monolith-green hover:underline">
            View Full Stats <ArrowRight size={14} />
          </a>
        </div>

        <ImagePlaceholder
          label="Featured Player Portrait"
          aspectRatio="4/5"
          className="h-full min-h-[380px] lg:min-h-[560px]"
        />
      </div>
    </section>
  );
}