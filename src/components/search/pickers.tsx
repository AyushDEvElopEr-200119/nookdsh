import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import * as Popover from "@radix-ui/react-popover";
import {
  addMonths,
  eachDayOfInterval,
  endOfMonth,
  format,
  getDay,
  isAfter,
  isBefore,
  isSameDay,
  isToday,
  startOfDay,
  startOfMonth,
} from "date-fns";
import { Check, ChevronLeft, ChevronRight, Minus, Plus, Search } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";
import { cn } from "@/lib/utils";

/* ----------------------------------------------------------------- Field */

/** One labelled cell of the search bar; opens its picker in an animated popover. */
export function PickerField({
  label,
  icon,
  value,
  sub,
  placeholder,
  open,
  onOpenChange,
  children,
  trailing,
  className,
  muted,
  align = "start",
}: {
  label: string;
  icon?: ReactNode;
  value?: ReactNode;
  sub?: ReactNode;
  placeholder?: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: ReactNode;
  trailing?: ReactNode;
  className?: string;
  muted?: boolean;
  align?: "start" | "center" | "end";
}) {
  return (
    <Popover.Root open={open} onOpenChange={onOpenChange}>
      <Popover.Trigger asChild>
        <button
          type="button"
          className={cn(
            "group relative flex min-w-0 flex-1 flex-col justify-center gap-1.5 px-5 py-4 text-left transition-colors duration-200 outline-none hover:bg-row-hover focus-visible:bg-row-hover data-[state=open]:bg-gold-50/70",
            className,
          )}
        >
          <span className="flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.12em] text-muted-foreground uppercase transition-colors group-data-[state=open]:text-gold-700 [&>svg]:size-3.5">
            {icon}
            {label}
          </span>
          <span className="flex min-w-0 items-center gap-2.5">
            <span
              className={cn(
                "display truncate text-[21px]",
                value && !muted ? "text-foreground" : "text-muted-foreground",
              )}
            >
              {value || placeholder}
            </span>
            {trailing}
          </span>
          {sub ? (
            <span className="truncate text-[12.5px] text-secondary-foreground">{sub}</span>
          ) : null}
          <span className="absolute inset-x-5 bottom-0 h-0.5 origin-left scale-x-0 rounded-full bg-gold-500 transition-transform duration-300 ease-out group-data-[state=open]:scale-x-100" />
        </button>
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content
          align={align}
          sideOffset={12}
          collisionPadding={16}
          onOpenAutoFocus={(e) => {
            // Let the picker decide what to focus (e.g. a search box).
            const target = (e.currentTarget as HTMLElement).querySelector<HTMLElement>(
              "[data-autofocus]",
            );
            if (target) {
              e.preventDefault();
              target.focus();
            }
          }}
          className={cn(
            "z-[60] origin-[var(--radix-popover-content-transform-origin)] rounded-3xl border border-border bg-card shadow-float outline-none",
            "data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[state=open]:slide-in-from-top-3",
            "data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95",
            "duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
          )}
        >
          {children}
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}

/* -------------------------------------------------------------- Calendar */

export type DateRange = { start: Date | null; end: Date | null };

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

function MonthGrid({
  month,
  range,
  hover,
  minDate,
  rangeMode,
  onPick,
  onHover,
}: {
  month: Date;
  range: DateRange;
  hover: Date | null;
  minDate: Date;
  rangeMode: boolean;
  onPick: (d: Date) => void;
  onHover: (d: Date | null) => void;
}) {
  const days = eachDayOfInterval({ start: startOfMonth(month), end: endOfMonth(month) });
  const lead = getDay(days[0]!);
  // While choosing the end date, preview the range up to the hovered day.
  const end =
    range.end ?? (rangeMode && range.start && hover && isAfter(hover, range.start) ? hover : null);

  return (
    <div className="w-[280px]">
      <p className="display mb-4 text-center text-[18px] text-foreground">
        {format(month, "MMMM yyyy")}
      </p>
      <div className="grid grid-cols-7 text-center text-[11px] font-semibold tracking-wide text-muted-foreground">
        {WEEKDAYS.map((d) => (
          <span key={d} className="pb-2">
            {d}
          </span>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-y-1" onMouseLeave={() => onHover(null)}>
        {Array.from({ length: lead }).map((_, i) => (
          <span key={`lead-${i}`} />
        ))}
        {days.map((d, i) => {
          const disabled = isBefore(d, minDate);
          const isStart = !!range.start && isSameDay(d, range.start);
          const isEnd = !!end && isSameDay(d, end);
          const inRange = !!range.start && !!end && isAfter(d, range.start) && isBefore(d, end);
          const preview = !range.end && (inRange || isEnd);
          const col = (lead + i) % 7;
          return (
            <span
              key={d.toISOString()}
              className="relative flex h-10 items-center justify-center"
              style={{ animationDelay: `${Math.min(i, 30) * 8}ms` }}
            >
              {/* Range band */}
              {(inRange || (isStart && end) || (isEnd && range.start)) && (
                <span
                  className={cn(
                    "absolute inset-y-1 bg-gold-50",
                    preview && "bg-gold-50/60",
                    isStart ? "left-1/2 right-0" : isEnd ? "right-1/2 left-0" : "inset-x-0",
                    col === 0 && !isStart && "left-1 rounded-l-full",
                    col === 6 && !isEnd && "right-1 rounded-r-full",
                  )}
                />
              )}
              <button
                type="button"
                disabled={disabled}
                onClick={() => onPick(d)}
                onMouseEnter={() => onHover(d)}
                aria-pressed={isStart || isEnd}
                aria-label={format(d, "EEEE, d MMMM yyyy")}
                className={cn(
                  "relative flex size-9 items-center justify-center rounded-full text-[13px] tabular-nums transition-[background-color,color,transform] duration-150",
                  disabled && "cursor-not-allowed text-[#C9C6BC] line-through decoration-[#DDD9CF]",
                  !disabled &&
                    !isStart &&
                    !isEnd &&
                    "text-foreground hover:scale-110 hover:bg-muted",
                  (isStart || (isEnd && !preview)) &&
                    "scale-100 bg-gold-500 font-semibold text-white shadow-[0_4px_14px_-4px_rgba(2,99,78,0.6)]",
                  isEnd && preview && "bg-gold-100 font-semibold text-gold-700",
                  inRange && !disabled && "text-gold-700",
                )}
              >
                {format(d, "d")}
                {isToday(d) && !isStart && !isEnd ? (
                  <span className="absolute bottom-1 size-1 rounded-full bg-sun" />
                ) : null}
              </button>
            </span>
          );
        })}
      </div>
    </div>
  );
}

/**
 * Animated calendar. In range mode the first click sets the start and the second the end;
 * `focus="end"` starts on choosing the end date (e.g. opened from a Return field).
 */
export function RangeCalendar({
  value,
  onChange,
  mode = "range",
  focus = "start",
  minDate = startOfDay(new Date()),
  onComplete,
  startLabel = "Departure",
  endLabel = "Return",
  footer,
}: {
  value: DateRange;
  onChange: (next: DateRange) => void;
  mode?: "single" | "range";
  focus?: "start" | "end";
  minDate?: Date;
  onComplete?: () => void;
  startLabel?: string;
  endLabel?: string;
  footer?: ReactNode;
}) {
  const isMobile = useIsMobile();
  const anchor = (focus === "end" ? (value.end ?? value.start) : value.start) ?? new Date();
  const [month, setMonth] = useState(() => startOfMonth(anchor));
  const [dir, setDir] = useState<1 | -1>(1);
  const [selecting, setSelecting] = useState<"start" | "end">(
    mode === "range" && focus === "end" && value.start ? "end" : "start",
  );
  const [hover, setHover] = useState<Date | null>(null);
  const rangeMode = mode === "range";
  const canGoBack = isAfter(month, startOfMonth(minDate));

  const go = (step: 1 | -1) => {
    setDir(step);
    setMonth((m) => addMonths(m, step));
  };

  const pick = (d: Date) => {
    if (!rangeMode) {
      onChange({ start: d, end: null });
      onComplete?.();
      return;
    }
    if (selecting === "start" || !value.start || !isAfter(d, value.start)) {
      const keepEnd = value.end && isAfter(value.end, d) && selecting === "start";
      onChange({ start: d, end: keepEnd ? value.end : null });
      setSelecting("end");
      return;
    }
    onChange({ start: value.start, end: d });
    setSelecting("start");
    onComplete?.();
  };

  const months = isMobile ? [month] : [month, addMonths(month, 1)];

  return (
    <div className="p-5 sm:p-6">
      {rangeMode ? (
        <div className="mb-5 grid grid-cols-2 gap-2 rounded-2xl bg-muted p-1">
          {(
            [
              ["start", startLabel, value.start],
              ["end", endLabel, value.end],
            ] as const
          ).map(([key, label, date]) => (
            <button
              key={key}
              type="button"
              onClick={() => setSelecting(key)}
              className={cn(
                "rounded-xl px-4 py-2 text-left transition-all duration-200",
                selecting === key
                  ? "bg-card shadow-[0_1px_3px_rgba(16,36,31,0.1)]"
                  : "hover:bg-card/50",
              )}
            >
              <span
                className={cn(
                  "block text-[10.5px] font-semibold tracking-[0.12em] uppercase",
                  selecting === key ? "text-gold-500" : "text-muted-foreground",
                )}
              >
                {label}
              </span>
              <span className="block text-[13.5px] font-semibold text-foreground">
                {date ? format(date, "EEE, dd MMM yyyy") : "Select date"}
              </span>
            </button>
          ))}
        </div>
      ) : null}

      <div className="relative">
        <button
          type="button"
          onClick={() => go(-1)}
          disabled={!canGoBack}
          aria-label="Previous month"
          className="absolute top-0 left-0 z-10 flex size-8 items-center justify-center rounded-full border border-border text-secondary-foreground transition-colors hover:border-gold-500 hover:text-gold-700 disabled:pointer-events-none disabled:opacity-30"
        >
          <ChevronLeft className="size-4" />
        </button>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Next month"
          className="absolute top-0 right-0 z-10 flex size-8 items-center justify-center rounded-full border border-border text-secondary-foreground transition-colors hover:border-gold-500 hover:text-gold-700"
        >
          <ChevronRight className="size-4" />
        </button>

        <div className="overflow-hidden">
          <div
            key={month.toISOString()}
            className={cn(
              "flex gap-8 animate-in fade-in duration-300 ease-out",
              dir === 1 ? "slide-in-from-right-8" : "slide-in-from-left-8",
            )}
          >
            {months.map((m) => (
              <MonthGrid
                key={m.toISOString()}
                month={m}
                range={rangeMode ? value : { start: value.start, end: null }}
                hover={selecting === "end" ? hover : null}
                minDate={minDate}
                rangeMode={rangeMode && selecting === "end"}
                onPick={pick}
                onHover={setHover}
              />
            ))}
          </div>
        </div>
      </div>

      {footer ? <div className="mt-5 border-t border-border pt-4">{footer}</div> : null}
    </div>
  );
}

/* ------------------------------------------------------------- Locations */

export type LocationOption = { id: string; title: string; sub: string; badge?: string };

/** Searchable list for airports or cities, with keyboard navigation. */
export function LocationPicker({
  options,
  selectedId,
  onSelect,
  placeholder,
  icon,
  heading,
}: {
  options: LocationOption[];
  selectedId?: string | undefined;
  onSelect: (o: LocationOption) => void;
  placeholder: string;
  icon: ReactNode;
  heading: string;
}) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLUListElement>(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options;
    return options.filter((o) => `${o.title} ${o.sub} ${o.badge ?? ""}`.toLowerCase().includes(q));
  }, [options, query]);

  useEffect(() => setActive(0), [query]);
  useEffect(() => {
    listRef.current
      ?.querySelector<HTMLElement>(`[data-index="${active}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [active]);

  return (
    <div className="w-[min(380px,calc(100vw-32px))] p-3">
      <label className="flex h-12 items-center gap-3 rounded-2xl bg-muted px-4 transition-shadow focus-within:shadow-[0_0_0_2px_rgba(2,99,78,0.25)]">
        <Search className="size-4 shrink-0 text-muted-foreground" />
        <input
          data-autofocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setActive((a) => Math.min(a + 1, results.length - 1));
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setActive((a) => Math.max(a - 1, 0));
            } else if (e.key === "Enter" && results[active]) {
              e.preventDefault();
              onSelect(results[active]);
            }
          }}
          placeholder={placeholder}
          className="h-full w-full bg-transparent text-[14px] outline-none placeholder:text-muted-foreground"
        />
      </label>
      <p className="eyebrow px-3 pt-4 pb-2">{query ? `${results.length} results` : heading}</p>
      <ul ref={listRef} className="no-scrollbar max-h-[300px] overflow-y-auto" role="listbox">
        {results.length === 0 ? (
          <li className="px-3 py-8 text-center text-[13px] text-secondary-foreground">
            No matches for “{query}”
          </li>
        ) : (
          results.map((o, i) => {
            const selected = o.id === selectedId;
            return (
              <li key={o.id} role="option" aria-selected={selected}>
                <button
                  type="button"
                  data-index={i}
                  onMouseEnter={() => setActive(i)}
                  onClick={() => onSelect(o)}
                  style={{ animationDelay: `${Math.min(i, 8) * 25}ms` }}
                  className={cn(
                    "flex w-full animate-in fade-in slide-in-from-bottom-1 items-center gap-3 rounded-2xl px-3 py-2.5 text-left transition-colors duration-150 fill-mode-backwards",
                    i === active ? "bg-gold-50" : "hover:bg-muted",
                  )}
                >
                  <span
                    className={cn(
                      "flex size-9 shrink-0 items-center justify-center rounded-full transition-colors [&>svg]:size-4",
                      i === active
                        ? "bg-gold-500 text-white"
                        : "bg-muted text-secondary-foreground",
                    )}
                  >
                    {icon}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[14px] font-semibold text-foreground">
                      {o.title}
                    </span>
                    <span className="block truncate text-[12px] text-secondary-foreground">
                      {o.sub}
                    </span>
                  </span>
                  {o.badge ? (
                    <span className="rounded-lg bg-card px-2 py-1 text-[11.5px] font-semibold tracking-wide text-gold-700 ring-1 ring-border">
                      {o.badge}
                    </span>
                  ) : null}
                  {selected ? <Check className="size-4 shrink-0 text-gold-500" /> : null}
                </button>
              </li>
            );
          })
        )}
      </ul>
    </div>
  );
}

/* --------------------------------------------------------------- Counter */

export function Counter({
  label,
  sub,
  value,
  min,
  max,
  onChange,
}: {
  label: string;
  sub?: string;
  value: number;
  min: number;
  max: number;
  onChange: (n: number) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-6 py-3.5">
      <div>
        <p className="text-[14px] font-semibold text-foreground">{label}</p>
        {sub ? <p className="text-[12px] text-secondary-foreground">{sub}</p> : null}
      </div>
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => onChange(value - 1)}
          disabled={value <= min}
          aria-label={`Fewer ${label.toLowerCase()}`}
          className="flex size-9 items-center justify-center rounded-full border border-border text-foreground transition-all hover:border-gold-500 hover:text-gold-700 active:scale-90 disabled:pointer-events-none disabled:opacity-30"
        >
          <Minus className="size-3.5" />
        </button>
        <span className="relative w-6 overflow-hidden text-center">
          <span
            key={value}
            className="display block animate-in fade-in slide-in-from-bottom-2 text-[22px] tabular-nums duration-200"
          >
            {value}
          </span>
        </span>
        <button
          type="button"
          onClick={() => onChange(value + 1)}
          disabled={value >= max}
          aria-label={`More ${label.toLowerCase()}`}
          className="flex size-9 items-center justify-center rounded-full border border-border text-foreground transition-all hover:border-gold-500 hover:text-gold-700 active:scale-90 disabled:pointer-events-none disabled:opacity-30"
        >
          <Plus className="size-3.5" />
        </button>
      </div>
    </div>
  );
}

/** Pill choice row (e.g. cabin class). */
export function ChoiceChips<T extends string>({
  options,
  value,
  onChange,
}: {
  options: readonly T[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o) => (
        <button
          key={o}
          type="button"
          onClick={() => onChange(o)}
          className={cn(
            "h-9 rounded-full border px-4 text-[13px] font-medium transition-all duration-200",
            o === value
              ? "border-gold-500 bg-gold-500 text-white"
              : "border-border text-secondary-foreground hover:border-gold-500/50 hover:text-foreground",
          )}
        >
          {o}
        </button>
      ))}
    </div>
  );
}
