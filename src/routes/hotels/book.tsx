import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowRight,
  BedDouble,
  CheckCircle2,
  Image as ImageIcon,
  Info,
  MapPin,
  Maximize,
  Users,
  Wifi,
} from "lucide-react";
import roomCityView from "@/assets/room-city-view.jpg";
import { AppShell } from "@/components/layout/AppShell";
import { Stepper } from "@/components/layout/Stepper";
import {
  Button,
  Card,
  Checkbox,
  Field,
  FormInput,
  Radio,
  Select,
  Stars,
} from "@/components/ui/primitives";
import { hotels } from "@/data/travel";

export const Route = createFileRoute("/hotels/book")({
  head: () => ({
    meta: [
      { title: "Hotel Booking — Rove Downtown Dubai | nook" },
      {
        name: "description",
        content:
          "Confirm your Rove Downtown Dubai stay for 12–15 Nov 2026: room, traveller details, payment method and USD 282.90 total.",
      },
      { property: "og:title", content: "Hotel Booking | nook" },
      {
        property: "og:description",
        content: "Three nights in Downtown Dubai, within company travel policy.",
      },
    ],
  }),
  component: HotelBookPage,
});

const rove = hotels[0]!;

function SectionTitle({
  n,
  children,
  action,
}: {
  n: string;
  children: React.ReactNode;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-6 flex items-center justify-between gap-3">
      <h2 className="flex items-center gap-3">
        <span className="text-[12px] font-semibold tracking-[0.12em] text-sun">{n}</span>
        <span className="display text-[26px] text-foreground">{children}</span>
      </h2>
      {action}
    </div>
  );
}

