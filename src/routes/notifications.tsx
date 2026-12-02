import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import {
  Bell,
  CheckCheck,
  ChevronRight,
  Filter,
  HandCoins,
  Plane,
  Building2,
  FileText,
  Info,
  Lock,
  Search,
  Trash2,
  ArrowRight,
  X,
} from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { IconBadge, PageHeader } from "@/components/ui/primitives";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/notifications")({
  head: () => ({
    meta: [
      { title: "Notifications | nook — Your Private Escape" },
      {
        name: "description",
        content:
          "Stay updated on your flight schedules, approval requests, hotel confirmations, and corporate policy changes.",
      },
    ],
  }),
  component: NotificationsCenterPage,
});

type NotificationCategory = "all" | "travel" | "approvals" | "policy" | "system";

interface FullNotificationItem {
  id: string;
  category: "travel" | "approvals" | "policy" | "system";
  title: string;
  message: string;
  time: string;
  group: "Today" | "Yesterday" | "Earlier This Week";
  unread: boolean;
  tone: "brand" | "sun" | "muted" | "success";
  icon: typeof Bell;
  actionLabel?: string;
  link?: string;
  details?: {
    description: string;
    referenceCode?: string;
    actionType?: string;
    date?: string;
  };
}

const initialAllNotifications: FullNotificationItem[] = [
  {
    id: "notif-1",
    category: "approvals",
    title: "Approval Required",
    message:
      "Your flight booking NK264876 to Bangalore requires manager sign-off because it exceeds the standard domestic budget limit.",
    time: "10 mins ago",
    group: "Today",
    unread: true,
    tone: "sun",
    icon: HandCoins,
    actionLabel: "Review Booking",
    link: "/trips",
    details: {
      description:
        "Flight reservation for MCT → BLR on 03 Dec 2026 with Air India AI972 ($680). Awaiting approval from Finance Manager.",
      referenceCode: "NK264876",
      date: "03 Dec 2026",
    },
  },
  {
    id: "notif-2",
    category: "travel",
    title: "Flight Schedule Change",
    message:
      "Your flight to Dubai (Oman Air WY611) has been rescheduled by 15 minutes. Check updated boarding schedule.",
    time: "1 hour ago",
    group: "Today",
    unread: true,
    tone: "brand",
    icon: Plane,
    actionLabel: "View Itinerary",
    link: "/trips",
    details: {
      description:
        "Departure updated from 09:45 AM to 10:00 AM from Muscat International Airport (MCT) Terminal 1, Gate B14.",
      referenceCode: "NK264875",
      date: "12 Nov 2026",
    },
  },
  {
    id: "notif-3",
    category: "travel",
    title: "Hotel Booking Confirmed",
    message:
      "Your corporate hotel reservation at Rove Downtown Dubai has been confirmed with complimentary breakfast and free cancellation.",
    time: "3 hours ago",
    group: "Today",
    unread: false,
    tone: "success",
    icon: Building2,
    actionLabel: "View Voucher",
    link: "/trips",
    details: {
      description:
        "Check-in: 12 Nov 2026, 2:00 PM. Room: Rover King Room (City View). Confirmation Voucher Code: RD-998241.",
      referenceCode: "RD-998241",
      date: "12 Nov – 15 Nov 2026",
    },
  },
  {
    id: "notif-4",
    category: "policy",
    title: "Travel Policy Reminder",
    message:
      "Advance booking is required for international travel. Please book international sectors at least 14 days in advance.",
    time: "1 day ago",
    group: "Yesterday",
    unread: false,
    tone: "brand",
    icon: FileText,
    actionLabel: "Read Policy",
    link: "/policies",
    details: {
      description:
        "Bookings created under 7 days before departure now require automated VP approval per Q4 2026 corporate travel policy.",
      referenceCode: "POL-ADV-26",
    },
  },
  {
    id: "notif-5",
    category: "policy",
    title: "New Corporate Hotel Rates Effective",
    message:
      "New negotiated partner rates for Taj MG Road and Hilton London have been loaded into your corporate booking engine.",
    time: "2 days ago",
    group: "Earlier This Week",
    unread: false,
    tone: "muted",
    icon: Info,
    actionLabel: "Explore Hotels",
    link: "/hotels",
    details: {
      description:
        "Save up to 25% on standard flexible rates with executive lounge access included for business travellers.",
      referenceCode: "CORP-HTL-2026",
    },
  },
  {
    id: "notif-6",
    category: "system",
    title: "Two-Factor Authentication Confirmed",
    message: "A new secure sign-in session was recognized from Windows PC in Muscat, Oman.",
    time: "4 days ago",
    group: "Earlier This Week",
    unread: false,
    tone: "muted",
    icon: Lock,
    actionLabel: "Security Settings",
    link: "/profile",
    details: {
      description: "IP: 195.144.20.12, Muscat, Oman. Device: Windows PC (Chrome 128.0).",
      referenceCode: "SEC-LOG-891",
    },
  },
];

