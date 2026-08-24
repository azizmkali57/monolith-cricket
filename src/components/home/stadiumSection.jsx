"use client";

import { useEffect, useState } from "react";
import Button from "../ui/Button";
import ImagePlaceholder from "../ui/ImagePlaceholder";

// Fixed target date for the demo countdown — replace with real match kickoff time.
const MATCH_DATE = new Date("2025-08-14T19:30:00+05:30");

function getRemaining() {
  const diff = Math.max(0, MATCH_DATE.getTime() - Date.now());
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function StadiumSection() {
  const [time, setTime] = useState(getRemaining());

  useEffect(() => {
    const id = setInterval(() => setTime(getRemaining()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="container-site py-14">
      <div className="relative flex min-h-[420px] items-end overflow-hidden rounded-xl">
        <ImagePlaceholder label="Stadium at Night" className="absolute inset-0 h-full" dark />
        <div className="relative z-10 flex w-full flex-wrap items-end justify-between gap-6 p-8 sm:p-10">
          <div>
            <h2 className="font-editorial text-[32px] leading-[1.1] text-white sm:text-[40px]">
              THE STADIUM.
              <br />
              THE ENERGY.
              <br />
              THE PASSION.
            </h2>
            <p className="mt-2 text-sm text-white/70">
              Feel the excitement. Be a part of every moment.
            </p>
          </div>

          <div className="min-w-[280px] rounded-lg bg-white/96 p-5">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.06em] text-monolith-faint">
              Next Match
            </div>
            <div className="mb-3 mt-1 text-[15px] font-extrabold">India vs England</div>
            <div className="mb-4 flex gap-3.5" aria-label="Time remaining until next match">
              <TimeBlock n={time.days} l="Days" />
              <TimeBlock n={time.hours} l="Hours" />
              <TimeBlock n={time.minutes} l="Min" />
              <TimeBlock n={time.seconds} l="Sec" />
            </div>
            <Button className="w-full justify-center">View Match</Button>
          </div>
        </div>
      </div>
    </section>
  );
}

function TimeBlock({ n, l }) {
  return (
    <div className="text-center">
      <div className="text-xl font-extrabold">{String(n).padStart(2, "0")}</div>
      <div className="text-[9px] font-bold uppercase tracking-wide text-monolith-faint">{l}</div>
    </div>
  );
}