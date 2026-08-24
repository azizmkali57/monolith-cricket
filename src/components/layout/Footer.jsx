"use client";

import Link from "next/link";
import Button from "../ui/Button";
import { BsFacebook, BsInstagram, BsSend, BsTelegram, BsTwitterX, BsYoutube } from "react-icons/bs";

const columns = [
  {
    title: "Explore",
    links: ["Matches", "Series", "Teams", "Videos", "News"],
  },
  {
    title: "Stats",
    links: ["Live Score", "Rankings", "Records", "Players"],
  },
  {
    title: "Company",
    links: ["About", "Careers", "Advertise", "Contact"],
  },
  {
    title: "Support",
    links: ["Help Center", "Terms", "Privacy", "FAQs"],
  },
];

const socials = [
  { icon: BsInstagram, label: "Instagram" },
  { icon: BsYoutube, label: "YouTube" },
  { icon: BsTwitterX, label: "X" },
  { icon: BsFacebook, label: "Facebook" },
  { icon: BsTelegram, label: "Telegram" },
];

export default function Footer() {
  return (
    <footer className="mt-20 bg-monolith-deep text-white/75">
      <div className="container-site py-16">
        <div className="grid grid-cols-2 gap-10 border-b border-white/10 pb-10 lg:grid-cols-[1.6fr_1fr_1fr_1fr_1fr]">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-md bg-white text-lg font-extrabold text-monolith-deep">
                M
              </span>
              <span className="leading-tight">
                <span className="block text-[15px] font-extrabold text-white">MONOLITH</span>
                <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-white/50">
                  Cricket Live
                </span>
              </span>
            </div>
            <p className="max-w-[220px] text-sm leading-relaxed text-white/60">
              Live cricket. Scores. Streaming. Stories.
            </p>

            <h4 className="mb-3 mt-8 text-[11px] font-extrabold uppercase tracking-[0.08em] text-white">
              Never Miss a Moment
            </h4>
            <form className="flex max-w-xs gap-2" onSubmit={(e) => e.preventDefault()}>
              <label htmlFor="footer-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-email"
                type="email"
                required
                placeholder="Enter your email"
                className="w-full rounded-lg border border-white/20 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus-visible:outline-white"
              />
              <Button type="submit" className="px-5 py-2.5 text-xs">
                Subscribe
              </Button>
            </form>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="mb-4 text-[11px] font-extrabold uppercase tracking-[0.08em] text-white">
                {col.title}
              </h4>
              <ul>
                {col.links.map((l) => (
                  <li key={l} className="mb-2.5">
                    <Link href="#" className="text-sm text-white/65 hover:text-white">
                      {l}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-6 text-xs">
          <span>© {new Date().getFullYear()} Monolith Cricket Live. All rights reserved.</span>
          <div className="flex gap-3">
            {socials.map(({ icon: Icon, label }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-white hover:bg-white/15"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}