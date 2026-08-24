"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { momentumChart } from "data/players";

// deterministic mock momentum points (avoids hydration mismatch from Math.random)
const indiaPoints = [10, 14, 19, 24, 27, 33, 38, 41, 47, 50, 55, 58, 63, 68, 72, 76, 80, 84, 88, 92, 95];
const ausPoints = [8, 10, 13, 15, 18, 20, 22, 25, 27, 29, 31, 34, 36, 38, 40, 42, 44, 47, 49, 51, 53];

function toPolyline(points) {
  return points.map((v, i) => `${i * 15},${100 - v}`).join(" ");
}

export default function MatchMomentum() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <div ref={ref} className="rounded-lg border border-monolith-border bg-white p-6">
      <h3 className="mb-3 text-xs font-extrabold uppercase tracking-[0.06em] text-monolith-muted">
        Match Momentum
      </h3>
      <div className="mb-3.5 flex gap-4">
        <Legend color={momentumChart.teamA.color} label={momentumChart.teamA.name} />
        <Legend color={momentumChart.teamB.color} label={momentumChart.teamB.name} />
      </div>
      <svg viewBox="0 0 300 110" className="w-full" role="img" aria-label="Match momentum line chart">
        <motion.polyline
          fill="none"
          stroke={momentumChart.teamA.color}
          strokeWidth="2.5"
          points={toPolyline(indiaPoints)}
          initial={{ pathLength: 0 }}
          animate={inView ? { pathLength: 1 } : {}}
          transition={{ duration: 1.1, ease: "easeOut" }}
        />
        <motion.polyline
          fill="none"
          stroke={momentumChart.teamB.color}
          strokeWidth="2.5"
          points={toPolyline(ausPoints)}
          initial={{ pathLength: 0 }}
          animate={inView ? { pathLength: 1 } : {}}
          transition={{ duration: 1.1, ease: "easeOut", delay: 0.15 }}
        />
      </svg>
    </div>
  );
}

function Legend({ color, label }) {
  return (
    <div className="flex items-center gap-1.5 text-xs font-bold text-monolith-muted">
      <span className="h-2 w-2 rounded-full" style={{ background: color }} />
      {label}
    </div>
  );
}