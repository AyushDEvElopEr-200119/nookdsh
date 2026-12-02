import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  Bus,
  Car,
  Clock4,
  Headset,
  LayoutGrid,
  MoreHorizontal,
  Plane,
  ShieldCheck,
  Ticket,
  TramFront,
} from "lucide-react";
import { AppShell, type ShellUser } from "@/components/layout/AppShell";
import { showComingSoon, type ComingSoonService } from "@/components/layout/ComingSoon";
import { cn } from "@/lib/utils";

export type ServiceTab = "flight" | "hotel" | "train" | "bus" | "car" | "more";
export type Benefit = { title: string; sub: string; icon: "policy" | "fare" | "flex" | "support" };

const icons = {
  policy: ShieldCheck,
  fare: Ticket,
  flex: Clock4,
  support: Headset,
};

const services: { key: ServiceTab; label: string; icon: typeof Plane; to?: string }[] = [
  { key: "flight", label: "Flight", icon: Plane, to: "/flights" },
  { key: "hotel", label: "Hotel", icon: LayoutGrid, to: "/hotels" },
  { key: "train", label: "Train", icon: TramFront },
  { key: "bus", label: "Bus", icon: Bus },
  { key: "car", label: "Car", icon: Car },
  { key: "more", label: "More", icon: MoreHorizontal },
];

/** Row of travel modes that sits on top of the search card. */
export function ServiceTabs({ active }: { active: ServiceTab }) {
  return (
    <div className="no-scrollbar flex items-center gap-1 overflow-x-auto" role="tablist">
      {services.map((tab) => {
        const isActive = tab.key === active;
        const cls = cn(
          "flex h-10 shrink-0 items-center gap-2 rounded-full px-4 text-[13.5px] transition-colors duration-150",
          isActive
            ? "bg-navy-solid font-semibold text-white"
            : "text-secondary-foreground hover:bg-muted hover:text-foreground",
        );
        const content = (
          <>
            <tab.icon className="size-4" />
            {tab.label}
          </>
        );
        return tab.to ? (
          <Link key={tab.key} to={tab.to} className={cls} role="tab" aria-selected={isActive}>
            {content}
          </Link>
        ) : (
          <button
            key={tab.key}
            type="button"
            className={cls}
            role="tab"
            aria-selected={false}
            onClick={() => showComingSoon(tab.key as ComingSoonService)}
          >
            {content}
          </button>
        );
      })}
    </div>
  );
}

export function BenefitTiles({ items }: { items: Benefit[] }) {
  return (
    <div className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 xl:grid-cols-4">
      {items.map((b) => {
        const Icon = icons[b.icon];
        return (
          <div key={b.title} className="flex items-start gap-4 bg-card px-6 py-6">
            <Icon className="mt-0.5 size-5 shrink-0 text-gold-500" strokeWidth={1.6} />
            <span>
              <span className="block text-[14.5px] font-semibold text-foreground">{b.title}</span>
              <span className="mt-1 block text-[13px] text-secondary-foreground">{b.sub}</span>
            </span>
          </div>
        );
      })}
    </div>
  );
}

/** Photographic hero with a floating search card, used by flight and hotel search. */
export function SearchShell({
  tab,
  user,
  image,
  kicker,
  headline,
  tagline,
  children,
  benefits,
}: {
  tab: ServiceTab;
  user: ShellUser;
  image: string;
  kicker: string;
  headline: string;
  tagline: string;
  children: ReactNode;
  benefits: Benefit[];
}) {
  return (
    <AppShell
      user={user}
      className="pt-0"
      bleed={
        <section className="relative h-[380px] overflow-hidden sm:h-[420px]">
          <img src={image} alt="" className="slow-zoom absolute inset-0 size-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#082F27]/80 via-[#082F27]/45 to-[#082F27]/5" />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#082F27]/30 to-transparent" />
          <div className="stagger relative flex h-full flex-col justify-center px-5 pb-16 sm:px-8 xl:px-14">
            <p className="eyebrow !text-white/70">{kicker}</p>
            <h1 className="mt-4 text-[52px] leading-[1] text-white sm:text-[68px]">{headline}</h1>
            <span className="sun-rule mt-5" />
            <p className="mt-5 text-[17px] font-light text-white/85">{tagline}</p>
          </div>
        </section>
      }
    >
      <div className="relative -mt-28 sm:-mt-32">
        <div className="rise rounded-3xl border border-border bg-card shadow-float [animation-delay:150ms]">
          <div className="border-b border-border px-5 py-3 sm:px-7">
            <ServiceTabs active={tab} />
          </div>
          <div className="p-5 sm:p-7">{children}</div>
        </div>
      </div>

      <div className="mt-10">
        <BenefitTiles items={benefits} />
      </div>
    </AppShell>
  );
}
