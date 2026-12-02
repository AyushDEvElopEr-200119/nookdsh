import { Link, useRouterState } from "@tanstack/react-router";
import {
  BarChart3,
  Briefcase,
  Building2,
  Bus,
  Car,
  CircleCheckBig,
  House,
  MoreHorizontal,
  Plane,
  ShieldCheck,
  TramFront,
  X,
} from "lucide-react";
import nightBuilding from "@/assets/night-building.jpg";
import { Logo } from "@/components/brand/Logo";
import { showComingSoon, type ComingSoonService } from "@/components/layout/ComingSoon";
import { cn } from "@/lib/utils";

type NavItem = {
  label: string;
  icon: typeof House;
  to?: string;
  /** Path prefixes that mark this item as active. */
  match?: string[];
  badge?: string;
  soon?: ComingSoonService;
};

const overview: NavItem[] = [
  { label: "Dashboard", icon: House, to: "/dashboard", match: ["/dashboard"] },
];

const book: NavItem[] = [
  { label: "Book Flight", icon: Plane, to: "/flights", match: ["/flights"] },
  { label: "Book Hotel", icon: Building2, to: "/hotels", match: ["/hotels"] },
  { label: "Train", icon: TramFront, soon: "train" },
  { label: "Bus", icon: Bus, soon: "bus" },
  { label: "Car", icon: Car, soon: "car" },
  { label: "More", icon: MoreHorizontal, soon: "more" },
];

const manage: NavItem[] = [
  { label: "My Trips", icon: Briefcase, to: "/trips", match: ["/trips"] },
  { label: "Approvals", icon: CircleCheckBig, badge: "3" },
  { label: "Travel Policy", icon: ShieldCheck, to: "/policies", match: ["/policies"] },
  { label: "Reports", icon: BarChart3 },
];

function NavGroup({ title, items, path }: { title?: string; items: NavItem[]; path: string }) {
  return (
    <div>
      {title ? (
        <p className="mb-2 px-3 text-[10.5px] font-semibold tracking-[0.16em] text-white/40 uppercase">
          {title}
        </p>
      ) : null}
      <ul className="flex flex-col gap-0.5">
        {items.map((item) => {
          const active = item.match?.some((m) => path.startsWith(m)) ?? false;
          const inner = (
            <>
              <item.icon
                className={cn(
                  "size-[17px] shrink-0 transition-colors",
                  active ? "text-white" : "text-white/55 group-hover:text-white/85",
                )}
              />
              <span className="flex-1 text-left">{item.label}</span>
              {item.badge ? (
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-sun px-1.5 text-[10.5px] font-bold text-[#082F27]">
                  {item.badge}
                </span>
              ) : null}
              {item.soon ? (
                <span className="text-[10px] font-medium tracking-wide text-white/30">Soon</span>
              ) : null}
              {active ? (
                <span className="absolute top-1/2 left-0 h-5 w-[3px] -translate-y-1/2 rounded-r-full bg-sun" />
              ) : null}
            </>
          );
          const cls = cn(
            "group relative flex h-10 w-full items-center gap-3 rounded-xl px-3 text-[13.5px] transition-colors duration-150",
            active
              ? "bg-white/[0.08] font-semibold text-white"
              : "text-white/70 hover:bg-white/[0.05] hover:text-white",
          );
          return (
            <li key={item.label}>
              {item.to ? (
                <Link
                  to={item.to}
                  {...(item.to === "/dashboard" ? { search: { variant: "A" as const } } : {})}
                  className={cls}
                  aria-current={active ? "page" : undefined}
                >
                  {inner}
                </Link>
              ) : (
                <button
                  type="button"
                  className={cls}
                  onClick={item.soon ? () => showComingSoon(item.soon!) : undefined}
                >
                  {inner}
                </button>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function SidebarBody({ onClose }: { onClose?: () => void }) {
  const path = useRouterState({ select: (s) => s.location.pathname });
  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-navy-solid">
      {/* Night photograph, faded into the deep green at the foot of the rail */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[340px]">
        <img
          src={nightBuilding}
          alt=""
          loading="lazy"
          className="size-full object-cover object-bottom opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-solid via-navy-solid/70 to-navy-solid/30" />
      </div>

      <div className="relative flex items-center justify-between px-6 pt-7 pb-8">
        <Link to="/dashboard" search={{ variant: "A" }} aria-label="nook home">
          <Logo width={92} tone="white" />
        </Link>
        {onClose ? (
          <button
            onClick={onClose}
            aria-label="Close menu"
            className="flex size-9 items-center justify-center rounded-full text-white/70 hover:bg-white/10 hover:text-white"
          >
            <X className="size-5" />
          </button>
        ) : null}
      </div>

      <nav className="no-scrollbar relative flex flex-1 flex-col gap-7 overflow-y-auto px-3 pb-6">
        <NavGroup items={overview} path={path} />
        <NavGroup title="Book" items={book} path={path} />
        <NavGroup title="Manage" items={manage} path={path} />
      </nav>

      <div className="relative px-6 pt-4 pb-7">
        <p className="display text-[24px] leading-[1.15] text-white">
          Your
          <br />
          Private
          <br />
          Escape
        </p>
        <span className="sun-rule mt-3" />
      </div>
    </div>
  );
}

/** Fixed deep-green navigation rail (desktop). */
export function Sidebar({ hidden = false }: { hidden?: boolean }) {
  return (
    <>
      <aside
        className={cn(
          "not-print fixed inset-y-0 left-0 z-30 hidden w-[248px] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:block",
          hidden && "-translate-x-full",
        )}
        aria-hidden={hidden}
        inert={hidden}
      >
        <SidebarBody />
      </aside>
      <div
        className={cn(
          "not-print hidden shrink-0 transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:block",
          hidden ? "w-0" : "w-[248px]",
        )}
        aria-hidden="true"
      />
    </>
  );
}

/** Slide-in version of the rail for small screens. */
export function MobileSidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <div
      className={cn("fixed inset-0 z-50 lg:hidden", open ? "visible" : "invisible")}
      aria-hidden={!open}
    >
      <div
        onClick={onClose}
        className={cn(
          "absolute inset-0 bg-[#082F27]/40 backdrop-blur-[2px] transition-opacity duration-200",
          open ? "opacity-100" : "opacity-0",
        )}
      />
      <div
        className={cn(
          "absolute inset-y-0 left-0 w-[280px] max-w-[85vw] transition-transform duration-300 ease-out",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <SidebarBody onClose={onClose} />
      </div>
    </div>
  );
}
