"use client";

import { useState } from "react";
import { Download, Link as LinkIcon, Share2, ChevronDown } from "lucide-react";
import Button from "../ui/Button";
import { heroMatch } from "data/matches";

const options = [
  { label: "Match", value: "IND vs AUS" },
  { label: "Team", value: "India" },
  { label: "Player", value: "Virat Kohli" },
  { label: "Tournament", value: "ICC Championship 2025" },
];

export default function MatchCardGenerator() {
  const [selected, setSelected] = useState(
    Object.fromEntries(options.map((o) => [o.label, o.value]))
  );

  return (
    <section className="container-site py-14" aria-label="Create your match card">
      <h2 className="mb-6 text-[13px] font-extrabold uppercase tracking-[0.08em]">
        Create Your Match Card
      </h2>

      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1fr_0.9fr]">
        <div className="flex flex-col gap-3">
          {options.map((o) => (
            <label
              key={o.label}
              className="flex cursor-pointer items-center justify-between rounded-md border border-monolith-border px-4 py-3.5 text-[13px] font-bold"
            >
              <span className="text-[11px] font-semibold uppercase tracking-wide text-monolith-faint">
                {o.label}
              </span>
              <span className="flex items-center gap-2">
                {selected[o.label]}
                <ChevronDown size={16} className="text-monolith-faint" />
              </span>
              <select
                className="sr-only"
                value={selected[o.label]}
                onChange={(e) =>
                  setSelected((prev) => ({ ...prev, [o.label]: e.target.value }))
                }
              >
                <option value={o.value}>{o.value}</option>
              </select>
            </label>
          ))}

          <div className="mt-4 flex flex-wrap gap-2.5">
            <Button>
              <Download size={15} /> Download
            </Button>
            <Button variant="secondary">
              <LinkIcon size={15} /> Copy Link
            </Button>
            <Button variant="secondary">
              <Share2 size={15} /> Share
            </Button>
          </div>
        </div>

        <div className="flex aspect-[4/5] flex-col justify-between rounded-lg bg-gradient-to-br from-monolith-deep to-[#0D160B] p-7 text-white shadow-soft">
          <div className="text-[10px] font-extrabold uppercase tracking-[0.08em] text-white/60">
            {selected.Match} · T20I
          </div>
          <div>
            <div className="text-[52px] font-extrabold leading-none">{heroMatch.teamA.score}</div>
            <div className="mt-2 text-[13px] font-semibold text-white/75">{heroMatch.chaseText}</div>
          </div>
          <div className="text-[10px] font-extrabold uppercase tracking-[0.08em] text-white/60">
            Monolith Cricket Live
          </div>
        </div>
      </div>
    </section>
  );
}