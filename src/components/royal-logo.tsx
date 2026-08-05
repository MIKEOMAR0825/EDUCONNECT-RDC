import { cn } from "@/lib/utils";

export function RoyalLogo({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center rounded-lg bg-royal shadow-card",
        className,
      )}
      aria-hidden="true"
    >
      <svg viewBox="0 0 24 24" className="size-[62%]" fill="none">
        <path
          d="M3 17.5 4.6 8l4.2 4L12 5.2 15.2 12l4.2-4 1.6 9.5H3Z"
          fill="var(--gold)"
          stroke="var(--gold)"
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
        <path d="M4.4 20h15.2" stroke="var(--gold)" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    </span>
  );
}