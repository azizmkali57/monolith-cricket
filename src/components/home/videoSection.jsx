"use client";

import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
import ImagePlaceholder from "../ui/ImagePlaceholder";
import { videos } from "data/videos";

export default function VideoSection() {
  return (
    <section id="videos" className="container-site py-14" aria-label="Featured videos">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-[13px] font-extrabold uppercase tracking-[0.08em]">Featured Videos</h2>
        <Link href="/videos" className="flex items-center gap-1 text-[13px] font-bold text-monolith-green hover:underline">
          View All <ArrowRight size={14} />
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr]">
        {videos.map((v) => (
          <button key={v.id} className="group text-left" aria-label={`Play ${v.title}`}>
            <div className="relative mb-2.5 overflow-hidden rounded-md">
              <ImagePlaceholder
                label={v.title}
                aspectRatio={v.featured ? "16/10" : "16/9"}
                dark
              />
              <span className="absolute left-2 top-2 rounded bg-white/92 px-2 py-1 text-[10px] font-extrabold uppercase tracking-wide">
                {v.category}
              </span>
              <span className="absolute bottom-2 right-2 rounded bg-black/60 px-1.5 py-0.5 text-[10px] font-bold text-white">
                {v.duration}
              </span>
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="flex h-13 w-13 items-center justify-center rounded-full bg-white/92 transition-transform group-hover:scale-105">
                  <Play size={20} className="fill-monolith-text text-monolith-text" />
                </span>
              </span>
            </div>
            <h3 className="text-[13px] font-bold leading-snug">{v.title}</h3>
          </button>
        ))}
      </div>
    </section>
  );
}