export function NotificationsCenterPage() {
  const [activeTab, setActiveTab] = useState<NotificationCategory>("all");
  const [notifications, setNotifications] =
    useState<FullNotificationItem[]>(initialAllNotifications);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedNotif, setSelectedNotif] = useState<FullNotificationItem | null>(null);
  const [onlyUnread, setOnlyUnread] = useState(false);
  const navigate = useNavigate();

  const unreadCount = notifications.filter((n) => n.unread).length;
  const count = (c: FullNotificationItem["category"]) =>
    notifications.filter((n) => n.category === c).length;

  const tabs: { key: NotificationCategory; label: string; n: number }[] = [
    { key: "all", label: "All", n: notifications.length },
    { key: "travel", label: "Travel", n: count("travel") },
    { key: "approvals", label: "Approvals", n: count("approvals") },
    { key: "policy", label: "Policy", n: count("policy") },
    { key: "system", label: "System", n: count("system") },
  ];

  const filtered = notifications.filter((n) => {
    const matchesTab = activeTab === "all" || n.category === activeTab;
    const q = searchQuery.toLowerCase();
    const matchesSearch = n.title.toLowerCase().includes(q) || n.message.toLowerCase().includes(q);
    const matchesUnread = !onlyUnread || n.unread;
    return matchesTab && matchesSearch && matchesUnread;
  });

  const groups: ("Today" | "Yesterday" | "Earlier This Week")[] = [
    "Today",
    "Yesterday",
    "Earlier This Week",
  ];

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  const markItemAsRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, unread: false } : n)));
  };

  const deleteNotification = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  return (
    <AppShell>
      <div className="rise mx-auto max-w-[1040px]">
        <PageHeader
          eyebrow={
            unreadCount > 0 ? (
              <span className="inline-flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-sun" />
                {unreadCount} Unread
              </span>
            ) : (
              "Inbox"
            )
          }
          title="Notifications Center"
          lead="Stay updated on flight changes, approvals, vouchers, and corporate policies."
          action={
            <div className="flex flex-wrap items-center gap-2">
              {unreadCount > 0 && (
                <button
                  onClick={markAllAsRead}
                  className="inline-flex h-10 items-center gap-2 rounded-full border border-gold-500/40 px-4 text-[13px] font-semibold text-gold-700 transition-colors hover:bg-gold-50"
                >
                  <CheckCheck className="size-4" />
                  Mark all as read
                </button>
              )}
              <button
                onClick={() => setOnlyUnread(!onlyUnread)}
                className={cn(
                  "inline-flex h-10 items-center gap-2 rounded-full px-4 text-[13px] font-semibold transition-colors",
                  onlyUnread
                    ? "bg-navy-solid text-white"
                    : "border border-border text-secondary-foreground hover:bg-muted",
                )}
              >
                <Filter className="size-3.5" />
                {onlyUnread ? "Showing Unread" : "Filter Unread"}
              </button>
            </div>
          }
        />

        <div className="mt-10 flex flex-col gap-4 border-b border-border md:flex-row md:items-end md:justify-between">
          <div className="no-scrollbar -mb-px flex items-center gap-6 overflow-x-auto">
            {tabs.map((t) => (
              <button
                key={t.key}
                onClick={() => setActiveTab(t.key)}
                className={cn(
                  "relative h-11 shrink-0 text-[14px] whitespace-nowrap transition-colors",
                  activeTab === t.key
                    ? "font-semibold text-foreground"
                    : "text-secondary-foreground hover:text-foreground",
                )}
              >
                {t.label}
                <span className="ml-1.5 text-[12px] text-muted-foreground">{t.n}</span>
                {activeTab === t.key ? (
                  <span className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-gold-500" />
                ) : null}
              </button>
            ))}
          </div>

          <label className="relative mb-3 w-full md:w-[260px]">
            <Search className="absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search notifications..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-10 w-full rounded-full border border-border bg-card pr-4 pl-10 text-[13.5px] outline-none placeholder:text-muted-foreground focus:border-gold-500"
            />
          </label>
        </div>

        <div className="mt-8 space-y-10">
          {filtered.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-border p-14 text-center">
              <Bell className="mx-auto size-8 text-muted-foreground" strokeWidth={1.5} />
              <h3 className="display mt-4 text-[24px]">No notifications found</h3>
              <p className="mt-1 text-[13.5px] text-secondary-foreground">
                {onlyUnread
                  ? "You have no unread notifications right now."
                  : "Try clearing your search query or switching tabs."}
              </p>
            </div>
          ) : (
            groups.map((grp) => {
              const grpItems = filtered.filter((item) => item.group === grp);
              if (grpItems.length === 0) return null;

              return (
                <section key={grp}>
                  <h3 className="eyebrow mb-3 px-1">{grp}</h3>
                  <div className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
                    {grpItems.map((item) => {
                      const ItemIcon = item.icon;
                      return (
                        <div
                          key={item.id}
                          onClick={() => {
                            markItemAsRead(item.id);
                            setSelectedNotif(item);
                          }}
                          className="group relative flex cursor-pointer items-start gap-4 p-5 transition-colors hover:bg-row-hover sm:p-6"
                        >
                          {item.unread && (
                            <span className="absolute top-0 bottom-0 left-0 w-[3px] bg-sun" />
                          )}
                          <IconBadge tone={item.tone}>
                            <ItemIcon />
                          </IconBadge>

                          <div className="min-w-0 flex-1 pr-2">
                            <div className="flex items-baseline gap-2">
                              <h4 className="truncate text-[15px] font-semibold text-foreground">
                                {item.title}
                              </h4>
                              {item.unread && (
                                <span className="size-1.5 shrink-0 rounded-full bg-sun" />
                              )}
                            </div>
                            <p className="mt-1 text-[13.5px] leading-relaxed text-secondary-foreground">
                              {item.message}
                            </p>
                            {item.actionLabel && (
                              <span className="mt-3 inline-flex items-center gap-1 text-[12.5px] font-semibold text-gold-500 transition-colors group-hover:text-gold-700">
                                {item.actionLabel}
                                <ArrowRight className="size-3 transition-transform group-hover:translate-x-0.5" />
                              </span>
                            )}
                          </div>

                          <div className="flex shrink-0 flex-col items-end gap-2 pt-0.5">
                            <span className="text-[12px] whitespace-nowrap text-muted-foreground">
                              {item.time}
                            </span>
                            <div className="flex items-center gap-1">
                              <button
                                onClick={(e) => deleteNotification(item.id, e)}
                                title="Dismiss notification"
                                className="rounded-full p-1.5 text-muted-foreground opacity-0 transition-all group-hover:opacity-100 hover:bg-muted hover:text-destructive"
                              >
                                <Trash2 className="size-3.5" />
                              </button>
                              <ChevronRight className="size-4 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:text-foreground" />
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>
              );
            })
          )}
        </div>
      </div>

      {selectedNotif && (
        <div className="animate-in fade-in fixed inset-0 z-50 flex items-center justify-center bg-[#082F27]/45 p-4 backdrop-blur-[3px] duration-200">
          <div className="animate-in zoom-in-95 relative w-full max-w-lg rounded-3xl border border-border bg-card p-8 shadow-float duration-200">
            <button
              onClick={() => setSelectedNotif(null)}
              className="absolute top-5 right-5 flex size-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <X className="size-4" />
            </button>

            <IconBadge tone={selectedNotif.tone} size="lg">
              <selectedNotif.icon />
            </IconBadge>
            <h3 className="display mt-5 text-[28px] text-foreground">{selectedNotif.title}</h3>
            <span className="mt-1 block text-[12.5px] text-muted-foreground">
              {selectedNotif.time}
            </span>

            <p className="mt-5 text-[14px] leading-relaxed text-secondary-foreground">
              {selectedNotif.message}
            </p>

            {selectedNotif.details && (
              <div className="mt-5 rounded-2xl border border-border bg-surface-tint p-5">
                <span className="eyebrow block">Event Particulars</span>
                <p className="mt-2 text-[13.5px] leading-relaxed font-medium text-foreground">
                  {selectedNotif.details.description}
                </p>
                {selectedNotif.details.referenceCode && (
                  <p className="mt-3 text-[12px] text-secondary-foreground">
                    Reference Code:{" "}
                    <strong className="font-semibold text-foreground">
                      {selectedNotif.details.referenceCode}
                    </strong>
                  </p>
                )}
              </div>
            )}

            <div className="mt-7 flex gap-3">
              <button
                onClick={() => setSelectedNotif(null)}
                className="h-11 flex-1 rounded-full border border-border text-[14px] font-semibold text-foreground transition-colors hover:bg-muted"
              >
                Dismiss
              </button>
              {selectedNotif.link && (
                <button
                  onClick={() => {
                    const dest = selectedNotif.link;
                    setSelectedNotif(null);
                    navigate({ to: dest as any });
                  }}
                  className="inline-flex h-11 flex-1 items-center justify-center gap-1.5 rounded-full bg-gold-500 text-[14px] font-semibold text-white transition-colors hover:bg-gold-700"
                >
                  {selectedNotif.actionLabel || "View Page"}
                  <ArrowRight className="size-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
}
