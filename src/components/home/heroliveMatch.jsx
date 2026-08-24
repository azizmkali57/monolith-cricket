"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Play, ChevronRight } from "lucide-react";
import { heroMatch } from "data/matches";
import LiveDot from "../ui/LiveDot";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: "easeOut" },
  }),
};

export default function HeroLiveMatch() {
  const m = heroMatch;

  return (
    <section className="relative min-h-[560px] overflow-hidden bg-monolith-cream sm:min-h-[600px] lg:min-h-[660px]">
      {/* background image */}
      <div className="absolute inset-0">
        <Image
          src="/hero-bg.png"
          alt=""
          fill
          priority
          quality={95}
          sizes="100vw"
          className="object-cover object-[80%_center]"
        />
      </div>

      <div className="container-site relative flex min-h-[560px] flex-col justify-center py-16 sm:min-h-[600px] lg:min-h-[660px] lg:py-24">
        <div className="max-w-xl">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0}
            className="mb-4 flex items-center gap-2 text-[13px] font-bold tracking-wide text-monolith-live"
          >
            <LiveDot /> LIVE NOW
          </motion.div>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={1}
            className="mb-5 font-heading text-[54px] leading-[0.95] tracking-tight font-extrabold text-monolith-text sm:text-[72px]"
          >
            THE GAME
            <br />
            <span className="text-monolith-green">IS LIVE</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={2}
            className="mb-8 max-w-[380px] font-medium text-base text-monolith-muted"
          >
            Every ball. Every moment. Every match.
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={3}
            className="flex flex-wrap items-center gap-4"
          >
            <button className="flex items-center gap-4 rounded-full bg-monolith-green py-1.5 pl-7 pr-1.5 text-sm font-bold text-white transition-colors hover:bg-monolith-deep">
              Watch Live
              <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-white">
                <Play size={14} className="ml-0.5 fill-monolith-green text-monolith-green" />
              </span>
            </button>

            <button className="flex items-center gap-4 rounded-full border border-monolith-border bg-white py-1.5 pl-7 pr-1.5 text-sm font-bold text-monolith-text transition-colors hover:border-monolith-text">
              Match Centre
              <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-monolith-cream">
                <ChevronRight size={16} />
              </span>
            </button>
          </motion.div>
        </div>

        {/* floating score card */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={4}
          className="relative z-10 mt-10 w-full max-w-[420px] rounded-xl border border-monolith-border bg-white p-5 shadow-lift sm:absolute sm:bottom-10 sm:right-6 sm:mt-0 lg:right-12"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="h-4 w-6 rounded-sm bg-monolith-green" aria-hidden="true" />
              <div>
                <div className="text-xs font-bold tracking-wide text-monolith-muted">
                  {m.teamA.code}
                </div>
                <div className="text-2xl font-extrabold tracking-tight sm:text-[26px]">
                  {m.teamA.score}
                </div>
                <div className="text-[11px] font-semibold text-monolith-faint">
                  {m.teamA.overs}
                </div>
              </div>
            </div>

            <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-monolith-border bg-monolith-cream text-[10px] font-extrabold text-monolith-faint">
              VS
            </div>

            <div className="flex items-center gap-2.5">
              <div className="text-right">
                <div className="text-xs font-bold tracking-wide text-monolith-muted">
                  {m.teamB.code}
                </div>
                <div className="text-2xl font-extrabold tracking-tight sm:text-[26px]">
                  {m.teamB.score}
                </div>
                <div className="text-[11px] font-semibold text-monolith-faint">
                  {m.teamB.overs}
                </div>
              </div>
              <span className="h-4 w-6 rounded-sm bg-monolith-gold" aria-hidden="true" />
            </div>
          </div>

          <p className="my-3.5 text-center text-[13px] font-bold text-monolith-green">
            {m.chaseText}
          </p>

          <div className="flex justify-between border-t border-monolith-border pt-3 text-[11px] font-semibold text-monolith-faint">
            <span>
              CRR <b className="font-extrabold text-monolith-text">{m.crr}</b>
            </span>
            <span>
              RRR <b className="font-extrabold text-monolith-text">{m.rrr}</b>
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}