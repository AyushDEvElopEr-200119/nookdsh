import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  Plane,
} from "lucide-react";
import { AirlineLogo } from "@/components/brand/AirlineLogo";
import { AppShell } from "@/components/layout/AppShell";
import { Stepper } from "@/components/layout/Stepper";
import { Button, Card, Checkbox, Field, FormInput, Select } from "@/components/ui/primitives";

export const Route = createFileRoute("/flights/book")({
  head: () => ({
    meta: [
      { title: "Flight Booking — Traveller Details | nook" },
      {
        name: "description",
        content:
          "Review your Oman Air Muscat–Dubai itinerary, enter traveller details and confirm the in-policy fare of USD 254.40.",
      },
      { property: "og:title", content: "Flight Booking | nook" },
      {
        property: "og:description",
        content: "Confirm flight details and traveller information in four steps.",
      },
    ],
  }),
  component: FlightBookPage,
});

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

function LegRow({
  label,
  date,
  depart,
  departCode,
  arrive,
  arriveCode,
}: {
  label: string;
  date: string;
  depart: string;
  departCode: string;
  arrive: string;
  arriveCode: string;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-border">
      <div className="flex items-center gap-2.5 bg-surface-tint px-5 py-3 text-[13px]">
        <Plane className="size-3.5 text-gold-500" />
        <span className="font-semibold text-foreground">{label}</span>
        <span className="text-muted-foreground">·</span>
        <span className="text-secondary-foreground">{date}</span>
      </div>
      <div className="flex flex-wrap items-center gap-6 border-t border-border px-5 py-5">
        <AirlineLogo name="Oman Air" size={40} />
        <div className="w-[84px]">
          <p className="text-[14px] font-semibold">Oman Air</p>
          <p className="text-[12.5px] text-muted-foreground">WY</p>
        </div>
        <div>
          <p className="display text-[26px] tabular-nums">{depart}</p>
          <p className="text-[12.5px] font-medium text-secondary-foreground">{departCode}</p>
        </div>
        <div className="flex min-w-[110px] flex-col items-center">
          <span className="text-[12px] text-muted-foreground">1h 30m</span>
          <span className="my-1.5 flex w-full items-center gap-1.5">
            <span className="h-px flex-1 border-t border-dashed border-[#CFCBBF]" />
            <Plane className="size-3 rotate-45 text-gold-500" />
            <span className="h-px flex-1 border-t border-dashed border-[#CFCBBF]" />
          </span>
          <span className="text-[12px] font-medium text-success-text">Direct</span>
        </div>
        <div>
          <p className="display text-[26px] tabular-nums">{arrive}</p>
          <p className="text-[12.5px] font-medium text-secondary-foreground">{arriveCode}</p>
        </div>
        <span className="hidden h-10 w-px bg-border sm:block" />
        <button className="flex items-center gap-1.5 text-[13px] font-semibold text-gold-500 hover:text-gold-700">
          Fare Rules <ChevronDown className="size-3.5" />
        </button>
        <span className="hidden h-10 w-px bg-border sm:block" />
        <div className="text-[13px]">
          <p className="font-medium">Economy (Y)</p>
          <p className="text-secondary-foreground">25 kg | 7 kg</p>
        </div>
      </div>
    </div>
  );
}

