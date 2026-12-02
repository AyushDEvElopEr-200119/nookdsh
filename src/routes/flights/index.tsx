import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import {
  AlertCircle,
  ArrowLeftRight,
  ArrowRight,
  CalendarDays,
  ChevronDown,
  Info,
  PlaneLanding,
  PlaneTakeoff,
  Plus,
  User,
} from "lucide-react";
import skyClouds from "@/assets/sky-clouds.jpg";
import { fmtLong, toParam } from "@/components/search/format";
import { SearchShell } from "@/components/layout/SearchShell";
import {
  ChoiceChips,
  Counter,
  LocationPicker,
  PickerField,
  RangeCalendar,
  type DateRange,
} from "@/components/search/pickers";
import {
  airportByCode,
  airportOptions,
  airports,
  defaultTripDates,
} from "@/components/search/places";
import { Button, Checkbox, PillTabs } from "@/components/ui/primitives";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/flights/")({
  head: () => ({
    meta: [
      { title: "Flight Search | nook" },
      {
        name: "description",
        content:
          "Search corporate flights with negotiated fares, policy checks and flexible booking between Muscat, Dubai and beyond.",
      },
      { property: "og:title", content: "Flight Search | nook" },
      {
        property: "og:description",
        content: "Business travel made simple: better choices, greater control.",
      },
    ],
  }),
  component: FlightSearchPage,
});

const CABINS = ["Economy", "Premium Economy", "Business", "First"] as const;
type Cabin = (typeof CABINS)[number];
type Panel = "from" | "to" | "depart" | "return" | "travellers" | null;

