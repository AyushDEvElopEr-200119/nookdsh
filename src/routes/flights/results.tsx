import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Briefcase, ChevronDown, Luggage, Plane } from "lucide-react";
import { AirlineLogo } from "@/components/brand/AirlineLogo";
import { AppShell } from "@/components/layout/AppShell";
import { SearchSummary } from "@/components/layout/SearchSummary";
import { fmtLong, fromParam } from "@/components/search/format";
import { airportByCode, defaultTripDates } from "@/components/search/places";
import { Button, Card, Checkbox, RangeSlider, UnderlineTabs } from "@/components/ui/primitives";
import { airlineFilters, flights, stopFilters } from "@/data/travel";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/flights/results")({
  validateSearch: (s: Record<string, unknown>) => ({
    from: typeof s["from"] === "string" ? s["from"] : "MCT",
    to: typeof s["to"] === "string" ? s["to"] : "DXB",
    depart: typeof s["depart"] === "string" ? s["depart"] : undefined,
    ret: typeof s["ret"] === "string" ? s["ret"] : undefined,
    adults: typeof s["adults"] === "number" ? s["adults"] : 1,
    children: typeof s["children"] === "number" ? s["children"] : 0,
    infants: typeof s["infants"] === "number" ? s["infants"] : 0,
    cabin: typeof s["cabin"] === "string" ? s["cabin"] : "Economy",
  }),
  head: () => ({
    meta: [
      { title: "Muscat to Dubai Flights | nook" },
      {
        name: "description",
        content:
          "Compare corporate flights from Muscat (MCT) to Dubai (DXB) on 12 Nov 2026 with fares, baggage and fare rules side by side.",
      },
      { property: "og:title", content: "Muscat to Dubai Flights | nook" },
      {
        property: "og:description",
        content: "Direct MCT to DXB corporate fares from USD 196 per traveller.",
      },
    ],
  }),
  component: FlightResultsPage,
});

function FilterSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-border py-5 first:border-t-0 first:pt-0 last:pb-0">
      <h3 className="mb-4 text-[11px] font-semibold tracking-[0.12em] text-muted-foreground uppercase">
        {title}
      </h3>
      {children}
    </div>
  );
}

