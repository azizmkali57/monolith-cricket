"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import LiveDot from "../ui/LiveDot";
import { liveMatches } from "data/matches";
import MatchCard from "../match/matchcard";

export default function LiveMatches() {
  return (
    <section className="container-site py-8" aria-label="Live matches">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="flex items-center gap-2 text-[13px] font-extrabold uppercase tracking-[0.08em]">
          <LiveDot /> Live Matches
        </h2>
        <Link
          href="/matches"
          className="flex items-center gap-1 text-[13px] font-bold text-monolith-green hover:underline"
        >
          View All <ArrowRight size={14} />
        </Link>
      </div>

      <div className="no-scrollbar flex gap-4 overflow-x-auto pb-2" role="list">
        {liveMatches.map((m) => (
          <MatchCard key={m.id} match={m} />
        ))}
      </div>
    </section>
  );
}