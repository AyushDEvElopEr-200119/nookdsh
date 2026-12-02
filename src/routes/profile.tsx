import { createFileRoute } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { Bell, CheckCircle2, Laptop, Lock, Pencil, Plane } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { Button, Card, PageHeader } from "@/components/ui/primitives";
import { Modal, ModalActions, ModalLabel, Toast, modalInput } from "@/components/ui/Modal";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/profile")({
  head: () => ({
    meta: [
      { title: "My Profile | nook — Your Private Escape" },
      {
        name: "description",
        content: "Manage your personal information, travel preferences, and account security.",
      },
    ],
  }),
  component: MyProfilePage,
});

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-6 py-3.5">
      <dt className="text-[13.5px] text-secondary-foreground">{label}</dt>
      <dd className="text-right text-[14px] font-medium text-foreground">{children}</dd>
    </div>
  );
}

function SectionCard({
  icon: Icon,
  title,
  onEdit,
  children,
  footer,
}: {
  icon: typeof Bell;
  title: string;
  onEdit: () => void;
  children: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <Card className="flex flex-col p-7 sm:p-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Icon className="size-[18px] text-gold-500" strokeWidth={1.75} />
          <h2 className="display text-[24px] text-foreground">{title}</h2>
        </div>
        <button
          onClick={onEdit}
          className="rounded-full px-3 py-1.5 text-[12.5px] font-semibold text-gold-500 transition-colors hover:bg-gold-50 hover:text-gold-700"
        >
          Edit
        </button>
      </div>
      <dl className="mt-4 flex-1 divide-y divide-border">{children}</dl>
      {footer}
    </Card>
  );
}

