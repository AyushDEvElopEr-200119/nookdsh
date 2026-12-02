import { Link } from "@tanstack/react-router";
import { ArrowRight, SlidersHorizontal, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/primitives";

/** Compact summary of the current search, shown above results. */
export function SearchSummary({
  icon: Icon,
  from,
  to,
  detail,
  modifyTo,
}: {
  icon: LucideIcon;
  from: string;
  to?: string;
  detail: string;
  modifyTo: string;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-6">
      <div className="min-w-0">
        <p className="eyebrow mb-3 flex items-center gap-2">
          <Icon className="size-3.5" /> Search results
        </p>
        <h1 className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[36px] leading-tight text-foreground sm:text-[42px]">
          {from}
          {to ? (
            <>
              <ArrowRight className="size-6 text-sun" strokeWidth={1.5} />
              {to}
            </>
          ) : null}
        </h1>
        <p className="mt-2 text-[14px] text-secondary-foreground">{detail}</p>
      </div>
      <Link to={modifyTo}>
        <Button variant="outline" size="sm" icon={<SlidersHorizontal className="size-3.5" />}>
          Modify Search
        </Button>
      </Link>
    </div>
  );
}
