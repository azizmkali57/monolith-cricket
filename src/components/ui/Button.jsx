import { cn } from "lib/utils";

const variants = {
  primary: "bg-monolith-green text-white hover:bg-monolith-deep",
  secondary: "bg-white text-monolith-text border border-monolith-border hover:border-monolith-text",
  ghost: "bg-transparent text-monolith-text hover:bg-monolith-surface-soft",
};

export default function Button({
  as: Tag = "button",
  variant = "primary",
  className,
  children,
  ...props
}) {
  return (
    <Tag
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold tracking-tight transition-all duration-200",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}