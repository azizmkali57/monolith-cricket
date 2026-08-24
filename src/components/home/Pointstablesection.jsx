"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import UpcomingMatchCard from "../match/upcomingMatchCard";
import { pointsTable, upcomingMatches } from "data/matches";

export default function PointsTableSection() {
  return (
    <section className="container-site py-14" aria-label="Points table and upcoming matches">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="rounded-lg border border-monolith-border bg-white p-6">
          <h2 className="mb-4 text-sm font-extrabold">{pointsTable.title} — Points Table</h2>
          <table className="w-full border-collapse text-[13px]">
            <thead>
              <tr>
                {pointsTable.columns.map((c, i) => (
                  <th
                    key={c}
                    className={`pb-2.5 text-[10px] font-bold uppercase tracking-wide text-monolith-faint ${
                      i === 0 ? "text-left" : "text-center"
                    }`}
                  >
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {pointsTable.rows.map((r, i) => (
                <tr key={r.team} className="border-t border-monolith-border-light">
                  <td className="flex items-center gap-2.5 py-2.5 text-left font-bold">
                    <span className="flex h-5 w-5 items-center justify-center rounded bg-monolith-surface-soft text-[10px] font-extrabold text-monolith-faint">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {r.team}
                  </td>
                  <td className="py-2.5 text-center font-bold">{r.p}</td>
                  <td className="py-2.5 text-center font-bold">{r.w}</td>
                  <td className="py-2.5 text-center font-bold">{r.l}</td>
                  <td className="py-2.5 text-center font-bold">{r.nrr}</td>
                  <td className="py-2.5 text-center font-extrabold text-monolith-green">{r.pts}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <Link href="/stats" className="mt-4 flex w-fit items-center gap-1 text-[13px] font-bold text-monolith-green hover:underline">
            View Full Table <ArrowRight size={14} />
          </Link>
        </div>

        <div>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-extrabold">Upcoming Matches</h2>
            <Link href="/matches" className="text-[13px] font-bold text-monolith-green hover:underline">
              View All
            </Link>
          </div>
          <div className="flex flex-col gap-3">
            {upcomingMatches.map((m) => (
              <UpcomingMatchCard key={m.id} match={m} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}