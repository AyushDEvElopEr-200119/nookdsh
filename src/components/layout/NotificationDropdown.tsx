import { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Bell, ArrowRight, HandCoins, Plane, Building2, FileText, Info } from "lucide-react";
import { IconBadge } from "@/components/ui/primitives";
import { cn } from "@/lib/utils";

type NotificationCategory = "all" | "travel" | "approvals" | "policy" | "system";

interface NotificationItem {
  id: string;
  category: "travel" | "approvals" | "policy" | "system";
  title: string;
  message: string;
  time: string;
  unread: boolean;
  tone: "brand" | "sun" | "muted" | "success";
  icon: typeof Bell;
  link?: string;
}

const initialNotifications: NotificationItem[] = [
  {
    id: "notif-1",
    category: "approvals",
    title: "Approval Required",
    message: "Your flight booking NK264876 to Bangalore requires approval.",
    time: "10 mins ago",
    unread: true,
    tone: "sun",
    icon: HandCoins,
    link: "/trips",
  },
  {
    id: "notif-2",
    category: "travel",
    title: "Flight Change",
    message: "Your flight to Dubai has been rescheduled. Check details.",
    time: "1 hour ago",
    unread: true,
    tone: "brand",
    icon: Plane,
    link: "/trips",
  },
  {
    id: "notif-3",
    category: "travel",
    title: "Hotel Booking Confirmed",
    message: "Your hotel booking at Rove Downtown Dubai is confirmed.",
    time: "3 hours ago",
    unread: false,
    tone: "success",
    icon: Building2,
    link: "/trips",
  },
  {
    id: "notif-4",
    category: "policy",
    title: "Policy Reminder",
    message: "Advance booking is required for international travel.",
    time: "1 day ago",
    unread: false,
    tone: "brand",
    icon: FileText,
    link: "/policies",
  },
  {
    id: "notif-5",
    category: "policy",
    title: "New Corporate Policy",
    message: "Updated hotel policy is now effective.",
    time: "2 days ago",
    unread: false,
    tone: "muted",
    icon: Info,
    link: "/policies",
  },
];

export function NotificationDropdown({ className }: { className?: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<NotificationCategory>("all");
  const [notifications, setNotifications] = useState<NotificationItem[]>(initialNotifications);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const unreadCount = notifications.filter((n) => n.unread).length;
  const count = (c: NotificationItem["category"]) =>
    notifications.filter((n) => n.category === c).length;

  const tabs: { key: NotificationCategory; label: string }[] = [
    { key: "all", label: `All (${unreadCount})` },
    { key: "travel", label: `Travel (${count("travel")})` },
    { key: "approvals", label: `Approvals (${count("approvals")})` },
    { key: "policy", label: `Policy (${count("policy")})` },
    { key: "system", label: `System (${count("system")})` },
  ];

  const filteredNotifications =
    activeTab === "all" ? notifications : notifications.filter((n) => n.category === activeTab);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    if (isOpen) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  const handleItemClick = (item: NotificationItem) => {
    setNotifications((prev) => prev.map((n) => (n.id === item.id ? { ...n, unread: false } : n)));
    setIsOpen(false);
    if (item.link) navigate({ to: item.link as any });
  };

  return (
    <div className={cn("relative inline-block text-left", className)} ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "relative flex size-10 items-center justify-center rounded-full text-foreground transition-colors hover:bg-muted",
          isOpen && "bg-muted",
        )}
        aria-label={`${unreadCount} Unread notifications`}
        aria-expanded={isOpen}
      >
        <Bell className="size-[19px]" strokeWidth={1.75} />
        {unreadCount > 0 && (
          <span className="absolute top-1.5 right-1.5 flex size-4 items-center justify-center rounded-full bg-sun text-[9.5px] font-bold text-white ring-2 ring-background">
            {unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="animate-in fade-in slide-in-from-top-1 absolute top-full right-[-88px] z-50 mt-3 w-[calc(100vw-24px)] max-w-[420px] origin-top-right rounded-2xl border border-border bg-card shadow-float duration-150 sm:right-0">
          <div className="flex items-end justify-between px-6 pt-6 pb-4">
            <div>
              <p className="eyebrow mb-1">Inbox</p>
              <h3 className="display text-[24px] text-foreground">Notifications</h3>
            </div>
            <button
              onClick={markAllAsRead}
              className="pb-1 text-[12.5px] font-semibold text-gold-500 transition-colors hover:text-gold-700"
            >
              Mark all as read
            </button>
          </div>

          <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto px-6 pb-3">
            {tabs.map((t) => (
              <button
                key={t.key}
                onClick={() => setActiveTab(t.key)}
                className={cn(
                  "h-7 shrink-0 rounded-full px-3 text-[12px] whitespace-nowrap transition-colors",
                  activeTab === t.key
                    ? "bg-gold-500 font-semibold text-white"
                    : "bg-muted font-medium text-secondary-foreground hover:text-foreground",
                )}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="no-scrollbar max-h-[360px] overflow-y-auto border-t border-border px-3 py-2">
            {filteredNotifications.length === 0 ? (
              <div className="py-10 text-center text-[13px] text-secondary-foreground">
                No notifications in this category.
              </div>
            ) : (
              filteredNotifications.map((item) => {
                const ItemIcon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleItemClick(item)}
                    className="group flex w-full items-start gap-3.5 rounded-xl px-3 py-3 text-left transition-colors hover:bg-row-hover"
                  >
                    <IconBadge tone={item.tone} size="sm">
                      <ItemIcon />
                    </IconBadge>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between gap-3">
                        <h4 className="text-[13.5px] leading-snug font-semibold text-foreground">
                          {item.title}
                        </h4>
                        <span className="shrink-0 text-[11px] text-muted-foreground">
                          {item.time}
                        </span>
                      </div>
                      <p className="mt-0.5 line-clamp-2 text-[12.5px] leading-snug text-secondary-foreground">
                        {item.message}
                      </p>
                    </div>
                    <span
                      className={cn(
                        "mt-1.5 size-1.5 shrink-0 rounded-full",
                        item.unread ? "bg-sun" : "bg-transparent",
                      )}
                    />
                  </button>
                );
              })
            )}
          </div>

          <div className="border-t border-border p-3">
            <Link
              to="/notifications"
              onClick={() => setIsOpen(false)}
              className="group flex h-10 w-full items-center justify-center gap-1.5 rounded-full text-[13px] font-semibold text-gold-700 transition-colors hover:bg-gold-50"
            >
              View All Notifications
              <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
