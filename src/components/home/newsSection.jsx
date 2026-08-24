"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ImagePlaceholder from "../ui/ImagePlaceholder";
import { featuredStory, latestStories } from "data/news";

export default function NewsSection() {
  return (
    <section id="news" className="container-site py-14" aria-label="Latest news">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-[13px] font-extrabold uppercase tracking-[0.08em]">Latest News</h2>
        <Link href="/news" className="flex items-center gap-1 text-[13px] font-bold text-monolith-green hover:underline">
          View All News <ArrowRight size={14} />
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.4fr_1fr]">
        <article className="overflow-hidden rounded-lg border border-monolith-border bg-white">
          <ImagePlaceholder label="Featured Story" aspectRatio="16/9" />
          <div className="p-5 sm:p-6">
            <h3 className="mb-2 font-editorial text-2xl leading-tight">{featuredStory.title}</h3>
            <p className="text-sm text-monolith-muted">{featuredStory.excerpt}</p>
          </div>
        </article>

        <div className="flex flex-col gap-4">
          {latestStories.map((story) => (
            <article key={story.title} className="flex gap-3.5 border-b border-monolith-border-light pb-4 last:border-0 last:pb-0">
              <ImagePlaceholder label="Story thumbnail" aspectRatio="4/3" className="w-[76px] flex-shrink-0 rounded-md" />
              <div>
                <h4 className="mb-1 text-[13px] font-bold leading-snug">{story.title}</h4>
                <time className="text-[11px] font-semibold text-monolith-faint">{story.time}</time>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}