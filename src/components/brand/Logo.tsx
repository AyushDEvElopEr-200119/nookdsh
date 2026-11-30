import { cn } from "@/lib/utils";
const logo = "/brand/nook-logo.svg";
const logoWhite = "/brand/nook-logo-white.svg";
const lockup = "/brand/nook-lockup.svg";
const lockupWhite = "/brand/nook-lockup-white.svg";

type LogoProps = {
  width?: number;
  tone?: "green" | "white";
  /** Adds the Arabic name and the "Your Private Escape" tagline. */
  tagline?: boolean;
  className?: string;
};

export function Logo({ width = 100, tone = "green", tagline = false, className }: LogoProps) {
  const src = tagline
    ? tone === "white"
      ? lockupWhite
      : lockup
    : tone === "white"
      ? logoWhite
      : logo;
  return (
    <img
      src={src}
      alt="nook"
      className={cn("inline-block h-auto max-w-full", className)}
      style={{ width: `${width}px` }}
    />
  );
}
