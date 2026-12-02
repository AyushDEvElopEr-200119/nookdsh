import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Building2,
  Bus,
  Car,
  MoreHorizontal,
  Plane,
  Sparkles,
  TramFront,
  X,
  type LucideIcon,
} from "lucide-react";

export type ComingSoonService = "train" | "bus" | "car" | "more";

const services: Record<ComingSoonService, { title: string; message: string; icon: LucideIcon }> = {
  train: { title: "Train", message: "Train bookings coming soon!", icon: TramFront },
  bus: { title: "Bus", message: "Bus booking feature coming soon!", icon: Bus },
  car: { title: "Car", message: "Car rentals coming soon!", icon: Car },
  more: {
    title: "More services",
    message: "Additional corporate services coming soon!",
    icon: MoreHorizontal,
  },
};

const EVENT = "nook:coming-soon";

/** Opens the "coming soon" popup for a service that isn't bookable yet. */
export function showComingSoon(service: ComingSoonService) {
  window.dispatchEvent(new CustomEvent<ComingSoonService>(EVENT, { detail: service }));
}

/** Mounted once in the app shell; renders the popup when asked. */
export function ComingSoonHost() {
  const [service, setService] = useState<ComingSoonService | null>(null);

  useEffect(() => {
    const onOpen = (e: Event) => setService((e as CustomEvent<ComingSoonService>).detail);
    window.addEventListener(EVENT, onOpen);
    return () => window.removeEventListener(EVENT, onOpen);
  }, []);

  useEffect(() => {
    if (!service) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setService(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [service]);

  if (!service) return null;
  const s = services[service];
  const close = () => setService(null);

  return (
    <div
      className="animate-in fade-in fixed inset-0 z-[70] flex items-center justify-center bg-[#082F27]/45 p-4 backdrop-blur-[3px] duration-200"
      onClick={close}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="coming-soon-title"
        onClick={(e) => e.stopPropagation()}
        className="animate-in zoom-in-95 relative w-full max-w-[420px] overflow-hidden rounded-3xl border border-border bg-card shadow-float duration-200"
      >
        <div className="relative overflow-hidden bg-navy-solid px-8 pt-8 pb-10 text-white">
          <span className="pointer-events-none absolute -top-16 -right-16 size-52 rounded-full border border-white/10" />
          <span className="pointer-events-none absolute -top-2 -right-2 size-28 rounded-full border border-white/10" />
          <button
            onClick={close}
            aria-label="Close"
            className="absolute top-4 right-4 flex size-9 items-center justify-center rounded-full text-white/60 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X className="size-4" />
          </button>
          <span className="flex size-14 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/15">
            <s.icon className="size-6" strokeWidth={1.75} />
          </span>
          <p className="mt-6 inline-flex items-center gap-1.5 rounded-full bg-sun/15 px-3 py-1 text-[11px] font-semibold tracking-[0.12em] text-sun uppercase">
            <Sparkles className="size-3" />
            Coming soon
          </p>
          <h3 id="coming-soon-title" className="display mt-3 text-[32px]">
            {s.title}
          </h3>
          <span className="sun-rule mt-4" />
        </div>

        <div className="px-8 pt-6 pb-8">
          <p className="text-[15px] leading-relaxed text-foreground">{s.message}</p>
          <p className="mt-1 text-[13px] text-secondary-foreground">
            Meanwhile, you can book these:
          </p>

          <div className="mt-5 grid grid-cols-2 gap-3">
            {[
              { to: "/flights", label: "Book Flight", icon: Plane },
              { to: "/hotels", label: "Book Hotel", icon: Building2 },
            ].map((o) => (
              <Link
                key={o.to}
                to={o.to}
                onClick={close}
                className="group flex items-center gap-2.5 rounded-2xl border border-border px-4 py-3 text-[13.5px] font-semibold text-foreground transition-colors hover:border-gold-500/40 hover:bg-gold-50/60"
              >
                <o.icon className="size-4 text-gold-500" />
                {o.label}
                <ArrowRight className="ml-auto size-3.5 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-gold-500" />
              </Link>
            ))}
          </div>

          <button
            onClick={close}
            className="mt-4 h-11 w-full rounded-full bg-gold-500 text-[14px] font-semibold text-white transition-colors hover:bg-gold-700"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
}
