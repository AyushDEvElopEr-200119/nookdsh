import type { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode } from "react";
import { Check, ChevronDown, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

/*
 * nook "calm editorial" primitives.
 * Flat green fills, hairline borders, pill-shaped controls, serif titles.
 */

/* ------------------------------------------------------------------ Button */

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "outline" | "link" | "ghost";
  size?: "lg" | "md" | "sm";
  loading?: boolean;
  icon?: ReactNode;
};

export function Button({
  variant = "primary",
  size = "md",
  loading,
  icon,
  className,
  children,
  disabled,
  ...rest
}: ButtonProps) {
  return (
    <button
      {...rest}
      disabled={disabled || loading}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-colors duration-150 ease-out",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500",
        "[&>svg:last-child]:transition-[translate] [&>svg:last-child]:duration-200 enabled:hover:[&>svg:last-child]:translate-x-0.5",
        "disabled:cursor-not-allowed disabled:opacity-45",
        size === "lg" && "h-[52px] px-8 text-[15px]",
        size === "md" && "h-11 px-6 text-[14px]",
        size === "sm" && "h-9 px-4 text-[13px]",
        variant === "primary" && "bg-gold-500 text-white enabled:hover:bg-gold-700",
        variant === "outline" &&
          "border border-gold-500/40 bg-transparent text-gold-700 enabled:hover:border-gold-500 enabled:hover:bg-gold-50",
        variant === "ghost" && "text-secondary-foreground hover:bg-muted hover:text-foreground",
        variant === "link" &&
          "h-auto rounded-none px-0 font-medium text-link underline-offset-4 hover:underline",
        className,
      )}
    >
      {loading ? <Loader2 className="size-4 animate-spin" /> : null}
      {children}
      {!loading && icon}
    </button>
  );
}

/* ------------------------------------------------------------------- Card */

export function Card({ className, children, ...rest }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      {...rest}
      className={cn(
        "rounded-2xl border border-border bg-card transition-[box-shadow,border-color] duration-200",
        className,
      )}
    >
      {children}
    </div>
  );
}

/** Serif panel heading with optional eyebrow and trailing action. */
export function PanelHeader({
  eyebrow,
  title,
  action,
  className,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex items-end justify-between gap-4", className)}>
      <div className="min-w-0">
        {eyebrow ? <p className="eyebrow mb-1.5">{eyebrow}</p> : null}
        <h2 className="display truncate text-[22px] text-foreground">{title}</h2>
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

/** Large page heading: eyebrow, serif title, amber rule, optional lead. */
export function PageHeader({
  eyebrow,
  title,
  lead,
  action,
  className,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <header className={cn("flex flex-wrap items-end justify-between gap-6", className)}>
      <div className="min-w-0">
        {eyebrow ? <p className="eyebrow mb-3">{eyebrow}</p> : null}
        <h1 className="text-[40px] leading-[1.05] text-foreground sm:text-[46px]">{title}</h1>
        {lead ? (
          <p className="mt-3 max-w-[560px] text-[15px] leading-relaxed text-secondary-foreground">
            {lead}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </header>
  );
}

/** Pill segmented control for small option sets. */
export function Segmented<T extends string>({
  options,
  value,
  onChange,
  size = "sm",
  className,
}: {
  options: readonly { value: T; label: ReactNode }[];
  value: T;
  onChange: (next: T) => void;
  size?: "xs" | "sm" | "md";
  className?: string;
}) {
  return (
    <div
      role="tablist"
      className={cn("inline-flex items-center gap-0.5 rounded-full bg-muted p-1", className)}
    >
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt.value)}
            className={cn(
              "whitespace-nowrap rounded-full font-medium transition-colors duration-150",
              size === "xs" && "h-6 px-2.5 text-[11.5px]",
              size === "sm" && "h-7 px-3 text-[12.5px]",
              size === "md" && "h-9 px-4 text-[14px]",
              active
                ? "bg-card text-gold-700 shadow-[0_1px_2px_rgba(16,36,31,0.08)]"
                : "text-secondary-foreground hover:text-foreground",
            )}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

/** Coloured dot followed by a label, used for booking and trip statuses. */
export function StatusDot({
  tone,
  children,
  className,
}: {
  tone: "success" | "warning" | "muted" | "danger" | "brand";
  children: ReactNode;
  className?: string;
}) {
  const dot = {
    success: "bg-success",
    warning: "bg-warning",
    muted: "bg-hold",
    danger: "bg-destructive",
    brand: "bg-gold-500",
  }[tone];
  const text = {
    success: "text-success-text",
    warning: "text-[#B9650F]",
    muted: "text-secondary-foreground",
    danger: "text-destructive",
    brand: "text-gold-700",
  }[tone];
  return (
    <span className={cn("inline-flex items-center gap-2 font-medium", text, className)}>
      <span className={cn("size-1.5 shrink-0 rounded-full", dot)} />
      {children}
    </span>
  );
}

/** Round icon holder on a mint tint. */
export function IconBadge({
  children,
  tone = "brand",
  size = "md",
  className,
}: {
  children: ReactNode;
  tone?: "brand" | "sun" | "muted" | "danger" | "success";
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full",
        size === "sm" && "size-8 [&>svg]:size-3.5",
        size === "md" && "size-10 [&>svg]:size-[18px]",
        size === "lg" && "size-12 [&>svg]:size-5",
        tone === "brand" && "bg-gold-50 text-gold-500",
        tone === "sun" && "bg-[#FBF1E4] text-sun",
        tone === "muted" && "bg-muted text-secondary-foreground",
        tone === "danger" && "bg-[#FDECEC] text-destructive",
        tone === "success" && "bg-success-bg text-success-text",
        className,
      )}
    >
      {children}
    </span>
  );
}

/* ------------------------------------------------------------------ Input */

export function TextInput({
  leading,
  className,
  invalid,
  ...rest
}: InputHTMLAttributes<HTMLInputElement> & {
  leading?: ReactNode;
  invalid?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex h-12 items-center gap-3 rounded-xl border bg-card px-4 transition-[border-color,box-shadow] duration-150",
        invalid ? "border-destructive" : "border-border hover:border-[#D6D3C9]",
        "focus-within:border-gold-500 focus-within:shadow-[0_0_0_4px_rgba(2,99,78,0.1)]",
        className,
      )}
    >
      {leading ? (
        <span className="text-muted-foreground [&>svg]:size-[18px]">{leading}</span>
      ) : null}
      <input
        {...rest}
        className="h-full w-full bg-transparent text-[15px] outline-none placeholder:text-muted-foreground"
      />
    </div>
  );
}

