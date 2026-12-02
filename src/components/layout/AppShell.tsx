import { useEffect, useState, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { CircleHelp, Menu, Search, ShieldCheck, TicketCheck } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { ComingSoonHost } from "@/components/layout/ComingSoon";
import { NotificationDropdown } from "@/components/layout/NotificationDropdown";
import { MobileSidebar, Sidebar } from "@/components/layout/Sidebar";
import { UserProfileMenu } from "@/components/layout/UserProfileMenu";
import { cn } from "@/lib/utils";

const RAIL_KEY = "nook:sidebar-hidden";

export type ShellUser = { initials: string; name: string; empId?: string; email?: string };

function TopLink({
  to,
  icon: Icon,
  label,
  active,
}: {
  to: string;
  icon: typeof Search;
  label: string;
  active: boolean;
}) {
  return (
    <Link
      to={to}
      className={cn(
        "hidden h-9 items-center gap-2 rounded-full px-3.5 text-[13.5px] transition-colors md:flex",
        active
          ? "bg-gold-50 font-semibold text-gold-700"
          : "text-secondary-foreground hover:bg-muted hover:text-foreground",
      )}
    >
      <Icon className="size-4" />
      {label}
    </Link>
  );
}

/**
 * The one layout every signed-in page shares: a deep-green rail on the left and a
 * quiet top bar with search, shortcuts, notifications and the account menu.
 */
export function AppShell({
  user,
  children,
  className,
  bleed,
}: {
  user?: ShellUser;
  children: ReactNode;
  className?: string;
  /** Content rendered edge to edge directly under the top bar (e.g. a hero). */
  bleed?: ReactNode;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [railHidden, setRailHidden] = useState(false);
  const path = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => setMenuOpen(false), [path]);

  // Remember whether the desktop sidebar was hidden.
  useEffect(() => {
    setRailHidden(window.localStorage.getItem(RAIL_KEY) === "1");
  }, []);

  const toggleMenu = () => {
    if (window.matchMedia("(min-width: 1024px)").matches) {
      setRailHidden((h) => {
        window.localStorage.setItem(RAIL_KEY, h ? "0" : "1");
        return !h;
      });
    } else {
      setMenuOpen(true);
    }
  };

  return (
    <div className="flex min-h-screen w-full bg-background">
      <Sidebar hidden={railHidden} />
      <MobileSidebar open={menuOpen} onClose={() => setMenuOpen(false)} />
      <ComingSoonHost />

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="not-print sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md">
          <div className="flex h-[68px] items-center gap-4 px-5 sm:px-8 xl:px-10">
            <button
              onClick={toggleMenu}
              aria-label={railHidden ? "Show menu" : "Toggle menu"}
              aria-expanded={!railHidden}
              className="-ml-2 flex size-10 shrink-0 items-center justify-center rounded-full text-foreground transition-colors hover:bg-muted"
            >
              <Menu className="size-5" />
            </button>
            <Link
              to="/dashboard"
              search={{ variant: "A" }}
              className={cn("animate-in fade-in duration-300", !railHidden && "lg:hidden")}
              aria-label="nook home"
            >
              <Logo width={68} />
            </Link>

            <label className="group hidden h-10 max-w-[420px] flex-1 items-center gap-2.5 rounded-full border border-border bg-card px-4 transition-[border-color,box-shadow] focus-within:border-gold-500 focus-within:shadow-[0_0_0_4px_rgba(2,99,78,0.08)] sm:flex">
              <Search className="size-4 shrink-0 text-muted-foreground" />
              <input
                aria-label="Search flights or hotels"
                placeholder="Search flights or hotels by city, airport or hotel name..."
                className="h-full w-full bg-transparent text-[13.5px] outline-none placeholder:text-muted-foreground"
              />
            </label>

            <div className="ml-auto flex items-center gap-1 sm:gap-2">
              <TopLink
                to="/policies"
                icon={ShieldCheck}
                label="Corporate Policies"
                active={path.startsWith("/policies")}
              />
              <TopLink
                to="/trips"
                icon={TicketCheck}
                label="My Trips"
                active={path.startsWith("/trips")}
              />
              <button className="hidden h-9 items-center gap-2 rounded-full px-3.5 text-[13.5px] text-secondary-foreground transition-colors hover:bg-muted hover:text-foreground xl:flex">
                <CircleHelp className="size-4" />
                Help
              </button>
              <span className="mx-1 hidden h-6 w-px bg-border md:block" />
              <NotificationDropdown />
              <UserProfileMenu {...(user ? { user } : {})} />
            </div>
          </div>
        </header>

        {bleed}

        <main className={cn("w-full flex-1 px-5 py-8 sm:px-8 xl:px-10 xl:py-10", className)}>
          {children}
        </main>
      </div>
    </div>
  );
}
