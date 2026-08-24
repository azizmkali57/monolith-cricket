import Link from "next/link";
import LiveDot from "../ui/LiveDot";

export default function MatchCard({ match }) {
  return (
    <Link
      href={`/matches/${match.id}`}
      className="group w-[220px] flex-shrink-0 snap-start rounded-md border border-monolith-border bg-white p-4 transition-all hover:-translate-y-0.5 hover:border-monolith-green hover:shadow-soft"
    >
      <div className="mb-2.5 flex items-center gap-1.5 text-[11px] font-bold text-monolith-live">
        <LiveDot /> LIVE
      </div>
      <div className="mb-2 text-[13px] font-bold">
        {match.teamA.code} vs {match.teamB.code}
      </div>
      <div className="flex justify-between text-sm font-extrabold">
        <span>{match.teamA.score}</span>
      </div>
      {match.teamB.score !== "—" && (
        <div className="flex justify-between text-sm font-extrabold">
          <span>{match.teamB.score}</span>
        </div>
      )}
      <div className="mt-1 text-[11px] font-semibold text-monolith-faint">{match.overs}</div>
    </Link>
  );
}