export function Field({
  label,
  children,
  className,
  error,
}: {
  label: string;
  children: ReactNode;
  className?: string;
  error?: string;
}) {
  return (
    <label className={cn("block", className)}>
      <span className="mb-2 block text-[12px] font-medium tracking-wide text-secondary-foreground">
        {label}
      </span>
      {children}
      {error ? <span className="mt-1.5 block text-xs text-destructive">{error}</span> : null}
    </label>
  );
}

export function FormInput({
  invalid,
  className,
  ...rest
}: InputHTMLAttributes<HTMLInputElement> & { invalid?: boolean }) {
  return (
    <input
      {...rest}
      className={cn(
        "h-12 w-full rounded-xl border bg-card px-4 text-[15px] outline-none transition-[border-color,box-shadow] duration-150 placeholder:text-muted-foreground",
        invalid ? "border-destructive" : "border-border hover:border-[#D6D3C9]",
        "focus:border-gold-500 focus:shadow-[0_0_0_4px_rgba(2,99,78,0.1)]",
        className,
      )}
    />
  );
}

export function Select({
  className,
  children,
  ...rest
}: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div className="relative">
      <select
        {...rest}
        className={cn(
          "h-12 w-full appearance-none rounded-xl border border-border bg-card pr-10 pl-4 text-[15px] outline-none transition-[border-color,box-shadow] duration-150 hover:border-[#D6D3C9] focus:border-gold-500 focus:shadow-[0_0_0_4px_rgba(2,99,78,0.1)]",
          className,
        )}
      >
        {children}
      </select>
      <ChevronDown className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-muted-foreground" />
    </div>
  );
}

/* --------------------------------------------------------------- Checkbox */

export function Checkbox({
  checked,
  onChange,
  label,
  className,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: ReactNode;
  className?: string;
}) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={cn(
        "group inline-flex items-center gap-2.5 text-[14px] text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500",
        className,
      )}
    >
      <span
        className={cn(
          "flex size-[18px] shrink-0 items-center justify-center rounded-[5px] border transition-colors duration-150",
          checked
            ? "border-gold-500 bg-gold-500 text-white"
            : "border-[#CFCBBF] bg-card group-hover:border-gold-500",
        )}
      >
        {checked ? <Check className="size-3" strokeWidth={3.5} /> : null}
      </span>
      <span>{label}</span>
    </button>
  );
}

