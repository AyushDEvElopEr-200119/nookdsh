import { Link } from "@tanstack/react-router";
import {
  BarChart3,
  Briefcase,
  Building2,
  CircleCheckBig,
  FileText,
  House,
  Plane,
  ShieldCheck,
  Users,
} from "lucide-react";
import nightBuilding from "@/assets/night-building.jpg";
import { Logo } from "@/components/brand/Logo";
import { cn } from "@/lib/utils";

const primary = [
  { label: "Dashboard", icon: House, to: "/dashboard" },
  { label: "Book Flight", icon: Plane, to: "/flights" },
  { label: "Book Hotel", icon: Building2, to: "/hotels" },
];

const secondary: { label: string; icon: any; to?: string; badge?: string }[] = [
  { label: "My Trips", icon: Briefcase, to: "/trips" },
  { label: "Approvals", icon: CircleCheckBig, badge: "3" },
  { label: "Travel Policy", icon: ShieldCheck, to: "/policies" },
  { label: "Reports", icon: BarChart3 },
];

export function Sidebar({ variant = "A" }: { variant?: "A" | "B" }) {
  return (
    <>
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-30 hidden h-screen w-[190px] shrink-0 flex-col justify-between overflow-y-auto overflow-x-hidden no-scrollbar lg:flex",
          "bg-[#082F27]",
        )}
      >
        {/* Background building image anchoring the lower section */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[460px] overflow-hidden">
          <img
            src={nightBuilding}
            alt=""
            loading="lazy"
            className="size-full object-cover object-bottom opacity-85"
          />
          {/* Smooth blend from top dark navy down into the twilight sky */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#082F27] via-[#082F27]/50 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#082F27]/75 via-transparent to-transparent" />
        </div>

        {/* Content sits cleanly on top with relative z-10 */}
        <div className="relative z-10">
          <div className="px-3.5 pt-4 pb-3">
            <Logo width={104} tone="white" />
          </div>

          <nav className="flex flex-col gap-0.5 px-2.5">
            {primary.map((item, i) => (
              <Link
                key={item.label}
                to={item.to}
                search={item.to === "/dashboard" ? { variant: "A" } : undefined}
                className={cn(
                  "flex h-8.5 items-center gap-2.5 rounded-lg px-2.5 text-[12.5px] font-medium transition-all duration-150",
                  i === 0
                    ? "bg-gradient-to-r from-[#2F8A72] via-[#02634E] to-[#014536] font-semibold text-white shadow-sm ring-1 ring-white/20"
                    : "text-white/85 hover:bg-white/10 hover:text-white",
                )}
              >
                <item.icon
                  className={cn("size-4", i === 0 ? "text-white" : "text-white/85")}
                />
                {item.label}
              </Link>
            ))}

            <div className="my-1.5 h-px bg-white/10" />

            {secondary.map((item) => {
              const content = (
                <>
                  <item.icon className="size-4 text-white/85" />
                  <span className="flex-1 text-left">{item.label}</span>
                  {item.badge ? (
                    <span className="flex size-4 items-center justify-center rounded-full bg-[#DA383A] text-[9.5px] font-bold text-white">
                      {item.badge}
                    </span>
                  ) : null}
                </>
              );
              const cls =
                "flex h-8.5 items-center gap-2.5 rounded-lg px-2.5 text-[12.5px] text-white/85 transition-colors duration-150 hover:bg-white/10 hover:text-white";
              return item.to ? (
                <Link key={item.label} to={item.to} className={cls}>
                  {content}
                </Link>
              ) : (
                <button key={item.label} className={cls}>
                  {content}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom serif tagline with sun-amber underline */}
        <div className="relative z-10 p-3.5 pb-4">
          <p className="font-serif text-[17px] leading-[1.22] text-white drop-shadow-sm">
            Your
            <br />
            Private
            <br />
            Escape
          </p>
          <span className="mt-2 block h-[2.5px] w-9 bg-sun" />
        </div>
      </aside>

      {/* Spacer to preserve layout flow on desktop */}
      <div className="hidden w-[190px] shrink-0 lg:block" aria-hidden="true" />
    </>
  );
}
