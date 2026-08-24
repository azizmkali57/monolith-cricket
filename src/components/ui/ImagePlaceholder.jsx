import { cn } from "lib/utils";

export default function ImagePlaceholder({
  label = "Image",
  aspectRatio = "16/9",
  className,
  dark = false,
}) {
  return (
    <div
      className={cn(
        "relative w-full overflow-hidden",
        dark ? "bg-[#1B2618]" : "bg-monolith-border-light",
        className
      )}
      style={!className?.includes("h-") ? { aspectRatio } : undefined}
      role="img"
      aria-label={label}
    >
      <div className="absolute inset-0 flex items-center justify-center px-4 text-center">
        <span
          className={cn(
            "text-[11px] font-bold uppercase tracking-[0.18em]",
            dark ? "text-white/40" : "text-monolith-faint"
          )}
        >
          {label}
        </span>
      </div>
    </div>
  );
}