import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  Plane,
  Building2,
  Armchair,
  Coins,
  CalendarClock,
  Globe,
  ArrowRight,
  FileText,
  Edit3,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import corporatePolicyHero from "@/assets/corporate-policy-hero.jpg";
import { AppShell } from "@/components/layout/AppShell";
import { Button, Card, IconBadge, PanelHeader } from "@/components/ui/primitives";
import { Modal, ModalActions, ModalLabel, Toast, modalInput } from "@/components/ui/Modal";

export const Route = createFileRoute("/policies")({
  head: () => ({
    meta: [
      { title: "Corporate Travel Policies | nook" },
      {
        name: "description",
        content: "Guidelines for a compliant and cost-efficient corporate travel experience.",
      },
      { property: "og:title", content: "Corporate Travel Policies | nook" },
      {
        property: "og:description",
        content: "Guidelines for a compliant and cost-efficient travel experience.",
      },
    ],
  }),
  component: PoliciesPage,
});

interface PolicyCardData {
  id: string;
  title: string;
  subtitle: string;
  icon: typeof Plane;
  details: {
    overview: string;
    rules: string[];
    limits: { label: string; value: string }[];
    approvalNeededFor: string[];
  };
}

const policyCards: PolicyCardData[] = [
  {
    id: "flight",
    title: "Flight Policy",
    subtitle: "Approved airlines, fare limits, cabin class and booking rules.",
    icon: Plane,
    details: {
      overview:
        "All corporate flight bookings must prioritize negotiated contracted partner carriers and Lowest Logical Fares (LLF) within policy tolerance.",
      rules: [
        "Contracted partner airlines (Emirates, Oman Air, Qatar Airways) should be selected first when available.",
        "Flights must be booked within ±2 hours of the requested departure time if a cheaper alternative is available.",
        "Direct flights are permitted if the fare is within 15% of the cheapest 1-stop option.",
        "Excess baggage allowance is covered up to 1 piece (23kg) for domestic and 2 pieces for international trips.",
      ],
      limits: [
        { label: "Domestic Flight Cap", value: "USD 250 / sector" },
        { label: "Regional Flight Cap", value: "USD 500 / sector" },
        { label: "International Flight Cap", value: "USD 1,200 / sector" },
      ],
      approvalNeededFor: [
        "Any booking exceeding the sector fare cap",
        "Flights booked less than 7 days prior to departure",
        "Upgrades to Business Class on flights under 6 hours duration",
      ],
    },
  },
  {
    id: "hotel",
    title: "Hotel Policy",
    subtitle: "Preferred hotels, rate limits and location guidelines.",
    icon: Building2,
    details: {
      overview:
        "Hotel accommodations must be selected from company-preferred properties within safe, business-ready districts with breakfast and flexible cancellation.",
      rules: [
        "Employees must choose from approved 3-star or 4-star corporate partner properties (e.g., Rove, Taj, Hilton, Hyatt).",
        "Hotel must be located within 15 km of the client office or conference venue.",
        "Complimentary high-speed WiFi and breakfast must be included in the room rate.",
        "Incidentals (minibar, laundry, room service) are reimbursed against original itemized tax receipts up to daily per-diem.",
      ],
      limits: [
        { label: "Tier 1 Cities (Dubai, London, NYC)", value: "Up to USD 280 / night" },
        { label: "Tier 2 Cities (Bangalore, Muscat)", value: "Up to USD 160 / night" },
        { label: "Standard Room Type", value: "Standard / Deluxe King" },
      ],
      approvalNeededFor: [
        "Nightly rates exceeding local city cap by more than 10%",
        "5-Star luxury properties without prior VP authorization",
        "Stays extending beyond the business event dates",
      ],
    },
  },
  {
    id: "class-wise",
    title: "Class-wise Policy",
    subtitle: "Economy by default. Business class with approval.",
    icon: Armchair,
    details: {
      overview:
        "Travel classes are structured by flight duration and executive banding to balance employee wellbeing and corporate budget efficiency.",
      rules: [
        "Economy Class is the standard booking tier for all domestic flights and short-haul flights under 6 hours.",
        "Premium Economy is permitted for non-stop flights exceeding 6 hours for Senior Managers and Directors.",
        "Business Class is automatically permitted for flights exceeding 8 continuous hours for VP level and above.",
        "Red-eye flights with same-day client meetings qualify for an automatic class upgrade review.",
      ],
      limits: [
        { label: "< 6 Hours Duration", value: "Economy Standard" },
        { label: "6 to 8 Hours Duration", value: "Premium Economy (Dir+)" },
        { label: "> 8 Hours Duration", value: "Business Class (VP+)" },
      ],
      approvalNeededFor: [
        "Business class requested by staff below Director grade",
        "First Class travel on any domestic or international sector",
      ],
    },
  },
  {
    id: "fare-restriction",
    title: "Fare Restriction",
    subtitle: "Book within approved fare limits.",
    icon: Coins,
    details: {
      overview:
        "Dynamic fare capping ensures tickets reflect fair market value while leveraging corporate discount codes and negotiated bulk tariffs.",
      rules: [
        "Travellers must select among the three lowest logical fares offered within the designated search window.",
        "Refundable or flexible ticket options are recommended for high-uncertainty client meetings.",
        "Non-refundable fares should be utilized for confirmed training and annual conferences.",
        "Ancillary add-ons (seat selection, fast track) are covered up to USD 40 per trip.",
      ],
      limits: [
        { label: "Lowest Logical Fare Window", value: "±2 Hours" },
        { label: "Fare Deviation Tolerance", value: "10% over LLF" },
        { label: "Seat Selection Allowance", value: "USD 40 max" },
      ],
      approvalNeededFor: [
        "Selecting a fare more than 15% above the lowest logical fare",
        "Purchasing unrestricted fully-flexible premium tickets",
      ],
    },
  },
  {
    id: "advance-booking",
    title: "Advance Booking",
    subtitle: "Bookings allowed up to 30 days in advance.",
    icon: CalendarClock,
    details: {
      overview:
        "Booking in advance unlocks substantial corporate savings and ensures hotel availability near key business districts.",
      rules: [
        "Domestic travel should ideally be booked at least 14 days prior to departure date.",
        "International travel should be booked at least 21 days in advance.",
        "Bookings can be made up to a maximum of 30 days in advance of the travel date.",
        "Late bookings (under 7 days) incur dynamic surcharge warnings and require immediate manager sign-off.",
      ],
      limits: [
        { label: "Recommended Lead Time", value: "14 – 21 Days" },
        { label: "Maximum Advance Window", value: "30 Days" },
        { label: "Urgent Threshold", value: "< 7 Days before travel" },
      ],
      approvalNeededFor: [
        "Bookings made within 72 hours of departure",
        "Reservations requested further than 30 days in advance",
      ],
    },
  },
  {
    id: "domestic-international",
    title: "Domestic / International",
    subtitle: "Policy varies by travel type and destination.",
    icon: Globe,
    details: {
      overview:
        "Rules, visa allowances, travel insurance, and per diem allowances vary depending on whether travel is within the home territory or abroad.",
      rules: [
        "Domestic travel does not require executive visa processing; automated e-receipts are accepted.",
        "International travel automatically activates CWS Group corporate health & medical travel insurance.",
        "Visa application fees, passport expediting, and required entry inoculations are 100% company reimbursed.",
        "International daily per diem covers meals and incidental local transport (taxis, metro).",
      ],
      limits: [
        { label: "Domestic Meal Per Diem", value: "USD 50 / day" },
        { label: "International Meal Per Diem", value: "USD 95 / day" },
        { label: "Medical Travel Insurance", value: "USD 500,000 Coverage" },
      ],
      approvalNeededFor: [
        "High-risk country destination travel (requires Security team sign-off)",
        "Extended international stays beyond 14 business days",
      ],
    },
  },
];

