import { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { ChevronDown, User, LogOut, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface UserProfileMenuProps {
  user?: {
    initials: string;
    name: string;
    empId?: string;
    email?: string;
  };
  className?: string;
}

export function UserProfileMenu({
  user = {
    initials: "AZ",
    name: "Azim",
    empId: "EMP001",
    email: "azim@dcbank.com",
  },
  className,
}: UserProfileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    if (isOpen) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  const handleLogout = () => {
    setIsLogoutModalOpen(false);
    setIsOpen(false);
    navigate({ to: "/login", search: { variant: "A" } as any });
  };

  return (
    <div className={cn("relative inline-block text-left", className)} ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "flex items-center gap-2.5 rounded-full py-1 pr-2.5 pl-1 transition-colors hover:bg-muted",
          isOpen && "bg-muted",
        )}
        aria-expanded={isOpen}
        aria-haspopup="true"
        aria-label="User account menu"
      >
        <span className="flex size-8 items-center justify-center rounded-full bg-navy-solid text-[12px] font-semibold tracking-wide text-white">
          {user.initials}
        </span>
        <span className="hidden text-[13.5px] font-semibold text-foreground sm:inline">
          {user.name}
        </span>
        <ChevronDown
          className={cn(
            "hidden size-3.5 text-muted-foreground transition-transform duration-200 sm:block",
            isOpen && "rotate-180",
          )}
        />
      </button>

      {isOpen && (
        <div className="animate-in fade-in slide-in-from-top-1 absolute top-full right-0 z-50 mt-3 w-[260px] origin-top-right overflow-hidden rounded-2xl border border-border bg-card shadow-float duration-150">
          <div className="flex items-center gap-3 bg-surface-tint px-5 py-5">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-navy-solid text-[14px] font-semibold text-white">
              {user.initials}
            </span>
            <div className="min-w-0 flex-1">
              <h4 className="truncate text-[15px] leading-tight font-semibold text-foreground">
                {user.name}
              </h4>
              <p className="mt-1 text-[12px] leading-tight text-secondary-foreground">
                {user.empId || "EMP001"}
              </p>
              <p className="mt-0.5 truncate text-[12px] leading-tight text-muted-foreground">
                {user.email || "azim@dcbank.com"}
              </p>
            </div>
          </div>

          <div className="border-t border-border p-2">
            <Link
              to="/profile"
              onClick={() => setIsOpen(false)}
              className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-[13.5px] font-medium text-foreground transition-colors hover:bg-muted"
            >
              <User className="size-4 text-secondary-foreground" />
              <span>My Profile</span>
            </Link>
            <button
              onClick={() => {
                setIsOpen(false);
                setIsLogoutModalOpen(true);
              }}
              className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-[13.5px] font-medium text-foreground transition-colors hover:bg-muted"
            >
              <LogOut className="size-4 text-secondary-foreground" />
              <span>Log Out</span>
            </button>
          </div>
        </div>
      )}

      {isLogoutModalOpen && (
        <LogoutConfirmationModal
          onClose={() => setIsLogoutModalOpen(false)}
          onConfirm={handleLogout}
        />
      )}
    </div>
  );
}

export function LogoutConfirmationModal({
  onClose,
  onConfirm,
}: {
  onClose: () => void;
  onConfirm: () => void;
}) {
  return (
    <div className="animate-in fade-in fixed inset-0 z-50 flex items-center justify-center bg-[#082F27]/45 p-4 backdrop-blur-[3px] duration-200">
      <div className="animate-in zoom-in-95 relative w-full max-w-[400px] rounded-3xl border border-border bg-card p-8 text-center shadow-float duration-200">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 flex size-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          aria-label="Close"
        >
          <X className="size-4" />
        </button>

        <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-[#FDECEC] text-destructive">
          <LogOut className="size-6" />
        </div>

        <h3 className="display mt-5 text-[26px] text-foreground">
          Are you sure you want to log out?
        </h3>
        <p className="mt-2 text-[14px] leading-relaxed text-secondary-foreground">
          You will be signed out from your nook account.
        </p>

        <div className="mt-7 flex items-center gap-3">
          <button
            onClick={onClose}
            className="h-11 flex-1 rounded-full border border-border text-[14px] font-semibold text-foreground transition-colors hover:bg-muted"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="h-11 flex-1 rounded-full bg-gold-500 text-[14px] font-semibold text-white transition-colors hover:bg-gold-700"
          >
            Log Out
          </button>
        </div>
      </div>
    </div>
  );
}
