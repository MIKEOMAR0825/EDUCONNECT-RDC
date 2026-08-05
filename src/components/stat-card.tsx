import { ArrowDownRight, ArrowUpRight, type LucideIcon } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export interface StatCardProps {
  label: string;
  valeur: string;
  variation?: string;
  tendance?: "hausse" | "baisse" | "neutre";
  icon: LucideIcon;
  note?: string;
}

export function StatCard({ label, valeur, variation, tendance = "neutre", icon: Icon, note }: StatCardProps) {
  const Fleche = tendance === "baisse" ? ArrowDownRight : ArrowUpRight;

  return (
    <Card className="shadow-card">
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-3">
          <p className="text-sm font-medium text-muted-foreground">{label}</p>
          <span className="rounded-lg bg-secondary p-2 text-primary">
            <Icon className="size-4" />
          </span>
        </div>
        <p className="mt-3 font-display text-2xl font-semibold tabular-nums">{valeur}</p>
        <div className="mt-2 flex items-center gap-2 text-xs">
          {variation ? (
            <span
              className={cn(
                "inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 font-semibold",
                tendance === "baisse"
                  ? "bg-destructive/10 text-destructive"
                  : "bg-success/10 text-success",
              )}
            >
              <Fleche className="size-3" />
              {variation}
            </span>
          ) : null}
          {note ? <span className="text-muted-foreground">{note}</span> : null}
        </div>
      </CardContent>
    </Card>
  );
}