import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Building2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Coins,
  FileText,
  Hourglass,
  Plane,
  Tag,
} from "lucide-react";
import bangalorePalace from "@/assets/bangalore-palace.jpg";
import dubaiSkyline from "@/assets/dubai-skyline.jpg";
import hotelDowntown from "@/assets/hotel-downtown.jpg";
import hotelRoom from "@/assets/hotel-room.jpg";
import { AppShell } from "@/components/layout/AppShell";
import { Card, IconBadge, Segmented, StatusDot } from "@/components/ui/primitives";
import {
  calendarEvents,
  importantUpdates,
  kpis,
  policyCompliance,
  recentBookings,
  spendBreakdown,
  spendTrend,
  topDestinations,
  upcomingTrips,
} from "@/data/travel";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/dashboard")({
  validateSearch: (search: Record<string, unknown>) => ({
    variant: (search.variant === "B" ? "B" : "A") as "A" | "B",
  }),
  head: () => ({
    meta: [
      { title: "Travel Dashboard | nook" },
      {
        name: "description",
        content:
          "Corporate travel dashboard: flight and hotel bookings, spend trends, policy compliance, approvals and upcoming trips.",
      },
      { property: "og:title", content: "Travel Dashboard | nook" },
      {
        property: "og:description",
        content: "See bookings, spend, policy compliance and upcoming business trips at a glance.",
      },
    ],
  }),
  component: DashboardPage,
});

const GREEN = "#02634E";
const SUN = "#D98F35";
const AXIS = "#9AA4A0";

const kpiIcons = { plane: Plane, building: Building2, coins: Coins, hourglass: Hourglass };
const updateIcons = { tag: Tag, doc: FileText, building: Building2 };

function ViewAllLink({ label = "View All", to }: { label?: string; to?: string }) {
  const content = (
    <>
      {label}
      <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
    </>
  );
  const cls =
    "group flex items-center gap-1.5 text-[12.5px] font-semibold text-gold-500 transition-colors hover:text-gold-700";
  return to ? (
    <Link to={to} className={cls}>
      {content}
    </Link>
  ) : (
    <button className={cls}>{content}</button>
  );
}

function ChartTooltip({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-xl bg-navy-solid px-3.5 py-2.5 text-[12px] text-white shadow-float">
      {children}
    </div>
  );
}