function HotelBookPage() {
  const [payment, setPayment] = useState("company");
  const [saveFf, setSaveFf] = useState(false);
  const [form, setForm] = useState({
    title: "Mr",
    first: "Azim",
    last: "Robario",
    email: "azim.robario@company.com",
    code: "+968",
    mobile: "9876 5432",
    nationality: "India",
    ffAirline: "Oman Air - WY",
    ffNumber: "1234567890",
  });

  return (
    <AppShell user={{ initials: "AZ", name: "Azim" }}>
      <div className="stagger mx-auto max-w-[1440px]">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-border pb-6">
          <div>
            <p className="eyebrow mb-3">Hotel Booking</p>
            <h1 className="text-[40px] leading-tight text-foreground">{rove.name}</h1>
          </div>
          <Stepper
            current={1}
            steps={["Hotel Details", "Room & Add-ons", "Traveller Details", "Review & Pay"]}
          />
        </div>

        <div className="mt-8 flex flex-col gap-8 xl:flex-row">
          <div className="min-w-0 flex-1 space-y-6">
            <Card className="p-6 sm:p-8">
              <SectionTitle
                n="01"
                action={
                  <button className="text-[13px] font-semibold text-gold-500 hover:text-gold-700">
                    Change Hotel
                  </button>
                }
              >
                Selected Hotel &amp; Room
              </SectionTitle>

              <div className="overflow-hidden rounded-2xl border border-border">
                <div className="flex flex-col sm:flex-row">
                  <img
                    src={rove.image}
                    alt={rove.name}
                    loading="lazy"
                    className="h-[180px] w-full shrink-0 object-cover sm:h-auto sm:w-[220px]"
                  />
                  <div className="flex-1 p-5">
                    <Stars count={rove.stars} />
                    <p className="display mt-2 text-[24px]">{rove.name}</p>
                    <p className="mt-1 flex items-center gap-1.5 text-[13px] text-secondary-foreground">
                      <MapPin className="size-3.5" /> Downtown Dubai, Dubai
                    </p>
                    <div className="mt-5 grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-border bg-border">
                      {[
                        ["Check-in", "Tue, 12 Nov 2026", "from 3:00 PM"],
                        ["Check-out", "Fri, 15 Nov 2026", "till 12:00 PM"],
                        ["Nights", "3 Nights", ""],
                      ].map(([label, value, sub]) => (
                        <div key={label} className="bg-card px-4 py-3">
                          <p className="text-[11px] font-semibold tracking-[0.1em] text-muted-foreground uppercase">
                            {label}
                          </p>
                          <p className="mt-1 text-[14px] font-semibold">{value}</p>
                          {sub ? (
                            <p className="text-[12px] text-secondary-foreground">{sub}</p>
                          ) : null}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-5 rounded-2xl border border-border p-4">
                <img
                  src={roomCityView}
                  alt="Rove Room with city view"
                  loading="lazy"
                  className="h-[88px] w-[120px] shrink-0 rounded-xl object-cover"
                />
                <div className="min-w-[220px] flex-1">
                  <p className="text-[15.5px] font-semibold">Rove Room - City View</p>
                  <div className="mt-2 flex flex-wrap items-center gap-4 text-[12.5px] text-secondary-foreground">
                    <span className="flex items-center gap-1.5">
                      <BedDouble className="size-3.5" /> 1 King Bed
                    </span>
                    <span className="flex items-center gap-1.5">
                      <ImageIcon className="size-3.5" /> City View
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Maximize className="size-3.5" /> 25 m²
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Users className="size-3.5" /> Max 2 Adults
                    </span>
                  </div>
                  <div className="mt-3 flex flex-wrap items-center gap-2 text-[12px]">
                    <span className="rounded-full bg-success-bg px-3 py-1 font-medium text-success-text">
                      Free Cancellation till 10 Nov 2026
                    </span>
                    <span className="rounded-full bg-success-bg px-3 py-1 font-medium text-success-text">
                      Breakfast Included
                    </span>
                    <span className="flex items-center gap-1.5 text-secondary-foreground">
                      <Wifi className="size-3.5" /> Wi-Fi Included
                    </span>
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  Change Room
                </Button>
              </div>
            </Card>

            <Card className="p-6 sm:p-8">
              <SectionTitle n="02">Traveller Details</SectionTitle>
              <p className="mb-5 text-[14px] font-semibold text-foreground">
                Traveller 1 (Primary Traveller)
              </p>

              <div className="grid gap-5 sm:grid-cols-[120px_1fr_1fr]">
                <Field label="Title">
                  <Select
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                  >
                    {["Mr", "Ms", "Mrs", "Dr"].map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </Select>
                </Field>
                <Field label="First Name">
                  <FormInput
                    value={form.first}
                    onChange={(e) => setForm({ ...form, first: e.target.value })}
                  />
                </Field>
                <Field label="Last Name">
                  <FormInput
                    value={form.last}
                    onChange={(e) => setForm({ ...form, last: e.target.value })}
                  />
                </Field>
              </div>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <Field label="Email ID">
                  <FormInput
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </Field>
                <Field label="Mobile">
                  <div className="flex">
                    <div className="w-[104px] shrink-0">
                      <Select
                        className="rounded-r-none"
                        value={form.code}
                        onChange={(e) => setForm({ ...form, code: e.target.value })}
                      >
                        {["+968", "+971", "+91", "+44"].map((c) => (
                          <option key={c}>{c}</option>
                        ))}
                      </Select>
                    </div>
                    <FormInput
                      className="rounded-l-none border-l-0"
                      value={form.mobile}
                      onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                    />
                  </div>
                </Field>
                <Field label="Nationality">
                  <Select
                    value={form.nationality}
                    onChange={(e) => setForm({ ...form, nationality: e.target.value })}
                  >
                    {["India", "Oman", "United Arab Emirates"].map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </Select>
                </Field>
                <Field label="Frequent Flyer (Optional)">
                  <div className="flex">
                    <div className="w-[160px] shrink-0">
                      <Select
                        className="rounded-r-none"
                        value={form.ffAirline}
                        onChange={(e) => setForm({ ...form, ffAirline: e.target.value })}
                      >
                        {["Oman Air - WY", "Emirates - EK"].map((a) => (
                          <option key={a}>{a}</option>
                        ))}
                      </Select>
                    </div>
                    <FormInput
                      className="rounded-l-none border-l-0"
                      value={form.ffNumber}
                      onChange={(e) => setForm({ ...form, ffNumber: e.target.value })}
                    />
                  </div>
                </Field>
              </div>

              <Checkbox
                className="mt-6"
                checked={saveFf}
                onChange={setSaveFf}
                label="Add frequent flyer for next time"
              />
            </Card>
          </div>

          <div className="w-full shrink-0 space-y-4 xl:sticky xl:top-[92px] xl:h-fit xl:w-[380px]">
            <Card className="overflow-hidden">
              <div className="relative h-[140px]">
                <img src={rove.image} alt="" loading="lazy" className="size-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#082F27]/85 to-transparent" />
                <div className="absolute inset-x-5 bottom-4 text-white">
                  <p className="text-[11px] font-semibold tracking-[0.14em] text-white/60 uppercase">
                    Booking Summary
                  </p>
                  <p className="display mt-1 text-[22px]">{rove.name}</p>
                </div>
              </div>
              <div className="px-6 pt-4">
                <Stars count={rove.stars} />
                <p className="mt-1 flex items-center gap-1.5 text-[12.5px] text-secondary-foreground">
                  <MapPin className="size-3.5" /> Downtown Dubai, Dubai
                </p>
              </div>

              <dl className="space-y-2.5 px-6 pt-5 text-[13.5px]">
                {[
                  ["Room Type", "Rove Room - City View"],
                  ["Check-in", "Tue, 12 Nov 2026"],
                  ["Check-out", "Fri, 15 Nov 2026"],
                  ["Nights", "3 Nights"],
                  ["Adults", "1 Adult"],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4">
                    <dt className="text-secondary-foreground">{k}</dt>
                    <dd className="text-right font-medium">{v}</dd>
                  </div>
                ))}
              </dl>

              <div className="mx-6 mt-5 space-y-2.5 border-t border-border pt-5 text-[13.5px]">
                <div className="flex justify-between">
                  <span>
                    Room Charges
                    <span className="block text-[12px] text-muted-foreground">
                      USD 82 x 3 nights
                    </span>
                  </span>
                  <span className="tabular-nums">USD 246.00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-secondary-foreground">Taxes &amp; Fees</span>
                  <span className="tabular-nums">USD 36.90</span>
                </div>
              </div>
              <div className="mx-6 mt-4 flex items-baseline justify-between border-t border-border pt-4">
                <span className="text-[13.5px] font-semibold">Total Amount</span>
                <span className="display text-[30px] tabular-nums">USD 282.90</span>
              </div>

              <div className="m-6 mt-5 flex items-start gap-3 rounded-xl bg-success-bg p-3.5">
                <CheckCircle2 className="size-[18px] shrink-0 text-success" />
                <p className="text-[13px] text-success-text">
                  This booking is within your company travel policy.
                </p>
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="display text-[22px]">Payment Method</h2>
              <div role="radiogroup" aria-label="Payment method" className="mt-3">
                {[
                  ["card", "Personal Card"],
                  ["corporate", "Corporate Credit Card"],
                  ["hold", "Hold Booking (Pay Later)"],
                ].map(([key, label]) => (
                  <Radio
                    key={key}
                    checked={payment === key}
                    onChange={() => setPayment(key)}
                    label={
                      key === "hold" ? (
                        <span className="flex items-center gap-1.5">
                          {label} <Info className="size-3.5 text-muted-foreground" />
                        </span>
                      ) : (
                        label
                      )
                    }
                  />
                ))}
              </div>
            </Card>

            <Button size="lg" className="w-full" icon={<ArrowRight className="size-4" />}>
              Proceed to Review &amp; Pay
            </Button>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
