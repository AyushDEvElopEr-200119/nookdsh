import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export function Stepper({ steps, current = 1 }: { steps: string[]; current?: number }) {
  return (
    <ol className="no-scrollbar flex items-center gap-3 overflow-x-auto py-2">
      {steps.map((label, i) => {
        const n = i + 1;
        const active = n === current;
        const done = n < current;
        return (
          <li key={label} className="flex shrink-0 items-center gap-3">
            <span className="flex items-center gap-2.5">
              <span
                className={cn(
                  "flex size-7 items-center justify-center rounded-full text-[12px] font-semibold transition-colors",
                  active && "bg-gold-500 text-white",
                  done && "bg-gold-50 text-gold-500",
                  !active && !done && "border border-border bg-card text-muted-foreground",
                )}
              >
                {done ? <Check className="size-3.5" strokeWidth={3} /> : n}
              </span>
              <span
                className={cn(
                  "text-[13.5px]",
                  active ? "font-semibold text-foreground" : "text-muted-foreground",
                )}
              >
                {label}
              </span>
            </span>
            {i < steps.length - 1 ? <span className="h-px w-8 bg-border sm:w-12" /> : null}
          </li>
        );
      })}
    </ol>
  );
}
