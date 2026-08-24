"use client";

import { cn } from "lib/utils";
import { formats } from "data/matches";
import { useState } from "react";

export default function FormatFilter() {
  const [active, setActive] = useState("All");

  return (
    <section className="container-site py-6">
      <div
        className="no-scrollbar flex gap-2.5 overflow-x-auto"
        role="tablist"
        aria-label="Filter matches by format"
      >
        {formats.map((f) => (
          <button
            key={f}
            role="tab"
            aria-selected={active === f}
            onClick={() => setActive(f)}
            className={cn(
              "flex-shrink-0 rounded-full border px-4.5 py-2.5 text-xs font-bold tracking-wide transition-colors",
              active === f
                ? "border-monolith-green bg-monolith-green text-white"
                : "border-monolith-border bg-white text-monolith-muted hover:border-monolith-text hover:text-monolith-text"
            )}
          >
            {f}
          </button>
        ))}
      </div>
    </section>
  );
}