export function MyProfilePage() {
  const [profile, setProfile] = useState({
    initials: "AZ",
    name: "Azim",
    empId: "EMP001",
    status: "Active",
    department: "Management",
    designation: "Admin",
    email: "azim@dcbank.com",
    phone: "+968 9123 4567",
    company: "DCB Bank",
  });

  const [preferences, setPreferences] = useState({
    cabinClass: "Economy",
    airlines: "Emirates, Qatar Airways",
    seat: "Aisle",
    meal: "Regular",
    frequentFlyer: "Not Added",
  });

  const [notifications, setNotifications] = useState({
    bookingConfirmations: true,
    approvalUpdates: true,
    policyAlerts: true,
    specialOffers: true,
  });

  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false);
  const [isEditPreferencesOpen, setIsEditPreferencesOpen] = useState(false);
  const [isManageSessionsOpen, setIsManageSessionsOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const toggleNotification = (key: keyof typeof notifications) => {
    setNotifications((prev) => ({ ...prev, [key]: !prev[key] }));
    showToast("Notification preferences updated");
  };

  const notificationRows: { key: keyof typeof notifications; label: string; channel: string }[] = [
    { key: "bookingConfirmations", label: "Booking Confirmations", channel: "Email & In-App" },
    { key: "approvalUpdates", label: "Approval Updates", channel: "Email & In-App" },
    { key: "policyAlerts", label: "Policy Alerts", channel: "Email Only" },
    { key: "specialOffers", label: "Special Offers", channel: "Email Only" },
  ];

  return (
    <AppShell
      user={{
        initials: profile.initials,
        name: profile.name,
        empId: profile.empId,
        email: profile.email,
      }}
    >
      <div className="stagger mx-auto max-w-[1240px]">
        <PageHeader
          eyebrow="Account"
          title="My Profile"
          lead="Manage your personal information and travel preferences."
          action={
            <Button
              icon={<Pencil className="size-3.5" />}
              onClick={() => setIsEditProfileOpen(true)}
            >
              Edit Profile
            </Button>
          }
        />

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          {/* Identity */}
          <Card className="overflow-hidden lg:row-span-2">
            <div className="relative overflow-hidden bg-navy-solid px-8 pt-10 pb-8 text-white">
              <span className="pointer-events-none absolute -top-16 -right-16 size-56 rounded-full border border-white/10" />
              <span className="pointer-events-none absolute -top-4 -right-4 size-32 rounded-full border border-white/10" />
              <span className="flex size-20 items-center justify-center rounded-full bg-white/10 text-[26px] font-semibold ring-1 ring-white/20">
                {profile.initials}
              </span>
              <h2 className="display mt-6 text-[40px]">{profile.name}</h2>
              <div className="mt-2 flex flex-wrap items-center gap-3 text-[13px] text-white/70">
                <span>
                  Employee ID: <strong className="font-semibold text-white">{profile.empId}</strong>
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-0.5 text-[11.5px] font-semibold text-white">
                  <span className="size-1.5 rounded-full bg-[#5FB89C]" />
                  {profile.status}
                </span>
              </div>
              <span className="sun-rule mt-6" />
            </div>
            <dl className="divide-y divide-border px-8 py-3">
              <Row label="Department">{profile.department}</Row>
              <Row label="Designation">{profile.designation}</Row>
              <Row label="Email">{profile.email}</Row>
              <Row label="Phone">{profile.phone}</Row>
              <Row label="Company">{profile.company}</Row>
            </dl>
          </Card>

          <SectionCard
            icon={Plane}
            title="Travel Preferences"
            onEdit={() => setIsEditPreferencesOpen(true)}
          >
            <Row label="Preferred Cabin Class">{preferences.cabinClass}</Row>
            <Row label="Preferred Airlines">{preferences.airlines}</Row>
            <Row label="Preferred Seat">{preferences.seat}</Row>
            <Row label="Meal Preference">{preferences.meal}</Row>
            <Row label="Frequent Flyer No.">{preferences.frequentFlyer}</Row>
          </SectionCard>

          <SectionCard
            icon={Bell}
            title="Notification Preferences"
            onEdit={() => showToast("Click individual toggles to update preferences")}
          >
            {notificationRows.map((r) => (
              <div key={r.key} className="flex items-center justify-between gap-4 py-3.5">
                <dt className="text-[13.5px] text-secondary-foreground">{r.label}</dt>
                <dd className="flex items-center gap-4">
                  <span className="text-[12.5px] font-medium text-foreground">{r.channel}</span>
                  <Switch
                    checked={notifications[r.key]}
                    onChange={() => toggleNotification(r.key)}
                  />
                </dd>
              </div>
            ))}
          </SectionCard>

          <div className="lg:col-span-2">
            <SectionCard
              icon={Lock}
              title="Security & Login"
              onEdit={() => setIsManageSessionsOpen(true)}
              footer={
                <div className="mt-4 flex justify-end border-t border-border pt-5">
                  <Button variant="outline" size="sm" onClick={() => setIsManageSessionsOpen(true)}>
                    Manage Sessions
                  </Button>
                </div>
              }
            >
              <div className="grid gap-x-12 sm:grid-cols-2">
                <dl className="divide-y divide-border">
                  <Row label="Login Email">{profile.email}</Row>
                  <Row label="Last Login">10 Oct 2026, 10:24 AM</Row>
                </dl>
                <dl className="divide-y divide-border border-t border-border sm:border-t-0">
                  <Row label="Two-Factor Authentication">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-success-bg px-3 py-1 text-[12px] font-semibold text-success-text">
                      <CheckCircle2 className="size-3.5" />
                      Enabled
                    </span>
                  </Row>
                  <Row label="Active Sessions">1 Device</Row>
                </dl>
              </div>
            </SectionCard>
          </div>
        </div>
      </div>

      {isEditProfileOpen && (
        <EditProfileModal
          profile={profile}
          onClose={() => setIsEditProfileOpen(false)}
          onSave={(updated) => {
            setProfile(updated);
            setIsEditProfileOpen(false);
            showToast("Profile information updated successfully!");
          }}
        />
      )}

      {isEditPreferencesOpen && (
        <EditPreferencesModal
          preferences={preferences}
          onClose={() => setIsEditPreferencesOpen(false)}
          onSave={(updated) => {
            setPreferences(updated);
            setIsEditPreferencesOpen(false);
            showToast("Travel preferences updated!");
          }}
        />
      )}

      {isManageSessionsOpen && (
        <Modal
          size="sm"
          title="Active Device Sessions"
          description="Manage where your corporate account is currently signed in."
          onClose={() => setIsManageSessionsOpen(false)}
        >
          <div className="flex items-center justify-between rounded-2xl border border-border bg-surface-tint p-4">
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-full bg-success-bg text-success-text">
                <Laptop className="size-[18px]" />
              </span>
              <div>
                <span className="block text-[13.5px] font-semibold text-foreground">
                  Windows PC • Chrome
                </span>
                <span className="text-[12px] text-secondary-foreground">
                  Current Session • Muscat, Oman
                </span>
              </div>
            </div>
            <span className="rounded-full bg-success-bg px-2.5 py-0.5 text-[11.5px] font-semibold text-success-text">
              Active
            </span>
          </div>
          <ModalActions
            cancelLabel="Close"
            confirmLabel="Log Out Other Devices"
            onCancel={() => setIsManageSessionsOpen(false)}
            onConfirm={() => {
              setIsManageSessionsOpen(false);
              showToast("Terminated other active sessions.");
            }}
          />
        </Modal>
      )}

      {toastMessage && <Toast message={toastMessage} />}
    </AppShell>
  );
}

