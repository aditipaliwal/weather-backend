import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "soft" | "outline";
}

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  const base =
    "inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium uppercase tracking-wide transition-colors";
  const variants: Record<BadgeProps["variant"], string> = {
    default: "border-transparent bg-slate-900 text-white shadow",
    soft: "border-transparent bg-slate-100 text-slate-700",
    outline: "border-slate-300 text-slate-700"
  };

  return <span className={cn(base, variants[variant], className)} {...props} />;
}
