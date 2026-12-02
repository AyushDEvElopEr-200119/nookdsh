import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  Building2,
  ChevronDown,
  Dumbbell,
  Heart,
  MapPin,
  Presentation,
  ShipWheel,
  Utensils,
  Wifi,
} from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { SearchSummary } from "@/components/layout/SearchSummary";
import { fmtLong, fromParam } from "@/components/search/format";
import { cityById, defaultTripDates } from "@/components/search/places";
import {
  Button,
  Card,
  Checkbox,
  Chip,
  PolicyBadge,
  RangeSlider,
  Stars,
  UnderlineTabs,
} from "@/components/ui/primitives";
import { amenityFilters, hotelPolicyFilters, hotels, starFilters } from "@/data/travel";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/hotels/results")({
  validateSearch: (s: Record<string, unknown>) => ({
    city: typeof s["city"] === "string" ? s["city"] : undefined,
    checkin: typeof s["checkin"] === "string" ? s["checkin"] : undefined,
    checkout: typeof s["checkout"] === "string" ? s["checkout"] : undefined,
    rooms: typeof s["rooms"] === "number" ? s["rooms"] : 1,
    adults: typeof s["adults"] === "number" ? s["adults"] : 1,
    children: typeof s["children"] === "number" ? s["children"] : 0,
    stars: typeof s["stars"] === "number" ? s["stars"] : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Dubai Hotels | nook" },
      {
        name: "description",
        content:
          "Company-preferred Dubai hotels for 12–15 Nov 2026 with nightly corporate rates, policy badges and amenities.",
      },
      { property: "og:title", content: "Dubai Hotels | nook" },
      {
        property: "og:description",
        content: "In-policy Dubai stays from USD 75 per night.",
      },
    ],
  }),
  component: HotelResultsPage,
});

const amenityIcons: Record<string, typeof Wifi> = {
  "Free Wi-Fi": Wifi,
  "Breakfast Included": Utensils,
  "Airport Shuttle": ShipWheel,
  "Meeting Facilities": Presentation,
  Gym: Dumbbell,
};

function FilterSection({
  title,
  suffix,
  children,
}: {
  title: string;
  suffix?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border-t border-border py-5 first:border-t-0 first:pt-0 last:pb-0">
      <h3 className="mb-4 text-[11px] font-semibold tracking-[0.12em] text-muted-foreground uppercase">
        {title}
        {suffix ? <span className="font-medium normal-case tracking-normal"> {suffix}</span> : null}
      </h3>
      {children}
    </div>
  );
}

function HotelCard({ hotel }: { hotel: (typeof hotels)[number] }) {
  const [fav, setFav] = useState(false);
  return (
    <Card className="group flex flex-col overflow-hidden hover:border-[#D6D3C9] hover:shadow-card-hover sm:flex-row">
      <div className="relative shrink-0 overflow-hidden">
        <img
          src={hotel.image}
          alt={hotel.name}
          loading="lazy"
          className="h-[200px] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] sm:h-full sm:min-h-[184px] sm:w-[280px]"
        />
        <span className="absolute top-3 left-3">
          <PolicyBadge kind={hotel.policy} />
        </span>
        <button
          onClick={() => setFav((f) => !f)}
          aria-label={fav ? "Remove from favourites" : "Add to favourites"}
          className="absolute top-3 right-3 flex size-9 items-center justify-center rounded-full bg-white/90 backdrop-blur transition-colors hover:bg-white"
        >
          <Heart
            className={cn(
              "size-4 transition-colors",
              fav ? "fill-destructive text-destructive" : "text-foreground",
            )}
          />
        </button>
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-center gap-3 p-6">
        <Stars count={hotel.stars} />
        <h3 className="display text-[26px] text-foreground">{hotel.name}</h3>
        <p className="flex items-center gap-1.5 text-[13px] text-secondary-foreground">
          <MapPin className="size-3.5" />
          {hotel.area}, {hotel.city}
        </p>
        <div className="mt-1 flex flex-wrap gap-2">
          {hotel.amenities.map((a) => (
            <Chip key={a}>{a}</Chip>
          ))}
        </div>
      </div>

      <div className="flex shrink-0 items-center justify-between gap-4 border-t border-border p-6 sm:w-[200px] sm:flex-col sm:items-end sm:justify-center sm:border-t-0 sm:border-l">
        <div className="sm:text-right">
          <p className="text-[12px] text-muted-foreground">USD</p>
          <p className="display text-[34px] text-foreground tabular-nums">{hotel.price}</p>
          <p className="text-[12px] text-muted-foreground">per night</p>
        </div>
        <Link to="/hotels/book">
          <Button size="sm" className="w-[140px]">
            Select Room
          </Button>
        </Link>
      </div>
    </Card>
  );
}

