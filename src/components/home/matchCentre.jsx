"use client";

import { useState } from "react";
import { cn } from "lib/utils";
import { scorecard } from "data/matches";
import ImagePlaceholder from "../ui/ImagePlaceholder";
import MatchMomentum from "./matchMomentum";

const tabs = [
  "Scorecard",
  "Commentary",
  "Stats",
  "Wagon Wheel",
  "Partnerships",
  "Playing XI",
  "Highlights",
];

export default function MatchCentre() {
  const [active, setActive] = useState("Scorecard");
  const s = scorecard;

  return (
    <section className="container-site py-14" aria-label="Live match centre">
      <h2 className="mb-6 text-[13px] font-extrabold uppercase tracking-[0.08em]">
        Live Match Centre
      </h2>

      <div
        className="no-scrollbar mb-7 flex gap-1 overflow-x-auto border-b border-monolith-border"
        role="tablist"
      >
        {tabs.map((t) => (
          <button
            key={t}
            role="tab"
            aria-selected={active === t}
            onClick={() => setActive(t)}
            className={cn(
              "flex-shrink-0 border-b-2 px-4.5 py-3 text-[13px] font-bold transition-colors",
              active === t
                ? "border-monolith-green text-monolith-text"
                : "border-transparent text-monolith-faint hover:text-monolith-text"
            )}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.3fr_1fr]">
        {/* Scoreboard panel */}
        <div className="rounded-lg border border-monolith-border bg-white p-6">
          <h3 className="mb-4 text-xs font-extrabold uppercase tracking-[0.06em] text-monolith-muted">
            Live Scoreboard
          </h3>
          <div className="mb-0.5 text-[13px] font-bold">{s.team}</div>
          <div className="text-[34px] font-extrabold leading-none tracking-tight">
            {s.score}
          </div>
          <div className="mb-4.5 mt-1 text-xs font-semibold text-monolith-faint">
            {s.overs}
          </div>

          <table className="w-full border-collapse text-[13px]">
            <caption className="sr-only">Batting scorecard</caption>
            <thead>
              <tr>
                <th className="pb-2 text-left text-[10px] font-bold uppercase tracking-wide text-monolith-faint">
                  Batsman
                </th>
                <th className="pb-2 text-right text-[10px] font-bold uppercase tracking-wide text-monolith-faint">
                  R
                </th>
                <th className="pb-2 text-right text-[10px] font-bold uppercase tracking-wide text-monolith-faint">
                  B
                </th>
                <th className="pb-2 text-right text-[10px] font-bold uppercase tracking-wide text-monolith-faint">
                  4s
                </th>
                <th className="pb-2 text-right text-[10px] font-bold uppercase tracking-wide text-monolith-faint">
                  6s
                </th>
                <th className="pb-2 text-right text-[10px] font-bold uppercase tracking-wide text-monolith-faint">
                  SR
                </th>
              </tr>
            </thead>
            <tbody>
              {s.batting.map((b) => (
                <tr key={b.name} className="border-t border-monolith-border-light">
                  <td className="py-2 text-left font-bold">
                    {b.name}
                    {b.onStrike && <span className="text-monolith-green"> *</span>}
                  </td>
                  <td className="py-2 text-right font-semibold">{b.r}</td>
                  <td className="py-2 text-right font-semibold">{b.b}</td>
                  <td className="py-2 text-right font-semibold">{b.fours}</td>
                  <td className="py-2 text-right font-semibold">{b.sixes}</td>
                  <td className="py-2 text-right font-semibold">{b.sr}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="mt-4.5 flex gap-6 border-t border-monolith-border pt-4.5">
            <Stat label="Current Run Rate" value={s.crr} />
            <Stat label="Required Run Rate" value={s.rrr} />
            <Stat label="Target" value={s.target} />
          </div>

          <h3 className="mb-3 mt-5 text-xs font-extrabold uppercase tracking-[0.06em] text-monolith-muted">
            Recent Balls
          </h3>
          <div className="flex flex-wrap gap-2" aria-label="Recent balls this over">
            {s.recentBalls.map((b, i) => (
              <span
                key={i}
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-full border text-xs font-extrabold",
                  b === "W" &&
                    "border-monolith-live bg-monolith-live text-white",
                  b === "6" &&
                    "border-monolith-green bg-monolith-green text-white",
                  b !== "W" &&
                    b !== "6" &&
                    "border-monolith-border bg-monolith-cream text-monolith-text"
                )}
              >
                {b}
              </span>
            ))}
          </div>
        </div>

        {/* Momentum + partnership */}
        <div className="flex flex-col gap-6">
          <MatchMomentum />

          <div className="rounded-lg border border-monolith-border bg-white p-6">
            <h3 className="mb-3 text-xs font-extrabold uppercase tracking-[0.06em] text-monolith-muted">
              Partnership
            </h3>
            <div className="text-[13px] font-bold">{s.partnership.players}</div>
            <div className="mt-1 text-[26px] font-extrabold leading-none">
              {s.partnership.runs}{" "}
              <span className="text-sm font-semibold text-monolith-faint">
                ({s.partnership.balls})
              </span>
            </div>
            <ImagePlaceholder label="Batting Pair" aspectRatio="16/8" className="mt-4 rounded-md" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ label, value }) {
  return (
    <div>
      <div className="text-base font-extrabold">{value}</div>
      <div className="text-[10px] font-bold uppercase tracking-[0.03em] text-monolith-faint">
        {label}
      </div>
    </div>
  );
}