function FlightCard({
  flight: base,
  fromCode,
  toCode,
}: {
  flight: (typeof flights)[number];
  fromCode: string;
  toCode: string;
}) {
  const flight = { ...base, departCode: fromCode, arriveCode: toCode };
  const [open, setOpen] = useState(false);
  return (
    <Card className="overflow-hidden hover:border-[#D6D3C9] hover:shadow-card-hover">
      <div className="flex flex-col gap-6 p-6 xl:flex-row xl:items-center">
        <div className="flex min-w-0 flex-1 flex-wrap items-center gap-5">
          <AirlineLogo name={flight.airline} size={48} />
          <div className="w-[104px] shrink-0">
            <p className="text-[14.5px] font-semibold text-foreground">{flight.airline}</p>
            <p className="text-[12.5px] text-muted-foreground">{flight.code}</p>
          </div>

          <div className="flex min-w-[300px] flex-1 items-center gap-5">
            <div>
              <p className="display text-[30px] text-foreground tabular-nums">{flight.depart}</p>
              <p className="mt-0.5 text-[12.5px] font-medium tracking-wide text-secondary-foreground">
                {flight.departCode}
              </p>
            </div>
            <div className="flex min-w-[110px] flex-1 flex-col items-center">
              <span className="text-[12px] text-muted-foreground">{flight.duration}</span>
              <span className="my-1.5 flex w-full items-center gap-1.5">
                <span className="size-1.5 rounded-full border border-[#CFCBBF]" />
                <span className="h-px flex-1 border-t border-dashed border-[#CFCBBF]" />
                <Plane className="size-3.5 rotate-45 text-gold-500" />
                <span className="h-px flex-1 border-t border-dashed border-[#CFCBBF]" />
                <span className="size-1.5 rounded-full bg-[#CFCBBF]" />
              </span>
              <span className="text-[12px] font-medium text-success-text">{flight.stops}</span>
            </div>
            <div className="text-right">
              <p className="display text-[30px] text-foreground tabular-nums">{flight.arrive}</p>
              <p className="mt-0.5 text-[12.5px] font-medium tracking-wide text-secondary-foreground">
                {flight.arriveCode}
              </p>
            </div>
          </div>
        </div>

        <span className="hidden h-16 w-px bg-border xl:block" />

        <div className="flex shrink-0 items-center justify-between gap-5 xl:w-[140px] xl:flex-col xl:items-end">
          <div className="xl:text-right">
            <p className="text-[12px] text-muted-foreground">USD</p>
            <p className="display text-[32px] text-foreground tabular-nums">{flight.price}</p>
            <p className="text-[12px] text-muted-foreground">per traveller</p>
          </div>
          <Link to="/flights/book">
            <Button size="sm" className="w-[120px]">
              Select
            </Button>
          </Link>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border bg-surface-tint px-6 py-3">
        <div className="flex items-center gap-5 text-[12.5px] text-secondary-foreground">
          <span className="flex items-center gap-1.5">
            <Briefcase className="size-3.5 text-muted-foreground" /> {flight.checkedBag}
          </span>
          <span className="flex items-center gap-1.5">
            <Luggage className="size-3.5 text-muted-foreground" /> {flight.cabinBag}
          </span>
        </div>
        <div className="flex items-center gap-5 text-[12.5px] font-semibold">
          <button className="text-gold-500 hover:text-gold-700">Fare Rules</button>
          <button
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            className="flex items-center gap-1 text-gold-500 hover:text-gold-700"
          >
            View Details
            <ChevronDown
              className={cn("size-3.5 transition-transform duration-200", open && "rotate-180")}
            />
          </button>
        </div>
      </div>

      <div
        className={cn(
          "grid overflow-hidden px-6 transition-all duration-200 ease-out",
          open ? "grid-rows-[1fr] pt-4 pb-5 opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="min-h-0 rounded-xl border border-border bg-card p-4 text-[13px] text-secondary-foreground">
          <p className="font-semibold text-foreground">
            {flight.airline} {flight.id} · Economy (Y)
          </p>
          <p className="mt-1">
            {flight.departCode} {flight.depart} → {flight.arriveCode} {flight.arrive} ·{" "}
            {flight.duration} · {flight.stops}
          </p>
          <p className="mt-1">
            Baggage: {flight.checkedBag} check-in + {flight.cabinBag} cabin · Complimentary meal ·
            Seat selection at check-in
          </p>
        </div>
      </div>
    </Card>
  );
}

function FlightResultsPage() {
  const q = Route.useSearch();
  const fromA = airportByCode(q.from);
  const toA = airportByCode(q.to);
  const defaults = defaultTripDates();
  const depart = fromParam(q.depart, defaults.start);
  const ret = q.depart ? fromParam(q.ret, null) : defaults.end;
  const travellers = q.adults + q.children + q.infants;
  const detail = [
    [fmtLong(depart), ret ? fmtLong(ret) : null].filter(Boolean).join(" – "),
    `${travellers} Traveller${travellers > 1 ? "s" : ""}`,
    q.cabin,
  ].join(" | ");
  const [stops, setStops] = useState<string[]>(["Direct"]);
  const [airlines, setAirlines] = useState<string[]>(["Oman Air"]);
  const [depTime, setDepTime] = useState<[number, number]>([0, 24]);
  const [arrTime, setArrTime] = useState<[number, number]>([0, 24]);
  const [tab, setTab] = useState("recommended");

  const toggle = (list: string[], set: (v: string[]) => void, name: string) =>
    set(list.includes(name) ? list.filter((n) => n !== name) : [...list, name]);

  const clearAll = () => {
    setStops([]);
    setAirlines([]);
    setDepTime([0, 24]);
    setArrTime([0, 24]);
  };

  const shown = flights.filter((f) => airlines.length === 0 || airlines.includes(f.airline));

  return (
    <AppShell user={{ initials: "RP", name: "Richard" }}>
      <div className="stagger mx-auto max-w-[1440px]">
        <SearchSummary
          icon={Plane}
          from={`${fromA?.city ?? q.from} (${q.from})`}
          to={`${toA?.city ?? q.to} (${q.to})`}
          detail={detail}
          modifyTo="/flights"
        />

        <div className="mt-10 flex flex-col gap-8 lg:flex-row">
          <aside className="h-fit shrink-0 lg:sticky lg:top-[92px] lg:w-[264px]">
            <Card className="p-6">
              <div className="mb-6 flex items-center justify-between">
                <h2 className="display text-[22px]">Filter Results</h2>
                <button
                  onClick={clearAll}
                  className="text-[12.5px] font-semibold text-gold-500 hover:text-gold-700"
                >
                  Clear All
                </button>
              </div>

              <FilterSection title="Stops">
                <ul className="space-y-3">
                  {stopFilters.map((s) => (
                    <li key={s.name} className="flex items-center justify-between gap-2">
                      <Checkbox
                        checked={stops.includes(s.name)}
                        onChange={() => toggle(stops, setStops, s.name)}
                        label={s.name}
                      />
                      <span className="text-[12.5px] text-muted-foreground tabular-nums">
                        USD {s.price}
                      </span>
                    </li>
                  ))}
                </ul>
              </FilterSection>

              <FilterSection title={`Departure Time (${q.from})`}>
                <RangeSlider label="Departure time" value={depTime} onChange={setDepTime} />
                <p className="mt-2.5 text-[12.5px] text-secondary-foreground tabular-nums">
                  {String(depTime[0]).padStart(2, "0")}:00 – {String(depTime[1]).padStart(2, "0")}
                  :00
                </p>
              </FilterSection>

              <FilterSection title={`Arrival Time (${q.to})`}>
                <RangeSlider label="Arrival time" value={arrTime} onChange={setArrTime} />
                <p className="mt-2.5 text-[12.5px] text-secondary-foreground tabular-nums">
                  {String(arrTime[0]).padStart(2, "0")}:00 – {String(arrTime[1]).padStart(2, "0")}
                  :00
                </p>
              </FilterSection>

              <FilterSection title="Airlines">
                <ul className="space-y-3">
                  {airlineFilters.map((a) => (
                    <li key={a.name} className="flex items-center justify-between gap-2">
                      <Checkbox
                        checked={airlines.includes(a.name)}
                        onChange={() => toggle(airlines, setAirlines, a.name)}
                        label={a.name}
                      />
                      <span className="text-[12.5px] text-muted-foreground tabular-nums">
                        USD {a.price}
                      </span>
                    </li>
                  ))}
                </ul>
                <button className="mt-4 text-[12.5px] font-semibold text-gold-500 hover:text-gold-700">
                  Show more
                </button>
              </FilterSection>
            </Card>
          </aside>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <UnderlineTabs
                value={tab}
                onChange={setTab}
                options={[
                  { value: "recommended", label: "Recommended (42)" },
                  { value: "lowest", label: "Lowest Price (38)" },
                  { value: "shortest", label: "Shortest Duration (15)" },
                ]}
              />
              <div className="flex items-center gap-3 pb-2">
                <span className="text-[13px] text-secondary-foreground">Sort by</span>
                <span className="relative">
                  <select
                    aria-label="Sort by"
                    className="h-9 appearance-none rounded-full border border-border bg-card pr-9 pl-4 text-[13px] outline-none focus:border-gold-500"
                  >
                    <option>Recommended</option>
                    <option>Price (low to high)</option>
                    <option>Duration</option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute top-1/2 right-3 size-3.5 -translate-y-1/2 text-muted-foreground" />
                </span>
              </div>
            </div>

            <div className="mt-6 space-y-4">
              {shown.length ? (
                shown.map((f) => (
                  <FlightCard key={f.id} flight={f} fromCode={q.from} toCode={q.to} />
                ))
              ) : (
                <Card className="p-12 text-center">
                  <p className="display text-[24px]">No flights match your filters</p>
                  <Button variant="link" className="mt-2" onClick={clearAll}>
                    Clear All
                  </Button>
                </Card>
              )}
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