function FlightBookPage() {
  const [form, setForm] = useState({
    title: "Mr",
    first: "Richard",
    last: "Robario",
    dob: "12 Mar 1980",
    nationality: "India",
    passport: "A1234567",
    ffAirline: "Oman Air - WY",
    ffNumber: "1234567890",
  });
  const [saveFf, setSaveFf] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const next: Record<string, string> = {};
    if (!form.first.trim()) next.first = "First name is required";
    if (!form.last.trim()) next.last = "Last name is required";
    if (!/^[A-Z][0-9]{7}$/.test(form.passport))
      next.passport = "Enter a valid passport number, e.g. A1234567";
    if (!/^\d{2} [A-Za-z]{3} \d{4}$/.test(form.dob)) next.dob = "Use the format 12 Mar 1980";
    setErrors(next);
  };

  return (
    <AppShell user={{ initials: "RP", name: "Richard" }}>
      <div className="stagger mx-auto max-w-[1440px]">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-border pb-6">
          <div>
            <p className="eyebrow mb-3">Flight Booking</p>
            <h1 className="text-[40px] leading-tight text-foreground">Traveller Details</h1>
          </div>
          <Stepper
            current={1}
            steps={["Flight Details", "Traveller Details", "Additional Services", "Review & Pay"]}
          />
        </div>

        <div className="mt-8 flex flex-col gap-8 xl:flex-row">
          <div className="min-w-0 flex-1 space-y-6">
            <Card className="p-6 sm:p-8">
              <SectionTitle
                n="01"
                action={
                  <button className="text-[13px] font-semibold text-gold-500 hover:text-gold-700">
                    Change Flight
                  </button>
                }
              >
                Flight Details
              </SectionTitle>
              <div className="space-y-4">
                <LegRow
                  label="Departure"
                  date="Tue, 12 Nov 2026"
                  depart="10:00"
                  departCode="MCT"
                  arrive="11:30"
                  arriveCode="DXB"
                />
                <LegRow
                  label="Return"
                  date="Fri, 15 Nov 2026"
                  depart="18:40"
                  departCode="DXB"
                  arrive="20:10"
                  arriveCode="MCT"
                />
              </div>
            </Card>

            <Card className="p-6 sm:p-8">
              <SectionTitle n="02">Traveller Details</SectionTitle>
              <p className="mb-5 text-[14px] font-semibold text-foreground">Traveller 1 (Adult)</p>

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
                <Field label="First Name" error={errors.first}>
                  <FormInput
                    value={form.first}
                    invalid={!!errors.first}
                    onChange={(e) => setForm({ ...form, first: e.target.value })}
                  />
                </Field>
                <Field label="Last Name" error={errors.last}>
                  <FormInput
                    value={form.last}
                    invalid={!!errors.last}
                    onChange={(e) => setForm({ ...form, last: e.target.value })}
                  />
                </Field>
              </div>

              <div className="mt-5 grid gap-5 sm:grid-cols-2 2xl:grid-cols-4">
                <Field label="Date of Birth" error={errors.dob}>
                  <div className="relative">
                    <FormInput
                      value={form.dob}
                      invalid={!!errors.dob}
                      onChange={(e) => setForm({ ...form, dob: e.target.value })}
                      className="pr-10"
                    />
                    <CalendarDays className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-muted-foreground" />
                  </div>
                </Field>
                <Field label="Nationality">
                  <Select
                    value={form.nationality}
                    onChange={(e) => setForm({ ...form, nationality: e.target.value })}
                  >
                    {["India", "Oman", "United Arab Emirates", "United Kingdom"].map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </Select>
                </Field>
                <Field label="Passport Number" error={errors.passport}>
                  <FormInput
                    value={form.passport}
                    invalid={!!errors.passport}
                    onChange={(e) => setForm({ ...form, passport: e.target.value })}
                  />
                </Field>
                <Field label="Frequent Flyer (Optional)">
                  <div className="flex">
                    <Select
                      className="rounded-r-none"
                      value={form.ffAirline}
                      onChange={(e) => setForm({ ...form, ffAirline: e.target.value })}
                    >
                      {["Oman Air - WY", "Emirates - EK", "Qatar Airways - QR"].map((a) => (
                        <option key={a}>{a}</option>
                      ))}
                    </Select>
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
              <div className="bg-navy-solid px-6 py-6 text-white">
                <p className="text-[11px] font-semibold tracking-[0.14em] text-white/55 uppercase">
                  Fare Summary
                </p>
                <p className="mt-1 text-[13px] text-white/70">1 Traveller (Economy)</p>
                <p className="mt-5 text-[12px] text-white/60">Total Amount</p>
                <p className="display text-[40px] tabular-nums">USD 254.40</p>
              </div>
              <dl className="space-y-3 px-6 py-5 text-[14px]">
                <div className="flex justify-between">
                  <dt className="text-secondary-foreground">Base Fare</dt>
                  <dd className="tabular-nums">USD 196.00</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-secondary-foreground">Taxes &amp; Fees</dt>
                  <dd className="tabular-nums">USD 58.40</dd>
                </div>
                <div className="flex justify-between border-t border-border pt-3 font-semibold">
                  <dt>Total Amount</dt>
                  <dd className="tabular-nums">USD 254.40</dd>
                </div>
              </dl>
              <div className="mx-6 mb-6 flex items-start gap-3 rounded-xl bg-success-bg p-3.5">
                <CheckCircle2 className="size-[18px] shrink-0 text-success" />
                <p className="text-[13px] text-success-text">
                  This booking is within your company travel policy.
                </p>
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="display text-[22px]">Fare Rules</h2>
              <ul className="mt-4 divide-y divide-border text-[13.5px]">
                {[
                  ["Cancellation", "Charges apply"],
                  ["Date Change", "Charges apply"],
                  ["Baggage", "25 kg (Check-in) + 7 kg (Cabin)"],
                ].map(([k, v]) => (
                  <li key={k} className="flex items-start justify-between gap-4 py-3">
                    <span className="flex items-center gap-2.5 font-medium">
                      <Plane className="size-3.5 text-muted-foreground" />
                      {k}
                    </span>
                    <span className="text-right text-secondary-foreground">{v}</span>
                  </li>
                ))}
              </ul>
              <button className="mt-2 flex items-center gap-2 text-[13px] font-semibold text-gold-500 hover:text-gold-700">
                <ExternalLink className="size-3.5" /> View Full Fare Rules
              </button>
            </Card>

            <Button
              size="lg"
              className="w-full"
              onClick={validate}
              icon={<ArrowRight className="size-4" />}
            >
              Continue to Add-ons
            </Button>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
