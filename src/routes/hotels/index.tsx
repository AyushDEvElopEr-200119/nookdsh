import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { differenceInCalendarDays } from "date-fns";
import {
  AlertCircle,
  ArrowRight,
  CalendarDays,
  ChevronDown,
  Info,
  LocateFixed,
  MapPin,
  User,
  X,
} from "lucide-react";
import hotelRoom from "@/assets/hotel-room.jpg";
import { SearchShell } from "@/components/layout/SearchShell";
import { fmtLong, toParam } from "@/components/search/format";
import {
  ChoiceChips,
  Counter,
  LocationPicker,
  PickerField,
  RangeCalendar,
  type DateRange,
} from "@/components/search/pickers";
import { cityById, cityOptions, defaultTripDates } from "@/components/search/places";
import { Button, Checkbox, PillTabs } from "@/components/ui/primitives";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/hotels/")({
  head: () => ({
    meta: [
      { title: "Hotel Search | nook" },
      {
        name: "description",
        content:
          "Find company-preferred hotels with negotiated corporate rates, free cancellation and in-policy stays worldwide.",
      },
      { property: "og:title", content: "Hotel Search | nook" },
      {
        property: "og:description",
        content: "Better stays, higher productivity for every business trip.",
      },
    ],
  }),
  component: HotelSearchPage,
});

const STAR_OPTIONS = ["Any", "3 Stars", "4 Stars", "5 Stars"] as const;
const PRICE_OPTIONS = ["Any price", "Under USD 150", "Under USD 300", "Under USD 500"] as const;
type Panel = "dest" | "checkin" | "checkout" | "guests" | null;

function HotelSearchPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState("city");
  const [business, setBusiness] = useState(false);
  const [preferred, setPreferred] = useState(true);
  const [inPolicy, setInPolicy] = useState(true);

  const [cityId, setCityId] = useState<string | null>("dubai");
  const [dates, setDates] = useState<DateRange>(defaultTripDates);
  const [rooms, setRooms] = useState(1);
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [advanced, setAdvanced] = useState(false);
  const [stars, setStars] = useState<(typeof STAR_OPTIONS)[number]>("Any");
  const [price, setPrice] = useState<(typeof PRICE_OPTIONS)[number]>("Any price");

  const [panel, setPanel] = useState<Panel>(null);
  const [error, setError] = useState<string | null>(null);

  const city = cityId ? cityById(cityId) : undefined;
  const nearMe = mode === "near";
  const guests = adults + children;
  const nights = dates.start && dates.end ? differenceInCalendarDays(dates.end, dates.start) : 0;

  const openPanel = (p: Panel) => (open: boolean) => {
    setError(null);
    setPanel(open ? p : null);
  };

  const search = () => {
    if (!nearMe && !city) {
      setError("Choose a destination to search hotels.");
      return setPanel("dest");
    }
    if (!dates.start) return setPanel("checkin");
    if (!dates.end) return setPanel("checkout");
    navigate({
      to: "/hotels/results",
      search: {
        city: nearMe ? "near" : (cityId ?? undefined),
        checkin: toParam(dates.start),
        checkout: toParam(dates.end),
        rooms,
        adults,
        children,
        stars: stars === "Any" ? undefined : Number(stars[0]),
      },
    });
  };

  const datePicker = (focus: "start" | "end") => (
    <RangeCalendar
      mode="range"
      focus={focus}
      startLabel="Check-in"
      endLabel="Check-out"
      value={dates}
      onChange={setDates}
      onComplete={() => setPanel("guests")}
      footer={
        <p className="text-[12.5px] text-secondary-foreground">
          {nights > 0 ? (
            <>
              <span className="font-semibold text-foreground">
                {nights} night{nights > 1 ? "s" : ""}
              </span>{" "}
              · Free cancellation on most corporate rates
            </>
          ) : (
            "Select your check-out date"
          )}
        </p>
      }
    />
  );

  return (
    <SearchShell
      tab="hotel"
      user={{ initials: "AZ", name: "Azim" }}
      image={hotelRoom}
      kicker="Business Travel"
      headline="Made Simple"
      tagline="Better Stays. Higher Productivity."
      benefits={[
        { icon: "policy", title: "Policy Compliant Stays", sub: "Stay within company policy" },
        { icon: "fare", title: "Exclusive Corporate Rates", sub: "Negotiated hotel rates" },
        {
          icon: "flex",
          title: "Flexible Booking Options",
          sub: "Free cancellation where available",
        },
        { icon: "support", title: "24/7 Travel Support", sub: "We're here for you" },
      ]}
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <PillTabs
          style="outline"
          value={mode}
          onChange={(m) => {
            setMode(m);
            setError(null);
          }}
          options={[
            { value: "city", label: "City Search" },
            { value: "near", label: "Near Me" },
            { value: "multi", label: "Multiple Cities" },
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
          "mt-6 grid min-w-0 grid-cols-1 gap-px overflow-hidden rounded-2xl border bg-border transition-colors sm:grid-cols-2 xl:grid-cols-4 [&>*]:bg-card",
          error ? "border-destructive/50" : "border-border",
        )}
      >
        <PickerField
          label="Destination"
          icon={nearMe ? <LocateFixed /> : <MapPin />}
          value={nearMe ? "Near Me" : city?.label}
          sub={nearMe ? "Using your current location" : undefined}
          placeholder="Where are you going?"
          open={panel === "dest"}
          onOpenChange={openPanel("dest")}
          trailing={
            city && !nearMe ? (
              <span
                role="button"
                tabIndex={0}
                aria-label="Clear destination"
                onClick={(e) => {
                  e.stopPropagation();
                  setCityId(null);
                  setPanel("dest");
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.stopPropagation();
                    setCityId(null);
                  }
                }}
                className="flex size-6 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                <X className="size-3.5" />
              </span>
            ) : null
          }
        >
          <LocationPicker
            heading="Popular destinations"
            placeholder="Search city or area"
            icon={<MapPin />}
            options={cityOptions}
            selectedId={cityId ?? undefined}
            onSelect={(o) => {
              setCityId(o.id);
              if (nearMe) setMode("city");
              setError(null);
              setPanel("checkin");
            }}
          />
        </PickerField>

        <PickerField
          label="Check-in"
          icon={<CalendarDays />}
          value={fmtLong(dates.start)}
          placeholder="Add date"
          open={panel === "checkin"}
          onOpenChange={openPanel("checkin")}
        >
          {datePicker("start")}
        </PickerField>

        <PickerField
          label="Check-out"
          icon={<CalendarDays />}
          value={fmtLong(dates.end)}
          sub={nights > 0 ? `${nights} night${nights > 1 ? "s" : ""}` : undefined}
          placeholder="Add date"
          open={panel === "checkout"}
          onOpenChange={openPanel("checkout")}
        >
          {datePicker("end")}
        </PickerField>

        <PickerField
          label="Rooms & Guests"
          icon={<User />}
          value={`${rooms} Room${rooms > 1 ? "s" : ""}, ${guests} Guest${guests > 1 ? "s" : ""}`}
          align="end"
          trailing={
            <ChevronDown className="size-4 shrink-0 text-secondary-foreground transition-transform duration-300 group-data-[state=open]:rotate-180" />
          }
          open={panel === "guests"}
          onOpenChange={openPanel("guests")}
        >
          <div className="w-[min(360px,calc(100vw-32px))] p-6">
            <p className="eyebrow">Rooms &amp; Guests</p>
            <div className="mt-1 divide-y divide-border">
              <Counter
                label="Rooms"
                value={rooms}
                min={1}
                max={5}
                onChange={(n) => {
                  setRooms(n);
                  if (adults < n) setAdults(n);
                }}
              />
              <Counter
                label="Adults"
                sub="At least one per room"
                value={adults}
                min={rooms}
                max={10}
                onChange={setAdults}
              />
              <Counter
                label="Children"
                sub="0 – 17 years"
                value={children}
                min={0}
                max={6}
                onChange={setChildren}
              />
            </div>
            <Button className="mt-6 w-full" onClick={() => setPanel(null)}>
              Done
            </Button>
          </div>
        </PickerField>
      </div>

      {error ? (
        <p className="mt-3 flex animate-in items-center gap-2 text-[13px] text-destructive fade-in slide-in-from-top-1">
          <AlertCircle className="size-4" /> {error}
        </p>
      ) : null}

      <div
        className={cn(
          "grid transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
          advanced ? "mt-6 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
        inert={!advanced}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="grid gap-6 rounded-2xl border border-border bg-surface-tint p-5 sm:grid-cols-2">
            <div>
              <p className="eyebrow mb-3">Star Rating</p>
              <ChoiceChips options={STAR_OPTIONS} value={stars} onChange={setStars} />
            </div>
            <div>
              <p className="eyebrow mb-3">Price per night</p>
              <ChoiceChips options={PRICE_OPTIONS} value={price} onChange={setPrice} />
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-5">
        <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
          <Checkbox checked={business} onChange={setBusiness} label="Business trip" />
          <Checkbox checked={preferred} onChange={setPreferred} label="Company preferred hotels" />
          <Checkbox checked={inPolicy} onChange={setInPolicy} label="Show hotels within policy" />
        </div>
        <div className="flex w-full flex-wrap items-center justify-end gap-5 sm:w-auto">
          <button
            type="button"
            onClick={() => setAdvanced((a) => !a)}
            aria-expanded={advanced}
            className="flex items-center gap-1.5 text-[13.5px] font-semibold text-gold-500 hover:text-gold-700"
          >
            Advanced Search
            <ChevronDown
              className={cn("size-4 transition-transform duration-300", advanced && "rotate-180")}
            />
          </button>
          <Button
            size="lg"
            className="w-full sm:w-[260px]"
            icon={<ArrowRight className="size-5" />}
            onClick={search}
          >
            Search Hotels
          </Button>
        </div>
      </div>
    </SearchShell>
  );
}
