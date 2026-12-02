import type { ReactNode } from "react";
import { CheckCircle2, X } from "lucide-react";
import { cn } from "@/lib/utils";

/** Shared input styling for form fields inside modals. */
export const modalInput =
  "h-11 w-full rounded-xl border border-border bg-card px-3.5 text-[14px] text-foreground outline-none transition-[border-color,box-shadow] placeholder:text-muted-foreground hover:border-[#D6D3C9] focus:border-gold-500 focus:shadow-[0_0_0_4px_rgba(2,99,78,0.1)]";

export function ModalLabel({ children }: { children: ReactNode }) {
  return (
    <label className="mb-1.5 block text-[12px] font-medium tracking-wide text-secondary-foreground">
      {children}
    </label>
  );
}

/** Centered dialog on a softened deep-green backdrop. */
export function Modal({
  title,
  description,
  eyebrow,
  onClose,
  children,
  size = "md",
  className,
}: {
  title: ReactNode;
  description?: ReactNode;
  eyebrow?: ReactNode;
  onClose: () => void;
  children: ReactNode;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}) {
  return (
    <div
      className="animate-in fade-in fixed inset-0 z-50 flex items-center justify-center bg-[#082F27]/45 p-4 backdrop-blur-[3px] duration-200"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
        className={cn(
          "animate-in zoom-in-95 relative max-h-[calc(100vh-32px)] w-full overflow-y-auto rounded-3xl border border-border bg-card p-7 shadow-float duration-200 sm:p-8",
          size === "sm" && "max-w-md",
          size === "md" && "max-w-lg",
          size === "lg" && "max-w-2xl",
          size === "xl" && "max-w-4xl",
          className,
        )}
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-5 right-5 flex size-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <X className="size-4" />
        </button>

        {eyebrow ? <p className="eyebrow mb-2">{eyebrow}</p> : null}
        <h3 className="display pr-10 text-[28px] text-foreground">{title}</h3>
        {description ? (
          <p className="mt-2 text-[13.5px] leading-relaxed text-secondary-foreground">
            {description}
          </p>
        ) : null}
        <div className="mt-6">{children}</div>
      </div>
    </div>
  );
}

/** Secondary + primary button pair at the foot of a modal. */
export function ModalActions({
  cancelLabel = "Cancel",
  confirmLabel,
  onCancel,
  onConfirm,
  confirmType = "button",
  confirmIcon,
}: {
  cancelLabel?: string;
  confirmLabel: ReactNode;
  onCancel: () => void;
  onConfirm?: () => void;
  confirmType?: "button" | "submit";
  confirmIcon?: ReactNode;
}) {
  return (
    <div className="mt-7 flex gap-3">
      <button
        type="button"
        onClick={onCancel}
        className="h-11 flex-1 rounded-full border border-border text-[14px] font-semibold text-foreground transition-colors hover:bg-muted"
      >
        {cancelLabel}
      </button>
      <button
        type={confirmType}
        onClick={onConfirm}
        className="inline-flex h-11 flex-1 items-center justify-center gap-1.5 rounded-full bg-gold-500 text-[14px] font-semibold text-white transition-colors hover:bg-gold-700"
      >
        {confirmLabel}
        {confirmIcon}
      </button>
    </div>
  );
}

/** Small confirmation toast in the bottom-right corner. */
export function Toast({ message }: { message: string }) {
  return (
    <div className="animate-in slide-in-from-bottom-4 fixed right-6 bottom-6 z-[60] flex items-center gap-2.5 rounded-full bg-navy-solid py-3 pr-5 pl-4 text-[13.5px] font-medium text-white shadow-float duration-200">
      <CheckCircle2 className="size-4 text-[#5FB89C]" />
      <span>{message}</span>
    </div>
  );
}