function FlightSearchPage() {
  const navigate = useNavigate();
  const [trip, setTrip] = useState("one-way");
  const [direct, setDirect] = useState(false);
  const [corporate, setCorporate] = useState(true);
  const [nearby, setNearby] = useState(false);

  const [fromCode, setFromCode] = useState("MCT");
  const [toCode, setToCode] = useState("DXB");
  const [spin, setSpin] = useState(0);
  const [dates, setDates] = useState<DateRange>(defaultTripDates);
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [infants, setInfants] = useState(0);
  const [cabin, setCabin] = useState<Cabin>("Economy");

  const [panel, setPanel] = useState<Panel>(null);
  const [error, setError] = useState<string | null>(null);

  const oneWay = trip === "one-way";
  const from = airportByCode(fromCode) ?? airports[0]!;
  const to = airportByCode(toCode) ?? airports[1]!;
  const travellers = adults + children + infants;

  const openPanel = (p: Panel) => (open: boolean) => {
    setError(null);
    setPanel(open ? p : null);
  };

  const swap = () => {
    setFromCode(toCode);
    setToCode(fromCode);
    setSpin((s) => s + 180);
  };

  const search = () => {
    if (fromCode === toCode) return setError("Origin and destination can't be the same airport.");
    if (!dates.start) return setPanel("depart");
    if (!oneWay && !dates.end) return setPanel("return");
    navigate({
      to: "/flights/results",
      search: {
        from: fromCode,
        to: toCode,
        depart: toParam(dates.start),
        ret: oneWay ? undefined : toParam(dates.end),
        adults,
        children,
        infants,
        cabin,
      },
    });
  };

  return (
    <SearchShell
      tab="flight"
      user={{ initials: "RP", name: "Richard" }}
      image={skyClouds}
      kicker="Business Travel"
      headline="Made Simple"
      tagline="Better Choices. Greater Control."
      benefits={[
        { icon: "policy", title: "Policy Compliant Travel", sub: "Stay within company policy" },
        { icon: "fare", title: "Best Corporate Fares", sub: "Exclusive negotiated rates" },
        { icon: "flex", title: "Flexible Booking", sub: "Free changes where allowed" },
        { icon: "support", title: "24/7 Support", sub: "We're here for you" },
      ]}
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <PillTabs
          style="outline"
          value={trip}
          onChange={(t) => {
            setTrip(t);
            if (t !== "one-way" && !dates.end) setPanel("return");
          }}
          options={[
            { value: "one-way", label: "One Way" },
            { value: "round", label: "Round Trip" },
            { value: "multi", label: "Multi City" },
          ]}
        />
        <Link
          to="/policies"
          className="flex items-center gap-2 text-[13.5px] font-medium text-secondary-foreground hover:text-gold-700"
        >
          Travel Policy <Info className="size-4" />
        </Link>
      </div>

      <div
        className={cn(
          "mt-6 grid gap-px overflow-hidden rounded-2xl border bg-border transition-colors xl:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]",
          error ? "border-destructive/50" : "border-border",
        )}
      >
        {/* Route */}
        <div className="relative grid gap-px bg-border sm:grid-cols-2">
          <PickerField
            className="bg-card"
            label="From"
            icon={<PlaneTakeoff />}
            value={`${from.city} (${from.code})`}
            sub={from.name}
            open={panel === "from"}
            onOpenChange={openPanel("from")}
          >
            <LocationPicker
              heading="Popular airports"
              placeholder="Search city or airport"
              icon={<PlaneTakeoff />}
              options={airportOptions}
              selectedId={fromCode}
              onSelect={(o) => {
                if (o.id === toCode) setToCode(fromCode);
                setFromCode(o.id);
                setPanel("to");
              }}
            />
          </PickerField>

          <button
            type="button"
            onClick={swap}
            aria-label="Swap origin and destination"
            className="absolute top-1/2 right-5 z-10 flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-card text-gold-500 shadow-sm transition-[border-color,box-shadow] hover:border-gold-500 hover:shadow-md sm:right-auto sm:left-1/2 sm:-translate-x-1/2"
          >
            <ArrowLeftRight
              className="size-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ transform: `rotate(${spin}deg)` }}
            />
          </button>

          <PickerField
            className="bg-card sm:pl-9"
            label="To"
            icon={<PlaneLanding />}
            value={`${to.city} (${to.code})`}
            sub={to.name}
            open={panel === "to"}
            onOpenChange={openPanel("to")}
          >
            <LocationPicker
              heading="Popular airports"
              placeholder="Search city or airport"
              icon={<PlaneLanding />}
              options={airportOptions}
              selectedId={toCode}
              onSelect={(o) => {
                if (o.id === fromCode) setFromCode(toCode);
                setToCode(o.id);
                setPanel("depart");
              }}
            />
          </PickerField>
        </div>

        {/* Dates & travellers */}
        <div className="grid gap-px bg-border sm:grid-cols-3">
          <PickerField
            className="bg-card"
            label="Departure"
            icon={<CalendarDays />}
            value={fmtLong(dates.start)}
            placeholder="Add date"
            open={panel === "depart"}
            onOpenChange={openPanel("depart")}
          >
            <RangeCalendar
              mode={oneWay ? "single" : "range"}
              value={dates}
              onChange={(next) =>
                setDates(
                  oneWay
                    ? {
                        start: next.start,
                        end: dates.end && next.start && dates.end > next.start ? dates.end : null,
                      }
                    : next,
                )
              }
              onComplete={() => setPanel(oneWay ? "travellers" : null)}
              footer={
                oneWay ? (
                  <button
                    type="button"
                    onClick={() => {
                      setTrip("round");
                      setPanel("return");
                    }}
                    className="flex items-center gap-1.5 text-[13px] font-semibold text-gold-500 hover:text-gold-700"
                  >
                    <Plus className="size-3.5" /> Add a return flight
                  </button>
                ) : undefined
              }
            />
          </PickerField>

          <PickerField
            className="bg-card"
            label="Return"
            icon={<CalendarDays />}
            value={oneWay ? "" : fmtLong(dates.end)}
            placeholder={oneWay ? "Add return" : "Add date"}
            muted={oneWay}
            sub={oneWay ? "Book round trip to save" : undefined}
            open={panel === "return"}
            onOpenChange={(open) => {
              if (open && oneWay) setTrip("round");
              openPanel("return")(open);
            }}
          >
            <RangeCalendar
              mode="range"
              focus="end"
              value={dates}
              onChange={setDates}
              onComplete={() => setPanel("travellers")}
            />
          </PickerField>

          <PickerField
            className="bg-card"
            label="Travellers & Class"
            icon={<User />}
            value={`${travellers} Traveller${travellers > 1 ? "s" : ""}`}
            sub={cabin}
            align="end"
            trailing={
              <ChevronDown className="size-4 shrink-0 text-secondary-foreground transition-transform duration-300 group-data-[state=open]:rotate-180" />
            }
            open={panel === "travellers"}
            onOpenChange={openPanel("travellers")}
          >
            <div className="w-[min(360px,calc(100vw-32px))] p-6">
              <p className="eyebrow">Travellers</p>
              <div className="mt-1 divide-y divide-border">
                <Counter
                  label="Adults"
                  sub="12 years and above"
                  value={adults}
                  min={1}
                  max={9}
                  onChange={(n) => {
                    setAdults(n);
                    if (infants > n) setInfants(n);
                  }}
                />
                <Counter
                  label="Children"
                  sub="2 – 11 years"
                  value={children}
                  min={0}
                  max={8}
                  onChange={setChildren}
                />
                <Counter
                  label="Infants"
                  sub="Under 2, on lap"
                  value={infants}
                  min={0}
                  max={adults}
                  onChange={setInfants}
                />
              </div>
              <p className="eyebrow mt-5 mb-3">Cabin Class</p>
              <ChoiceChips options={CABINS} value={cabin} onChange={setCabin} />
              <Button className="mt-6 w-full" onClick={() => setPanel(null)}>
                Done
              </Button>
            </div>
          </PickerField>
        </div>
      </div>

      {error ? (
        <p className="mt-3 flex animate-in items-center gap-2 text-[13px] text-destructive fade-in slide-in-from-top-1">
          <AlertCircle className="size-4" /> {error}
        </p>
      ) : null}

      <div className="mt-6 flex flex-wrap items-center justify-between gap-5">
        <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
          <Checkbox checked={direct} onChange={setDirect} label="Direct flights only" />
          <Checkbox checked={corporate} onChange={setCorporate} label="Show corporate fares only" />
          <Checkbox checked={nearby} onChange={setNearby} label="Include nearby airports" />
        </div>
        <Button
          size="lg"
          className="w-full sm:w-[260px]"
          icon={<ArrowRight className="size-5" />}
          onClick={search}
        >
          Search Flights
        </Button>
      </div>
    </SearchShell>
  );
}
