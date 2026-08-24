"use client";

import { Check, ArrowRight } from "lucide-react";
import ImagePlaceholder from "../ui/ImagePlaceholder";
import Button from "../ui/Button";

const features = [
  "HD Streaming",
  "Multiple Camera Angles",
  "Live Commentary",
  "Match Statistics",
  "Highlights",
];

export default function WatchLive() {
  return (
    <section className="container-site py-16">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="mb-4 font-editorial text-[32px] leading-[1.15] sm:text-[40px]">
            Don&apos;t just follow the match.
            <br />
            <span className="text-monolith-green">Experience it.</span>
          </p>
          <ul className="mb-8 flex flex-col gap-3">
            {features.map((f) => (
              <li key={f} className="flex items-center gap-2.5 text-sm font-semibold">
                <Check size={16} className="text-monolith-green" /> {f}
              </li>
            ))}
          </ul>
          <Button>
            Watch Live Now <ArrowRight size={15} />
          </Button>
        </div>
        <ImagePlaceholder label="Streaming Preview" aspectRatio="4/3" className="rounded-xl" />
      </div>
    </section>
  );
}