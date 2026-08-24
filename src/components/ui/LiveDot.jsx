import { cn } from "lib/utils";

export default function LiveDot({ className }) {
  return (
    <span
      className={cn(
        "inline-block h-[7px] w-[7px] rounded-full bg-monolith-live animate-pulseLive",
        className
      )}
      aria-hidden="true"
    />
  );
}