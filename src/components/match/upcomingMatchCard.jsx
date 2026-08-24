import Link from "next/link";

export default function UpcomingMatchCard({ match }) {
  return (
    <div className="flex flex-col gap-2.5 rounded-md border border-monolith-border p-4">
      <div className="flex items-center justify-between text-[13px] font-extrabold">
        <span>{match.teamA}</span>
        <span className="text-xs font-bold text-monolith-faint">vs</span>
        <span>{match.teamB}</span>
      </div>
      <div className="text-[11px] font-semibold text-monolith-faint">
        {match.date} · {match.time} · {match.venue}
      </div>
      <Link
        href={`/matches/${match.id}`}
        className="text-xs font-bold text-monolith-green hover:underline"
      >
        Match Centre →
      </Link>
    </div>
  );
}