function Sparkline({
  data,
  chart,
  tone,
}: {
  data: number[];
  chart: "area" | "bar";
  tone: "gold" | "blue" | "grey" | "red";
}) {
  const colors = { gold: GREEN, blue: SUN, grey: "#C3CCC8", red: "#E8857F" } as const;
  const rows = data.map((v, i) => ({ i, v }));
  return (
    <div className="h-9 w-[96px] shrink-0">
      <ResponsiveContainer width="100%" height="100%">
        {chart === "area" ? (
          <AreaChart data={rows} margin={{ top: 2, bottom: 2, left: 0, right: 0 }}>
            <defs>
              <linearGradient id={`spark-${tone}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={colors[tone]} stopOpacity={0.18} />
                <stop offset="100%" stopColor={colors[tone]} stopOpacity={0} />
              </linearGradient>
            </defs>
            <Area
              type="monotone"
              dataKey="v"
              stroke={colors[tone]}
              strokeWidth={1.5}
              fill={`url(#spark-${tone})`}
              isAnimationActive={false}
            />
          </AreaChart>
        ) : (
          <BarChart data={rows} margin={{ top: 2, bottom: 0, left: 0, right: 0 }}>
            <Bar dataKey="v" fill={colors[tone]} radius={[2, 2, 0, 0]} isAnimationActive={false} />
          </BarChart>
        )}
      </ResponsiveContainer>
    </div>
  );
}

/* ------------------------------------------------------------------ Hero */

function Welcome() {
  return (
    <section className="grid overflow-hidden rounded-3xl border border-border bg-card lg:grid-cols-[1.05fr_1fr]">
      <div className="flex flex-col justify-between gap-10 p-8 sm:p-10">
        <div>
          <p className="eyebrow">Good Evening,</p>
          <h1 className="mt-3 text-[52px] leading-none text-foreground sm:text-[60px]">Azim</h1>
          <span className="sun-rule mt-5" />
          <p className="display mt-5 text-[24px] text-foreground">Let's plan your next trip</p>
          <p className="mt-2 text-[14.5px] text-secondary-foreground">
            Exclusive corporate fares. Greater control.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {[
            {
              to: "/flights",
              icon: Plane,
              title: "Book a Flight",
              sub: "Domestic & International",
            },
            { to: "/hotels", icon: Building2, title: "Book a Hotel", sub: "Worldwide stays" },
          ].map((c) => (
            <Link
              key={c.title}
              to={c.to}
              className="group flex items-center gap-3.5 rounded-2xl border border-border p-4 transition-colors hover:border-gold-500/40 hover:bg-gold-50/50"
            >
              <IconBadge>
                <c.icon />
              </IconBadge>
              <span className="min-w-0 flex-1">
                <span className="block text-[14.5px] font-semibold text-foreground">{c.title}</span>
                <span className="block truncate text-[12.5px] text-secondary-foreground">
                  {c.sub}
                </span>
              </span>
              <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-gold-500" />
            </Link>
          ))}
        </div>
      </div>
      <div className="relative hidden min-h-[300px] overflow-hidden lg:block">
        <img
          src={hotelRoom}
          alt=""
          className="slow-zoom absolute inset-0 size-full object-cover object-[center_45%]"
        />
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-card to-transparent" />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ KPIs */

function KpiRow() {
  return (
    <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 xl:grid-cols-4">
      {kpis.map((kpi) => {
        const Icon = kpiIcons[kpi.icon];
        return (
          <div key={kpi.label} className="group relative bg-card p-6">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-[12.5px] font-medium text-secondary-foreground">
                <Icon className="size-4 text-gold-500" strokeWidth={1.75} />
                {kpi.label}
              </span>
              <button
                aria-label={`Open ${kpi.label}`}
                className="flex size-7 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                <ChevronRight className="size-4" />
              </button>
            </div>
            <p className="display mt-4 text-[38px] text-foreground">{kpi.value}</p>
            <div className="mt-3 flex items-end justify-between gap-3">
              <span className="text-[12px] text-muted-foreground">
                <span
                  className={cn(
                    "mr-1.5 inline-flex items-center gap-0.5 font-semibold",
                    kpi.tone === "red" ? "text-destructive" : "text-success-text",
                  )}
                >
                  <ArrowUp className="size-3" />
                  {kpi.trend}
                </span>
                vs. last month
              </span>
              <Sparkline data={kpi.spark} chart={kpi.chart} tone={kpi.tone} />
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ---------------------------------------------------------- Spend overview */

function SpendOverview() {
  const [series, setSeries] = useState<"flights" | "hotels">("flights");
  const [tab, setTab] = useState("product");
  const total = spendBreakdown.reduce((s, d) => s + d.value, 0);

  return (
    <Card className="grid overflow-hidden xl:grid-cols-[minmax(0,1fr)_340px]">
      {/* Trend */}
      <div className="p-6 sm:p-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow mb-1.5">Spend</p>
            <h2 className="display text-[28px] text-foreground">Travel Spend Trend</h2>
          </div>
          <div className="flex items-center gap-2">
            <Segmented
              value={series}
              onChange={setSeries}
              options={[
                { value: "flights", label: "Flights" },
                { value: "hotels", label: "Hotels" },
              ]}
            />
            <span className="relative">
              <select
                aria-label="Period"
                className="h-9 cursor-pointer appearance-none rounded-full border border-border bg-card pr-8 pl-3.5 text-[12.5px] font-medium outline-none transition-colors hover:border-[#D6D3C9] focus:border-gold-500"
              >
                <option>Last 6 Months</option>
                <option>Last 12 Months</option>
              </select>
              <ChevronDown className="pointer-events-none absolute top-1/2 right-3 size-3.5 -translate-y-1/2 text-muted-foreground" />
            </span>
          </div>
        </div>

        <div className="mt-6 flex gap-5 text-[12px] font-medium text-secondary-foreground">
          <span className="flex items-center gap-2">
            <span className="h-0.5 w-4 rounded bg-gold-500" /> Flights
          </span>
          <span className="flex items-center gap-2">
            <span className="h-0.5 w-4 rounded bg-sun" /> Hotels
          </span>
        </div>

        <div className="mt-3 h-[260px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={spendTrend}
              barGap={4}
              margin={{ top: 8, right: 0, left: 0, bottom: 0 }}
            >
              <CartesianGrid stroke="#ECEAE3" vertical={false} />
              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
                tickMargin={10}
                tick={{ fill: AXIS, fontSize: 12 }}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                width={70}
                tickMargin={8}
                tick={{ fill: AXIS, fontSize: 11.5 }}
                domain={[0, 30000]}
                ticks={[0, 10000, 20000, 30000]}
                tickFormatter={(v: number) => (v === 0 ? "0" : `USD ${v / 1000}K`)}
              />
              <Tooltip
                cursor={{ fill: "#F4F2EC" }}
                content={({ active, payload, label }) => {
                  if (!active || !payload?.length) return null;
                  return (
                    <ChartTooltip>
                      <p className="mb-1.5 font-semibold text-white/70">{label} 2026</p>
                      <p className="flex items-center justify-between gap-6">
                        <span className="flex items-center gap-1.5">
                          <span className="size-1.5 rounded-full bg-[#5FB89C]" /> Flights
                        </span>
                        <span className="font-semibold">
                          USD {payload[0]?.value?.toLocaleString()}
                        </span>
                      </p>
                      <p className="mt-0.5 flex items-center justify-between gap-6">
                        <span className="flex items-center gap-1.5">
                          <span className="size-1.5 rounded-full bg-sun" /> Hotels
                        </span>
                        <span className="font-semibold">
                          USD {payload[1]?.value?.toLocaleString()}
                        </span>
                      </p>
                    </ChartTooltip>
                  );
                }}
              />
              <Bar
                dataKey="flights"
                fill={GREEN}
                fillOpacity={series === "flights" ? 1 : 0.25}
                radius={[6, 6, 0, 0]}
                maxBarSize={26}
                isAnimationActive={false}
              />
              <Bar
                dataKey="hotels"
                fill={SUN}
                fillOpacity={series === "hotels" ? 1 : 0.3}
                radius={[6, 6, 0, 0]}
                maxBarSize={26}
                isAnimationActive={false}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Breakdown */}
      <div className="flex flex-col border-t border-border bg-surface-tint p-6 sm:p-8 xl:border-t-0 xl:border-l">
        <p className="eyebrow mb-1.5">USD</p>
        <h2 className="display text-[28px] text-foreground">Spend Breakdown</h2>
        <Segmented
          className="mt-4 self-start"
          size="xs"
          value={tab}
          onChange={setTab}
          options={[
            { value: "product", label: "By Product" },
            { value: "department", label: "By Department" },
            { value: "policy", label: "By Policy" },
          ]}
        />

        <p className="mt-8 text-[12px] text-muted-foreground">Total Spend</p>
        <p className="display text-[48px] text-foreground tabular-nums">{total.toLocaleString()}</p>

        <div className="mt-4 flex h-2.5 w-full gap-1 overflow-hidden rounded-full">
          {spendBreakdown.map((d) => (
            <span
              key={d.name}
              className="h-full rounded-full"
              style={{ width: d.pct, background: d.color }}
            />
          ))}
        </div>

        <ul className="mt-auto divide-y divide-border pt-6">
          {spendBreakdown.map((d) => (
            <li key={d.name} className="flex items-center justify-between py-3">
              <span className="flex items-center gap-2.5 text-[13.5px] text-secondary-foreground">
                <span className="size-2.5 rounded-full" style={{ background: d.color }} />
                {d.name}
              </span>
              <span className="flex items-baseline gap-3">
                <span className="text-[15px] font-semibold text-foreground tabular-nums">
                  {d.value.toLocaleString()}
                </span>
                <span className="w-9 text-right text-[12px] text-muted-foreground">{d.pct}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
}

/* ---------------------------------------------------------- Upcoming trips */

const tripImages: Record<string, string> = {
  "Dubai, UAE": dubaiSkyline,
  "Rove Downtown Dubai": hotelDowntown,
  "Bangalore, India": bangalorePalace,
};

function UpcomingTrips() {
  return (
    <section>
      <div className="mb-5 flex items-end justify-between gap-4">
        <div>
          <p className="eyebrow mb-1.5">Next up</p>
          <h2 className="display text-[28px] text-foreground">Upcoming Trips</h2>
        </div>
        <ViewAllLink to="/trips" />
      </div>
      <div className="grid gap-5 md:grid-cols-3">
        {upcomingTrips.map((trip) => (
          <Link
            key={trip.title}
            to="/trips"
            className="group overflow-hidden rounded-2xl border border-border bg-card transition-[box-shadow,border-color] hover:border-[#D6D3C9] hover:shadow-card-hover"
          >
            <div className="relative h-[170px] overflow-hidden">
              <img
                src={tripImages[trip.title] ?? hotelRoom}
                alt={trip.title}
                loading="lazy"
                className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#082F27]/70 via-transparent to-transparent" />
              <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-[11.5px] font-semibold text-foreground backdrop-blur">
                {trip.kind === "flight" ? (
                  <Plane className="size-3 text-gold-500" />
                ) : (
                  <Building2 className="size-3 text-gold-500" />
                )}
                {trip.kind === "flight" ? "Flight" : "Hotel"}
              </span>
              <p className="display absolute right-4 bottom-3 left-4 truncate text-[24px] text-white">
                {trip.title}
              </p>
            </div>
            <div className="flex items-center justify-between gap-3 px-5 py-4">
              <div className="min-w-0">
                <p className="text-[13.5px] font-semibold text-foreground">{trip.range}</p>
                <p className="truncate text-[12.5px] text-secondary-foreground">{trip.sub}</p>
              </div>
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors group-hover:border-gold-500 group-hover:bg-gold-500 group-hover:text-white">
                <ArrowUpRight className="size-4" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

/* --------------------------------------------------------- Recent bookings */

const statusTone = {
  Confirmed: "success",
  "Pending Approval": "warning",
  "On Hold": "muted",
} as const;

function BookingsCard() {
  const [tab, setTab] = useState<"all" | "flights" | "hotels">("all");
  const rows = recentBookings.filter((b) =>
    tab === "all" ? true : tab === "flights" ? b.type === "Flight" : b.type === "Hotel",
  );

  return (
    <Card className="min-w-0 p-6 sm:p-8 xl:col-span-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow mb-1.5">Activity</p>
          <h2 className="display text-[28px] text-foreground">Recent Bookings</h2>
        </div>
        <div className="flex items-center gap-4">
          <Segmented
            value={tab}
            onChange={setTab}
            options={[
              { value: "all", label: "All" },
              { value: "flights", label: "Flights" },
              { value: "hotels", label: "Hotels" },
            ]}
          />
          <ViewAllLink />
        </div>
      </div>

      <ul className="mt-6 space-y-2">
        {rows.map((b) => (
          <li
            key={b.id}
            className="group grid cursor-pointer grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 rounded-2xl border border-transparent px-3 py-3 transition-colors hover:border-border hover:bg-surface-tint sm:grid-cols-[auto_minmax(0,1fr)_160px_120px_auto]"
          >
            <IconBadge size="md" tone={b.type === "Flight" ? "brand" : "sun"}>
              {b.type === "Flight" ? <Plane /> : <Building2 />}
            </IconBadge>
            <div className="min-w-0">
              <p className="truncate text-[14.5px] font-semibold text-foreground" title={b.route}>
                {b.route}
              </p>
              <p className="truncate text-[12.5px] text-secondary-foreground">
                {b.id} · {b.type} · {b.traveller}
              </p>
            </div>
            <p className="hidden text-[13px] text-secondary-foreground sm:block">{b.date}</p>
            <div className="text-right">
              <p className="text-[14.5px] font-semibold text-foreground tabular-nums">{b.amount}</p>
              <StatusDot
                tone={statusTone[b.status as keyof typeof statusTone] ?? "muted"}
                className="text-[11.5px]"
              >
                {b.status}
              </StatusDot>
            </div>
            <ChevronRight className="hidden size-4 text-muted-foreground/50 transition-all group-hover:translate-x-0.5 group-hover:text-gold-500 sm:block" />
          </li>
        ))}
      </ul>
    </Card>
  );
}

/* ---------------------------------------------------------------- Calendar */

function CalendarCard() {
  const days = Array.from({ length: 30 }, (_, i) => i + 1);
  // November 2026 starts on a Sunday.
  return (
    <Card className="overflow-hidden xl:col-span-4">
      <div className="bg-navy-solid px-6 py-6 text-white sm:px-8">
        <p className="text-[11px] font-semibold tracking-[0.14em] text-white/50 uppercase">
          Schedule
        </p>
        <h2 className="display mt-1.5 text-[28px]">My Travel Calendar</h2>
        <div className="mt-5 flex items-center justify-between">
          <button
            aria-label="Previous month"
            className="flex size-8 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:bg-white/10 hover:text-white"
          >
            <ChevronLeft className="size-4" />
          </button>
          <span className="text-[14px] font-semibold">November 2026</span>
          <button
            aria-label="Next month"
            className="flex size-8 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:bg-white/10 hover:text-white"
          >
            <ChevronRight className="size-4" />
          </button>
        </div>
      </div>
      <div className="px-6 pt-4 pb-6 sm:px-8">
        <div className="grid grid-cols-7 text-center text-[11px] font-semibold tracking-wide text-muted-foreground">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
            <span key={d} className="py-1">
              {d}
            </span>
          ))}
        </div>
        <div className="mt-1 grid grid-cols-7 gap-y-1 text-center">
          {days.map((day) => {
            const today = day === 12;
            const dot = calendarEvents[day];
            return (
              <span key={day} className="relative flex justify-center py-0.5">
                <span
                  className={cn(
                    "flex size-9 cursor-pointer items-center justify-center rounded-full text-[13px] transition-colors",
                    today
                      ? "bg-gold-500 font-semibold text-white"
                      : dot
                        ? "bg-muted font-medium text-foreground hover:bg-gold-50"
                        : "text-foreground hover:bg-muted",
                  )}
                >
                  {day}
                </span>
                {dot ? (
                  <span
                    className={cn(
                      "absolute bottom-0 left-1/2 size-1 -translate-x-1/2 rounded-full",
                      dot === "gold" ? "bg-gold-500" : "bg-sun",
                    )}
                  />
                ) : null}
              </span>
            );
          })}
        </div>
      </div>
    </Card>
  );
}

/* ------------------------------------------- Compliance & destinations band */

function InsightsBand() {
  const total = policyCompliance.reduce((s, d) => s + d.value, 0);
  const max = Math.max(...topDestinations.map((d) => d.count));

  return (
    <section className="relative grid overflow-hidden rounded-3xl bg-navy-solid text-white xl:grid-cols-2">
      <span className="pointer-events-none absolute -top-24 -left-24 size-72 rounded-full border border-white/[0.06]" />
      <span className="pointer-events-none absolute -bottom-32 left-1/3 size-96 rounded-full border border-white/[0.05]" />

      {/* Policy compliance */}
      <div className="relative p-8 sm:p-10">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.14em] text-white/50 uppercase">
              Compliance
            </p>
            <h2 className="display mt-1.5 text-[28px]">Policy Compliance</h2>
          </div>
          <Link
            to="/policies"
            className="group flex shrink-0 items-center gap-1.5 text-[12.5px] font-semibold whitespace-nowrap text-sun transition-colors hover:text-[#E9A95A]"
          >
            View Details
            <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="mt-8 flex items-end gap-4">
          <span className="display text-[88px] leading-[0.85]">92%</span>
          <span className="pb-2 text-[13px] text-white/60">Within Policy</span>
        </div>

        <div className="mt-8 flex h-2.5 w-full gap-1 overflow-hidden rounded-full">
          {policyCompliance.map((d) => (
            <span
              key={d.name}
              className="h-full rounded-full"
              style={{ width: `${(d.value / total) * 100}%`, background: d.color }}
            />
          ))}
        </div>
        <ul className="mt-5 grid grid-cols-3 gap-4">
          {policyCompliance.map((d) => (
            <li key={d.name}>
              <span className="flex items-center gap-2 text-[12px] text-white/60">
                <span className="size-2 rounded-full" style={{ background: d.color }} />
                {d.name}
              </span>
              <span className="display mt-1 block text-[28px] tabular-nums">{d.value}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Top destinations */}
      <div className="relative border-t border-white/10 p-8 sm:p-10 xl:border-t-0 xl:border-l">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.14em] text-white/50 uppercase">
              This Year
            </p>
            <h2 className="display mt-1.5 text-[28px]">Top Destinations</h2>
          </div>
          <button className="group flex shrink-0 items-center gap-1.5 text-[12.5px] font-semibold whitespace-nowrap text-sun transition-colors hover:text-[#E9A95A]">
            View All
            <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>

        <ol className="mt-6 space-y-4">
          {topDestinations.map((d, i) => (
            <li key={d.city} className="flex items-center gap-4">
              <span className="w-6 text-[12px] font-semibold text-white/35 tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
              <img
                src={d.image}
                alt=""
                loading="lazy"
                className="size-9 shrink-0 rounded-full object-cover ring-1 ring-white/15"
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="truncate text-[14px] font-medium">{d.city}</span>
                  <span className="text-[14px] font-semibold tabular-nums">{d.count}</span>
                </div>
                <span className="mt-1.5 block h-1 overflow-hidden rounded-full bg-white/10">
                  <span
                    className={cn("block h-full rounded-full", i === 0 ? "bg-sun" : "bg-[#5FB89C]")}
                    style={{ width: `${(d.count / max) * 100}%` }}
                  />
                </span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* --------------------------------------------------------- Important updates */

function UpdatesStrip() {
  return (
    <section>
      <div className="mb-5 flex items-end justify-between gap-4">
        <div>
          <p className="eyebrow mb-1.5">Announcements</p>
          <h2 className="display text-[28px] text-foreground">Important Updates</h2>
        </div>
        <ViewAllLink to="/notifications" />
      </div>
      <div className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-3">
        {importantUpdates.map((u) => {
          const Icon = updateIcons[u.icon];
          return (
            <article key={u.title} className="flex flex-col gap-4 bg-card p-6">
              <div className="flex items-center justify-between">
                <IconBadge size="sm" tone={u.icon === "doc" ? "sun" : "brand"}>
                  <Icon />
                </IconBadge>
                <span className="text-[11.5px] text-muted-foreground">{u.date}</span>
              </div>
              <div>
                <h3 className="text-[15px] font-semibold text-foreground">{u.title}</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-secondary-foreground">
                  {u.body}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function DashboardPage() {
  return (
    <AppShell>
      <div className="stagger mx-auto flex max-w-[1440px] flex-col gap-6">
        <Welcome />
        <KpiRow />

        <SpendOverview />

        <div className="pt-4">
          <UpcomingTrips />
        </div>

        <div className="grid min-w-0 grid-cols-1 gap-6 pt-4 xl:grid-cols-12">
          <BookingsCard />
          <CalendarCard />
        </div>

        <InsightsBand />

        <div className="pt-4">
          <UpdatesStrip />
        </div>
      </div>
    </AppShell>
  );
}