function Switch({ checked, onChange }: { checked: boolean; onChange: () => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={onChange}
      className={cn(
        "relative inline-flex h-6 w-10 shrink-0 cursor-pointer rounded-full p-0.5 transition-colors duration-200",
        checked ? "bg-gold-500" : "bg-[#D9D6CC]",
      )}
    >
      <span
        className={cn(
          "pointer-events-none inline-block size-5 rounded-full bg-white shadow-sm transition-transform duration-200",
          checked ? "translate-x-4" : "translate-x-0",
        )}
      />
    </button>
  );
}

function EditProfileModal({
  profile,
  onClose,
  onSave,
}: {
  profile: any;
  onClose: () => void;
  onSave: (p: any) => void;
}) {
  const [formData, setFormData] = useState({ ...profile });

  return (
    <Modal
      title="Edit Profile Details"
      description="Update your personal and contact information."
      onClose={onClose}
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSave(formData);
        }}
        className="space-y-4"
      >
        <div>
          <ModalLabel>Full Name</ModalLabel>
          <input
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className={modalInput}
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <ModalLabel>Department</ModalLabel>
            <input
              type="text"
              value={formData.department}
              onChange={(e) => setFormData({ ...formData, department: e.target.value })}
              className={modalInput}
            />
          </div>
          <div>
            <ModalLabel>Designation</ModalLabel>
            <input
              type="text"
              value={formData.designation}
              onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
              className={modalInput}
            />
          </div>
        </div>
        <div>
          <ModalLabel>Email Address</ModalLabel>
          <input
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className={modalInput}
          />
        </div>
        <div>
          <ModalLabel>Phone Number</ModalLabel>
          <input
            type="tel"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className={modalInput}
          />
        </div>
        <ModalActions confirmLabel="Save Changes" confirmType="submit" onCancel={onClose} />
      </form>
    </Modal>
  );
}

function EditPreferencesModal({
  preferences,
  onClose,
  onSave,
}: {
  preferences: any;
  onClose: () => void;
  onSave: (pref: any) => void;
}) {
  const [formData, setFormData] = useState({ ...preferences });

  return (
    <Modal
      title="Edit Travel Preferences"
      description="Update your seating, meal, and airline priorities."
      onClose={onClose}
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSave(formData);
        }}
        className="space-y-4"
      >
        <div>
          <ModalLabel>Preferred Cabin Class</ModalLabel>
          <select
            value={formData.cabinClass}
            onChange={(e) => setFormData({ ...formData, cabinClass: e.target.value })}
            className={modalInput}
          >
            <option value="Economy">Economy</option>
            <option value="Premium Economy">Premium Economy</option>
            <option value="Business">Business</option>
          </select>
        </div>
        <div>
          <ModalLabel>Preferred Seat</ModalLabel>
          <select
            value={formData.seat}
            onChange={(e) => setFormData({ ...formData, seat: e.target.value })}
            className={modalInput}
          >
            <option value="Aisle">Aisle</option>
            <option value="Window">Window</option>
            <option value="Middle">Middle (No preference)</option>
          </select>
        </div>
        <div>
          <ModalLabel>Meal Preference</ModalLabel>
          <select
            value={formData.meal}
            onChange={(e) => setFormData({ ...formData, meal: e.target.value })}
            className={modalInput}
          >
            <option value="Regular">Regular</option>
            <option value="Vegetarian">Vegetarian</option>
            <option value="Vegan">Vegan</option>
            <option value="Halal">Halal</option>
            <option value="Gluten-Free">Gluten-Free</option>
          </select>
        </div>
        <div>
          <ModalLabel>Frequent Flyer Number</ModalLabel>
          <input
            type="text"
            placeholder="e.g. EK 123456789"
            value={formData.frequentFlyer === "Not Added" ? "" : formData.frequentFlyer}
            onChange={(e) =>
              setFormData({ ...formData, frequentFlyer: e.target.value || "Not Added" })
            }
            className={modalInput}
          />
        </div>
        <ModalActions confirmLabel="Save Preferences" confirmType="submit" onCancel={onClose} />
      </form>
    </Modal>
  );
}
