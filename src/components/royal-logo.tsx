import { cn } from "@/lib/utils";

export function RoyalLogo({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center rounded-xl bg-royal shadow-card",
        className,
      )}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 64 64"
        className="size-[70%]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Chapeau de diplômé */}
        <path
          d="M8 18L32 10L56 18L32 26L8 18Z"
          fill="var(--gold)"
        />

        <path
          d="M18 22V33C18 36 24 40 32 40C40 40 46 36 46 33V22"
          stroke="var(--gold)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Gland */}
        <path
          d="M46 18V30"
          stroke="var(--gold)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        <circle
          cx="46"
          cy="32"
          r="2"
          fill="var(--gold)"
        />

        <path
          d="M46 34V38"
          stroke="var(--gold)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* Livre ouvert */}
        <path
          d="M10 48
             C16 46 24 46 30 50
             V36
             C24 32 16 32 10 34
             Z"
          fill="none"
          stroke="var(--gold)"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />

        <path
          d="M54 48
             C48 46 40 46 34 50
             V36
             C40 32 48 32 54 34
             Z"
          fill="none"
          stroke="var(--gold)"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />

        {/* Ligne centrale */}
        <path
          d="M32 36V50"
          stroke="var(--gold)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* Bas des pages */}
        <path
          d="M10 50C18 47 26 48 32 54"
          stroke="var(--gold)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        <path
          d="M54 50C46 47 38 48 32 54"
          stroke="var(--gold)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}