export function PoliciesPage() {
  const selectedCompany = "DCB Bank";
  const [activeModalPolicy, setActiveModalPolicy] = useState<PolicyCardData | null>(null);
  const [isPolicyChangeOpen, setIsPolicyChangeOpen] = useState(false);
  const [policyChangeSuccess, setPolicyChangeSuccess] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = () => {
    setIsDownloading(true);
    setTimeout(() => {
      setIsDownloading(false);
      // Create a programmatic download for the policy document
      const element = document.createElement("a");
      const file = new Blob(
        [
          `NOOK CORPORATE TRAVEL POLICY\nCompany: ${selectedCompany}\nEffective Date: 2026\nCompliance Threshold: 92%\n\n1. Flight Policy: Contracted partners, Lowest Logical Fare, economy default.\n2. Hotel Policy: 3-4 star preferred properties, USD 280/night cap.\n3. Class-wise Policy: Economy < 6h, Business > 8h with VP approval.\n4. Advance Booking: Bookings up to 30 days in advance.`,
        ],
        { type: "text/plain" },
      );
      element.href = URL.createObjectURL(file);
      element.download = `${selectedCompany.replace(/\s+/g, "_")}_Travel_Policy.txt`;
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
    }, 600);
  };

  const compliance = [
    { label: "Within Policy", value: 42, color: "#1FA45B" },
    { label: "Needs Approval", value: 5, color: "#F08A24" },
    { label: "Out of Policy", value: 1, color: "#DA383A" },
  ];
  const total = compliance.reduce((s, c) => s + c.value, 0);

  return (
    <AppShell
      className="pt-0"
      bleed={
        <section className="relative h-[400px] overflow-hidden bg-navy-solid">
          <img
            src={corporatePolicyHero}
            alt="Commercial Jet Soaring in Twilight Sky"
            className="slow-zoom absolute inset-0 size-full object-cover object-[center_35%]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#082F27]/85 via-[#082F27]/50 to-[#082F27]/10" />
          <div className="stagger relative flex h-full flex-col justify-center px-5 pb-24 sm:px-8 xl:px-14">
            <p className="eyebrow !text-white/70">{selectedCompany}</p>
            <h1 className="mt-4 max-w-[640px] text-[44px] leading-[1.02] text-white sm:text-[56px]">
              Corporate Travel Policies
            </h1>
            <span className="sun-rule mt-5" />
            <p className="mt-5 max-w-[520px] text-[16px] font-light text-white/85">
              Guidelines for a compliant and cost-efficient travel experience.
            </p>
          </div>
        </section>
      }
    >
      <div className="relative mx-auto -mt-20 max-w-[1440px]">
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-border bg-border shadow-float md:grid-cols-2 xl:grid-cols-3">
          {policyCards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <button
                key={card.id}
                onClick={() => setActiveModalPolicy(card)}
                className="group flex flex-col justify-between bg-card p-7 text-left transition-colors hover:bg-surface-tint sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <IconBadge size="lg">
                      <Icon />
                    </IconBadge>
                    <span className="text-[12px] font-semibold tracking-[0.12em] text-muted-foreground">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h2 className="display mt-6 text-[26px] text-foreground">{card.title}</h2>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-secondary-foreground">
                    {card.subtitle}
                  </p>
                </div>
                <span className="mt-7 inline-flex items-center gap-1.5 text-[13px] font-semibold text-gold-500 transition-colors group-hover:text-gold-700">
                  View Details
                  <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <Card className="p-7 sm:p-8 lg:col-span-7">
            <PanelHeader eyebrow="Compliance" title="Policy Compliance Summary" />
            <div className="mt-8 flex flex-col items-center gap-10 sm:flex-row">
              <div className="relative flex size-44 shrink-0 items-center justify-center">
                <svg className="size-full -rotate-90" viewBox="0 0 140 140">
                  <circle cx="70" cy="70" r="58" stroke="#F1F0EB" strokeWidth="8" fill="none" />
                  {(() => {
                    const C = 2 * Math.PI * 58;
                    let offset = 0;
                    return compliance.map((c) => {
                      const len = (c.value / total) * C;
                      const seg = (
                        <circle
                          key={c.label}
                          cx="70"
                          cy="70"
                          r="58"
                          stroke={c.color}
                          strokeWidth="8"
                          fill="none"
                          strokeDasharray={`${Math.max(len - 3, 1)} ${C}`}
                          strokeDashoffset={-offset}
                          strokeLinecap="round"
                        />
                      );
                      offset += len;
                      return seg;
                    });
                  })()}
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="display text-[44px] text-foreground">92%</span>
                  <span className="text-[12px] text-secondary-foreground">Within Policy</span>
                </div>
              </div>

              <ul className="w-full flex-1 divide-y divide-border">
                {compliance.map((c) => (
                  <li key={c.label} className="flex items-center justify-between gap-4 py-3.5">
                    <span className="flex items-center gap-3 text-[14px] text-foreground">
                      <span className="size-2.5 rounded-full" style={{ background: c.color }} />
                      {c.label}
                    </span>
                    <span className="display text-[24px] tabular-nums">{c.value}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Card>

          <Card className="p-7 sm:p-8 lg:col-span-5">
            <PanelHeader eyebrow="Shortcuts" title="Quick Actions" />
            <div className="mt-6 divide-y divide-border">
              <div className="flex items-center justify-between gap-3 py-4">
                <div className="flex min-w-0 items-center gap-3.5">
                  <IconBadge>
                    <FileText />
                  </IconBadge>
                  <span className="truncate text-[14px] font-medium text-foreground">
                    Download Full Policy Document
                  </span>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleDownload}
                  disabled={isDownloading}
                >
                  {isDownloading ? "Downloading..." : "Download"}
                </Button>
              </div>
              <div className="flex items-center justify-between gap-3 py-4">
                <div className="flex min-w-0 items-center gap-3.5">
                  <IconBadge tone="sun">
                    <Edit3 />
                  </IconBadge>
                  <span className="truncate text-[14px] font-medium text-foreground">
                    Request Policy Change
                  </span>
                </div>
                <Button variant="outline" size="sm" onClick={() => setIsPolicyChangeOpen(true)}>
                  Request
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {activeModalPolicy && (
        <PolicyDetailModal
          policy={activeModalPolicy}
          company={selectedCompany}
          onClose={() => setActiveModalPolicy(null)}
        />
      )}

      {isPolicyChangeOpen && (
        <RequestPolicyChangeModal
          company={selectedCompany}
          onClose={() => setIsPolicyChangeOpen(false)}
          onSuccess={() => {
            setIsPolicyChangeOpen(false);
            setPolicyChangeSuccess(true);
            setTimeout(() => setPolicyChangeSuccess(false), 4000);
          }}
        />
      )}

      {policyChangeSuccess && (
        <Toast message="Policy change request submitted to HR & Travel Desk!" />
      )}
    </AppShell>
  );
}

function PolicyDetailModal({
  policy,
  company,
  onClose,
}: {
  policy: PolicyCardData;
  company: string;
  onClose: () => void;
}) {
  return (
    <Modal
      size="lg"
      eyebrow={company}
      title={policy.title}
      description={policy.subtitle}
      onClose={onClose}
    >
      <div className="space-y-7">
        <div className="rounded-2xl border border-border bg-surface-tint p-5">
          <h3 className="eyebrow">Policy Overview</h3>
          <p className="mt-2 text-[14px] leading-relaxed text-foreground">
            {policy.details.overview}
          </p>
        </div>

        <div>
          <h3 className="text-[14px] font-semibold text-foreground">Guidelines &amp; Mandates</h3>
          <ul className="mt-3 space-y-2.5">
            {policy.details.rules.map((rule, i) => (
              <li
                key={i}
                className="flex items-start gap-3 text-[13.5px] text-secondary-foreground"
              >
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-gold-500" />
                <span>{rule}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-[14px] font-semibold text-foreground">Configured Thresholds</h3>
          <div className="mt-3 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-3">
            {policy.details.limits.map((lim, i) => (
              <div key={i} className="bg-card p-4">
                <span className="block text-[11.5px] text-muted-foreground">{lim.label}</span>
                <span className="mt-1 block text-[14px] font-semibold text-foreground">
                  {lim.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-[#F3DDBF] bg-[#FDF6EC] p-5">
          <div className="flex items-center gap-2 text-[13.5px] font-semibold text-[#A35D0B]">
            <AlertCircle className="size-4 shrink-0" />
            Manager Approval Trigger Conditions
          </div>
          <ul className="mt-3 space-y-2 text-[13px] text-[#7A4708]">
            {policy.details.approvalNeededFor.map((appr, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <span className="mt-2 size-1 shrink-0 rounded-full bg-sun" />
                <span>{appr}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex justify-end">
          <Button onClick={onClose}>Close</Button>
        </div>
      </div>
    </Modal>
  );
}

function RequestPolicyChangeModal({
  company,
  onClose,
  onSuccess,
}: {
  company: string;
  onClose: () => void;
  onSuccess: () => void;
}) {
  const [category, setCategory] = useState("Flight Cap");
  const [reason, setReason] = useState("");

  return (
    <Modal
      size="sm"
      title="Request Policy Exception / Change"
      description={
        <>
          Submit a request to update limits for{" "}
          <span className="font-semibold text-foreground">{company}</span>.
        </>
      }
      onClose={onClose}
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSuccess();
        }}
        className="space-y-4"
      >
        <div>
          <ModalLabel>Policy Category</ModalLabel>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className={modalInput}
          >
            <option value="Flight Cap">Flight Fare Threshold Increase</option>
            <option value="Hotel Cap">Hotel Nightly Cap Adjustment</option>
            <option value="Advance Window">Advance Booking Window Extension</option>
            <option value="Cabin Upgrade">Cabin Class Exception (Business Upgrade)</option>
            <option value="Other">Other Policy Revision</option>
          </select>
        </div>
        <div>
          <ModalLabel>Business Justification</ModalLabel>
          <textarea
            rows={3}
            required
            placeholder="State the commercial project, client commitment, or emergency rationale..."
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            className={`${modalInput} h-auto py-3`}
          />
        </div>
        <ModalActions confirmLabel="Submit Request" confirmType="submit" onCancel={onClose} />
      </form>
    </Modal>
  );
}
