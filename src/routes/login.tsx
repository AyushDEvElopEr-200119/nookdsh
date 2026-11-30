import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useRef, type KeyboardEvent } from "react";
import { ArrowRight, BadgeCheck, Mail } from "lucide-react";
import dubaiSkyline from "@/assets/dubai-skyline.jpg";
import omanVilla from "@/assets/oman-villa.jpg";
import { Logo } from "@/components/brand/Logo";
import { Button, TextInput } from "@/components/ui/primitives";
import { cn } from "@/lib/utils";

type Variant = "dubai" | "sky";

export const Route = createFileRoute("/login")({
  validateSearch: (search: Record<string, unknown>) => ({
    variant: (search.variant === "dubai" ? "dubai" : "sky") as Variant,
  }),
  head: () => ({
    meta: [
      { title: "Sign in | nook" },
      {
        name: "description",
        content:
          "Sign in to nook with your work email or employee number to book policy-compliant corporate flights and hotels.",
      },
      { property: "og:title", content: "Sign in | nook" },
      {
        property: "og:description",
        content:
          "Smarter business travel: corporate fares, policy checks and approvals in one place.",
      },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const { variant } = Route.useSearch();
  const [mode, setMode] = useState<"email" | "employee">("email");
  const [value, setValue] = useState("");
  const [loading, setLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);

  const otpRefs = useRef<Array<HTMLInputElement | null>>([]);

  const focusOtp = (i: number) => otpRefs.current[Math.max(0, Math.min(i, 5))]?.focus();

  /** Writes digits starting at box `start`, then moves to the box after the last one. */
  const fillOtp = (start: number, digits: string) => {
    const chars = digits.slice(0, 6 - start).split("");
    setOtp((prev) => prev.map((d, i) => chars[i - start] ?? d));
    focusOtp(start + chars.length);
  };

  const handleOtpChange = (i: number, raw: string) => {
    let digits = raw.replace(/\D/g, "");
    if (!digits) {
      if (!raw) setOtp((prev) => prev.map((d, j) => (j === i ? "" : d)));
      return;
    }
    // Typed next to an existing digit: keep only the new one.
    if (digits.length === 2 && otp[i]) digits = digits.replace(otp[i], "");
    fillOtp(i, digits);
  };

  const handleOtpKeyDown = (i: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !otp[i] && i > 0) {
      e.preventDefault();
      setOtp((prev) => prev.map((d, j) => (j === i - 1 ? "" : d)));
      focusOtp(i - 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      focusOtp(i - 1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      focusOtp(i + 1);
    } else if (otp[i] && e.key === otp[i]) {
      // Same digit again fires no change event, so advance here.
      e.preventDefault();
      focusOtp(i + 1);
    }
  };

  const sendOtp = () => {
    const ok =
      mode === "email" ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) : /^[A-Za-z0-9]{4,}$/.test(value);
    if (!ok) {
      setError(mode === "email" ? "Enter a valid email ID" : "Enter a valid employee number");
      return;
    }
    setError(null);
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      setOtpSent(true);
    }, 900);
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#F8F7F3] p-2 sm:p-4">
      {/* layered cream waves */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        preserveAspectRatio="none"
        viewBox="0 0 1000 700"
        aria-hidden="true"
      >
        <path
          d="M0 120C160 60 250 210 420 170 560 138 640 20 760 0V700H0z"
          fill="#FFFFFF"
          opacity="0.55"
        />
        <path
          d="M0 620C140 560 260 690 430 660 590 632 700 700 820 690V700H0z"
          fill="#FFFFFF"
          opacity="0.7"
        />
      </svg>

      <div className="relative grid min-h-[calc(100vh-1rem)] overflow-hidden rounded-sm border border-[#E5E1DC] bg-[#FCFAF7] shadow-[0_2px_12px_rgba(16,36,31,0.06)] sm:min-h-[calc(100vh-2rem)] lg:grid-cols-[minmax(0,0.93fr)_minmax(0,1.07fr)]">
        {/* ---------------------------------------------------------- form */}
        <div className="relative z-10 flex flex-col justify-center px-6 py-10 sm:px-12 lg:pl-[clamp(48px,7vw,96px)] lg:pr-8">
          <div className="stagger w-full max-w-[420px] lg:translate-y-8">
            <Logo width={230} tagline />

            <p className="mt-7 text-[27px] font-normal text-navy lg:mt-[38px]">Welcome to</p>
            <h1 className="mt-0.5 text-[44px] leading-[1.02] font-bold tracking-[-0.035em] text-navy sm:text-[46px]">
              Your Private
              <br />
              Escape
            </h1>

            <div className="mt-7 grid h-[46px] grid-cols-2 overflow-hidden rounded-md">
              {(
                [
                  ["email", "Email ID"],
                  ["employee", "Employee Number"],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  onClick={() => {
                    setMode(key);
                    setValue("");
                    setError(null);
                  }}
                  className={cn(
                    "text-[14px] transition-colors duration-150",
                    mode === key
                      ? "bg-gold-100 font-medium text-gold-700"
                      : "bg-muted text-secondary-foreground hover:text-foreground",
                  )}
                >
                  {label}
                </button>
              ))}
            </div>

            <TextInput
              className="mt-4 h-[54px]"
              invalid={!!error}
              leading={mode === "email" ? <Mail /> : <BadgeCheck />}
              placeholder={mode === "email" ? "Enter your email ID" : "Enter your employee number"}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              aria-label={mode === "email" ? "Email ID" : "Employee number"}
            />
            {error ? <p className="mt-1 text-xs text-destructive">{error}</p> : null}

            {otpSent ? (
              <div className="rise mt-4">
                <p className="mb-2 text-[13px] text-secondary-foreground">
                  Enter the 6-digit code we sent to {value}
                </p>
                <div className="stagger flex gap-2.5">
                  {otp.map((digit, i) => (
                    <input
                      key={i}
                      ref={(el) => {
                        otpRefs.current[i] = el;
                      }}
                      value={digit}
                      autoFocus={i === 0}
                      inputMode="numeric"
                      autoComplete={i === 0 ? "one-time-code" : "off"}
                      aria-label={`OTP digit ${i + 1}`}
                      onChange={(e) => handleOtpChange(i, e.target.value)}
                      onKeyDown={(e) => handleOtpKeyDown(i, e)}
                      onFocus={(e) => e.target.select()}
                      onPaste={(e) => {
                        e.preventDefault();
                        const digits = e.clipboardData.getData("text").replace(/\D/g, "");
                        if (digits) fillOtp(digits.length >= 6 ? 0 : i, digits);
                      }}
                      className="h-12 w-12 rounded-md border border-border bg-card text-center text-lg font-semibold outline-none focus:border-gold-500 focus:shadow-[0_0_0_3px_rgba(2,99,78,0.2)]"
                    />
                  ))}
                </div>
              </div>
            ) : null}

            {otpSent ? (
              <Link to="/dashboard" className="mt-4 block">
                <Button size="lg" className="w-full" icon={<ArrowRight className="size-5" />}>
                  Verify &amp; Continue
                </Button>
              </Link>
            ) : (
              <Button
                size="lg"
                loading={loading}
                onClick={sendOtp}
                className="mt-5 h-[54px] w-full rounded-md"
                icon={<ArrowRight className="size-5" />}
              >
                Send OTP
              </Button>
            )}

            <p className="mt-7 text-[13px] text-foreground">
              Need help?{" "}
              <button className="font-medium text-link hover:underline">Contact Support</button>
            </p>
          </div>
        </div>

        {/* --------------------------------------------------------- photo */}
        <div className="relative hidden min-h-[calc(100vh-2rem)] lg:block">
          <svg className="absolute size-0" aria-hidden="true">
            <clipPath id="login-wave" clipPathUnits="objectBoundingBox">
              <path d="M0.1 0C0.02 0.16 0.13 0.3 0.1 0.45 0.07 0.62 -0.03 0.74 0.05 0.9 0.09 0.97 0.1 0.99 0.1 1H1V0z" />
            </clipPath>
          </svg>
          <div className="absolute inset-0" style={{ clipPath: "url(#login-wave)" }}>
            <img
              src={variant === "dubai" ? dubaiSkyline : omanVilla}
              alt=""
              className="slow-zoom size-full object-cover object-center"
            />
          </div>
        </div>
      </div>
    </div>
  );
}