function HotelResultsPage() {
  const q = Route.useSearch();
  const defaults = defaultTripDates();
  const checkin = fromParam(q.checkin, defaults.start);
  const checkout = fromParam(q.checkout, defaults.end);
  const guests = q.adults + q.children;
  const place =
    q.city === "near"
      ? "Hotels Near Me"
      : (cityById(q.city)?.label ?? "Dubai, United Arab Emirates");
  const detail = [
    "Hotel Search",
    `${fmtLong(checkin)} – ${fmtLong(checkout)}`,
    `${q.rooms} Room${q.rooms > 1 ? "s" : ""}, ${guests} Guest${guests > 1 ? "s" : ""}`,
  ].join(" · ");
  const [policies, setPolicies] = useState<string[]>(["within"]);
  const [stars, setStars] = useState<number[]>([q.stars ?? 5]);
  const [price, setPrice] = useState<[number, number]>([0, 500]);
  const [tab, setTab] = useState("all");

  return (
    <AppShell user={{ initials: "AZ", name: "Azim" }}>
      <div className="stagger mx-auto max-w-[1440px]">
        <SearchSummary icon={MapPin} from={place} detail={detail} modifyTo="/hotels" />

        <div className="mt-10 flex flex-col gap-8 lg:flex-row">
          <aside className="h-fit shrink-0 lg:sticky lg:top-[92px] lg:w-[264px]">
            <Card className="p-6">
              <div className="mb-6 flex items-center justify-between">
                <h2 className="display text-[22px]">Filter Results</h2>
                <button
                  onClick={() => {
                    setPolicies([]);
                    setStars([]);
                    setPrice([0, 500]);
                  }}
                  className="text-[12.5px] font-semibold text-gold-500 hover:text-gold-700"
                >
                  Clear All
                </button>
              </div>

              <FilterSection title="Company Policy">
                <ul className="space-y-3">
                  {hotelPolicyFilters.map((p) => (
                    <li key={p.id} className="flex items-center justify-between gap-2">
                      <Checkbox
                        checked={policies.includes(p.id)}
                        onChange={() =>
                          setPolicies(
                            policies.includes(p.id)
                              ? policies.filter((n) => n !== p.id)
                              : [...policies, p.id],
                          )
                        }
                        label={p.label}
                      />
                      <span className="text-[12.5px] text-muted-foreground tabular-nums">
                        {p.count}
                      </span>
                    </li>
                  ))}
                </ul>
              </FilterSection>

              <FilterSection title="Price Range" suffix="(USD per night)">
                <p className="text-[13px] text-foreground tabular-nums">
                  USD {price[0]} – USD {price[1]}
                </p>
                <RangeSlider
                  label="Price per night"
                  min={0}
                  max={500}
                  value={price}
                  onChange={setPrice}
                />
              </FilterSection>

              <FilterSection title="Star Rating">
                <ul className="space-y-3">
                  {starFilters.map((s) => (
                    <li key={s.stars} className="flex items-center justify-between gap-2">
                      <Checkbox
                        checked={stars.includes(s.stars)}
                        onChange={() =>
                          setStars(
                            stars.includes(s.stars)
                              ? stars.filter((n) => n !== s.stars)
                              : [...stars, s.stars],
                          )
                        }
                        label={<Stars count={s.stars} />}
                      />
                      <span className="text-[12.5px] text-muted-foreground tabular-nums">
                        {s.count}
                      </span>
                    </li>
                  ))}
                </ul>
              </FilterSection>

              <FilterSection title="Amenities">
                <ul className="space-y-3">
                  {amenityFilters.map((a) => {
                    const Icon = amenityIcons[a.name] ?? Building2;
                    return (
                      <li
                        key={a.name}
                        className="flex items-center justify-between gap-2 text-[13.5px] text-foreground"
                      >
                        <span className="flex items-center gap-2.5">
                          <Icon className="size-4 text-muted-foreground" />
                          {a.name}
                        </span>
                        <span className="text-[12.5px] text-muted-foreground tabular-nums">
                          {a.count}
                        </span>
                      </li>
                    );
                  })}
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
                  { value: "all", label: "All Hotels (312)" },
                  { value: "preferred", label: "Company Preferred (48)" },
                  { value: "near", label: "Near Me (52)" },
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
                    <option>Star rating</option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute top-1/2 right-3 size-3.5 -translate-y-1/2 text-muted-foreground" />
                </span>
              </div>
            </div>

            <div className="mt-6 space-y-4">
              {hotels.map((h) => (
                <HotelCard key={h.id} hotel={h} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
