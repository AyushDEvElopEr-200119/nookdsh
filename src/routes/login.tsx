import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useRef, type KeyboardEvent } from "react";
import { ArrowRight, BadgeCheck, Mail } from "lucide-react";
import dubaiSkyline from "@/assets/dubai-skyline.jpg";
import omanVilla from "@/assets/oman-villa.jpg";
import { Logo } from "@/components/brand/Logo";
import { Button, Segmented, TextInput } from "@/components/ui/primitives";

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
    <div className="grid min-h-screen bg-background lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
      {/* --------------------------------------------------------- photo */}
      <div className="relative hidden overflow-hidden bg-navy-solid lg:block">
        <img
          src={variant === "dubai" ? dubaiSkyline : omanVilla}
          alt=""
          className="slow-zoom absolute inset-0 size-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#082F27]/85 via-[#082F27]/20 to-[#082F27]/45" />
        <div className="relative flex h-full flex-col justify-between p-12 xl:p-16">
          <Logo width={200} tone="white" tagline />
          <div>
            <span className="sun-rule" />
            <p className="display mt-5 max-w-[420px] text-[44px] leading-[1.05] text-white">
              Your Private Escape
            </p>
          </div>
        </div>
      </div>

      {/* ---------------------------------------------------------- form */}
      <div className="flex flex-col justify-center px-6 py-12 sm:px-12 xl:px-20">
        <div className="stagger mx-auto w-full max-w-[420px]">
          <div className="lg:hidden">
            <Logo width={180} tagline />
          </div>

          <p className="eyebrow mt-10 lg:mt-0">Welcome to</p>
          <h1 className="mt-3 text-[48px] leading-[1.02] text-foreground sm:text-[56px]">
            Your Private
            <br />
            Escape
          </h1>
          <span className="sun-rule mt-6" />

          <Segmented
            className="mt-10 grid w-full grid-cols-2"
            size="md"
            value={mode}
            onChange={(key) => {
              setMode(key);
              setValue("");
              setError(null);
            }}
            options={[
              { value: "email", label: "Email ID" },
              { value: "employee", label: "Employee Number" },
            ]}
          />

          <TextInput
            className="mt-4 h-[54px]"
            invalid={!!error}
            leading={mode === "email" ? <Mail /> : <BadgeCheck />}
            placeholder={mode === "email" ? "Enter your email ID" : "Enter your employee number"}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            aria-label={mode === "email" ? "Email ID" : "Employee number"}
          />
          {error ? <p className="mt-2 text-xs text-destructive">{error}</p> : null}

          {otpSent ? (
            <div className="rise mt-6">
              <p className="mb-3 text-[13px] text-secondary-foreground">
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
                    className="display h-14 w-full min-w-0 rounded-xl border border-border bg-card text-center text-[24px] outline-none transition-[border-color,box-shadow] focus:border-gold-500 focus:shadow-[0_0_0_4px_rgba(2,99,78,0.1)]"
                  />
                ))}
              </div>
            </div>
          ) : null}

          {otpSent ? (
            <Link to="/dashboard" className="mt-6 block">
              <Button size="lg" className="w-full" icon={<ArrowRight className="size-4" />}>
                Verify &amp; Continue
              </Button>
            </Link>
          ) : (
            <Button
              size="lg"
              loading={loading}
              onClick={sendOtp}
              className="mt-6 w-full"
              icon={<ArrowRight className="size-4" />}
            >
              Send OTP
            </Button>
          )}

          <p className="mt-10 border-t border-border pt-6 text-[13px] text-secondary-foreground">
            Need help?{" "}
            <button className="font-semibold text-gold-500 hover:text-gold-700">
              Contact Support
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