export function Radio({
  checked,
  onChange,
  label,
  sub,
}: {
  checked: boolean;
  onChange: () => void;
  label: ReactNode;
  sub?: ReactNode;
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={checked}
      onClick={onChange}
      className="flex w-full items-start gap-3 rounded-lg px-1 py-2 text-left transition-colors duration-150 hover:bg-muted/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500"
    >
      <span
        className={cn(
          "mt-0.5 flex size-[18px] shrink-0 items-center justify-center rounded-full border transition-colors",
          checked ? "border-gold-500" : "border-[#CFCBBF]",
        )}
      >
        {checked ? <span className="size-2 rounded-full bg-gold-500" /> : null}
      </span>
      <span className="text-[14px]">
        <span className="block font-medium">{label}</span>
        {sub ? <span className="block text-xs text-muted-foreground">{sub}</span> : null}
      </span>
    </button>
  );
}

/* ------------------------------------------------------------------- Tabs */

export function PillTabs<T extends string>({
  options,
  value,
  onChange,
  style = "solid",
  className,
}: {
  options: readonly { value: T; label: string }[];
  value: T;
  onChange: (next: T) => void;
  style?: "solid" | "outline" | "muted";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "no-scrollbar inline-flex max-w-full items-center gap-1.5 overflow-x-auto",
        className,
      )}
      role="tablist"
    >
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt.value)}
            className={cn(
              "h-9 shrink-0 rounded-full px-4 text-[13.5px] font-medium whitespace-nowrap transition-colors duration-150",
              !active && "text-secondary-foreground hover:bg-muted hover:text-foreground",
              active && style === "solid" && "bg-gold-500 text-white",
              active && style === "outline" && "bg-gold-50 text-gold-700 ring-1 ring-gold-500/30",
              active && style === "muted" && "bg-gold-50 text-gold-700",
            )}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

export function UnderlineTabs<T extends string>({
  options,
  value,
  onChange,
}: {
  options: readonly { value: T; label: string }[];
  value: T;
  onChange: (next: T) => void;
}) {
  return (
    <div className="flex items-center gap-6 border-b border-border" role="tablist">
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt.value)}
            className={cn(
              "relative -mb-px h-12 text-[14.5px] transition-colors duration-150",
              active
                ? "font-semibold text-foreground"
                : "text-secondary-foreground hover:text-foreground",
            )}
          >
            {opt.label}
            {active ? (
              <span className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-gold-500" />
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

/* ----------------------------------------------------------------- Slider */

export function RangeSlider({
  value,
  onChange,
  min = 0,
  max = 24,
  label,
}: {
  value: [number, number];
  onChange: (next: [number, number]) => void;
  min?: number;
  max?: number;
  label: string;
}) {
  const pct = (v: number) => ((v - min) / (max - min)) * 100;
  return (
    <div className="pt-2">
      <div className="relative h-4">
        <div className="absolute top-[7px] h-0.5 w-full rounded-full bg-border" />
        <div
          className="absolute top-[7px] h-0.5 rounded-full bg-gold-500"
          style={{ left: `${pct(value[0])}%`, right: `${100 - pct(value[1])}%` }}
        />
        {[0, 1].map((i) => (
          <input
            key={i}
            type="range"
            aria-label={`${label} ${i === 0 ? "minimum" : "maximum"}`}
            min={min}
            max={max}
            value={value[i]}
            onChange={(e) => {
              const n = Number(e.target.value);
              const next: [number, number] = [...value] as [number, number];
              next[i] = n;
              if (next[0] <= next[1]) onChange(next);
            }}
            className="pointer-events-none absolute inset-x-0 top-0 h-4 w-full appearance-none bg-transparent [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:size-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-gold-500 [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow-sm"
          />
        ))}
      </div>
    </div>
  );
}

/* ----------------------------------------------------------------- Badges */

export function PolicyBadge({ kind }: { kind: "within" | "approval" | "out" }) {
  const map = {
    within: { text: "Within Policy", cls: "bg-success-bg text-success-text", dot: "bg-success" },
    approval: { text: "Needs Approval", cls: "bg-warning-bg text-[#B9650F]", dot: "bg-warning" },
    out: { text: "Out of Policy", cls: "bg-[#FDECEC] text-destructive", dot: "bg-destructive" },
  } as const;
  const item = map[kind];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[12px] font-medium",
        item.cls,
      )}
    >
      <span className={cn("size-1.5 rounded-full", item.dot)} />
      {item.text}
    </span>
  );
}

export function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full border border-border bg-card px-3 py-1 text-[12.5px] text-secondary-foreground">
      {children}
    </span>
  );
}

export function Stars({ count }: { count: number }) {
  return (
    <span className="flex items-center gap-0.5" aria-label={`${count} star hotel`}>
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} viewBox="0 0 24 24" className="size-3.5 fill-sun">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </span>
  );
}
