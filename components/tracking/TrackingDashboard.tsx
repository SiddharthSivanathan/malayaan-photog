"use client";

import { motion } from "framer-motion";
import {
  ArrowLeft,
  Check,
  Download,
  MessageCircle,
  Calendar,
  Image as ImageIcon,
  Film,
  Disc,
  BookOpen,
  Camera as CameraIcon,
} from "lucide-react";
import {
  computeProgress,
  STAGE_LABEL,
  STAGE_ORDER,
  type Booking,
  type DeliverableStatus,
} from "@/lib/types";

const deliverableMeta: {
  key: keyof Booking["deliverables"];
  label: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
}[] = [
  { key: "raw_photos", label: "Raw Photos", icon: Disc },
  { key: "edited_photos", label: "Edited Photos", icon: ImageIcon },
  { key: "album_design", label: "Album", icon: BookOpen },
  { key: "wedding_trailer", label: "Trailer", icon: Film },
  { key: "cinematic_film", label: "Cinematic Film", icon: CameraIcon },
];

const statusStyles: Record<DeliverableStatus, { dot: string; text: string; label: string }> = {
  completed: { dot: "bg-emerald-400", text: "text-emerald-300", label: "Delivered" },
  in_progress: { dot: "bg-gold-400 animate-pulse", text: "text-gold-600", label: "In Progress" },
  pending: { dot: "bg-black/20", text: "text-ivory-100/40", label: "Pending" },
};

export function TrackingDashboard({ booking, onBack }: { booking: Booking; onBack: () => void }) {
  const progress = computeProgress(booking.current_stage);
  const currentIdx = STAGE_ORDER.indexOf(booking.current_stage);
  const daysRemaining = Math.max(
    0,
    Math.ceil(
      (new Date(booking.expected_delivery_date).getTime() - Date.now()) / (1000 * 60 * 60 * 24)
    )
  );

  // Circumference for the progress ring
  const ringRadius = 88;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - progress / 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      className="max-w-5xl mx-auto"
    >
      <button
        onClick={onBack}
        className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-ivory-100/55 hover:text-gold-600 transition mb-10"
      >
        <ArrowLeft className="h-4 w-4" /> New Lookup
      </button>

      {/* Hero — progress ring + key info */}
      <div className="relative glass gold-border rounded-sm p-8 sm:p-12 mb-10 overflow-hidden">
        <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-gold-400/8 blur-3xl pointer-events-none" />

        <div className="grid sm:grid-cols-[auto_1fr] gap-10 items-center relative">
          {/* Progress ring */}
          <div className="relative h-52 w-52 mx-auto sm:mx-0 shrink-0">
            <svg viewBox="0 0 200 200" className="w-full h-full -rotate-90">
              <circle
                cx="100"
                cy="100"
                r={ringRadius}
                fill="none"
                stroke="rgba(255,255,255,0.05)"
                strokeWidth="6"
              />
              <motion.circle
                cx="100"
                cy="100"
                r={ringRadius}
                fill="none"
                stroke="url(#gold-grad)"
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray={ringCircumference}
                initial={{ strokeDashoffset: ringCircumference }}
                animate={{ strokeDashoffset: ringOffset }}
                transition={{ duration: 1.6, ease: "easeOut" }}
              />
              <defs>
                <linearGradient id="gold-grad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#e7cf95" />
                  <stop offset="100%" stopColor="#c2a14b" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="font-display text-6xl gold-text leading-none">{progress}%</div>
              <div className="text-[10px] uppercase tracking-[0.25em] text-ivory-100/50 mt-1">
                Complete
              </div>
            </div>
          </div>

          {/* Booking summary */}
          <div className="text-center sm:text-left">
            <div className="text-[10px] uppercase tracking-[0.28em] text-gold-600/80 mb-2">
              {booking.booking_id} · {booking.tracking_number}
            </div>
            <h1 className="font-display text-3xl sm:text-4xl mb-2">{booking.client_name}</h1>
            <p className="text-ivory-100/55 mb-6">{booking.event_type}</p>

            <div className="grid grid-cols-3 gap-6 max-w-md mx-auto sm:mx-0">
              <KeyStat label="Shoot" value={fmtShort(booking.shoot_date)} icon={CameraIcon} />
              <KeyStat label="Delivery" value={fmtShort(booking.expected_delivery_date)} icon={Calendar} />
              <KeyStat label="Days Left" value={`${daysRemaining}`} icon={Calendar} accent />
            </div>
          </div>
        </div>
      </div>

      {/* Workflow — horizontal stepper */}
      <Section title={`Stage · ${STAGE_LABEL[booking.current_stage]}`}>
        <div className="relative px-1">
          {/* Track */}
          <div className="absolute left-2 right-2 top-3 h-px bg-black/[0.08]" />
          <div
            className="absolute left-2 top-3 h-px bg-gradient-to-r from-azure-500 to-azure-300 transition-all duration-1000"
            style={{ width: `calc((100% - 16px) * ${currentIdx / (STAGE_ORDER.length - 1)})` }}
          />

          <div className="relative grid grid-cols-8 gap-1">
            {STAGE_ORDER.map((stage, i) => {
              const done = i < currentIdx;
              const active = i === currentIdx;
              return (
                <div key={stage} className="flex flex-col items-center text-center">
                  <span
                    className={`relative z-10 h-6 w-6 rounded-full flex items-center justify-center text-[10px] font-medium ring-4 ring-ink-950 ${
                      done
                        ? "bg-emerald-500 text-ink-950"
                        : active
                        ? "bg-gold-400 text-ink-950"
                        : "bg-black/10 text-ivory-100/40"
                    }`}
                  >
                    {done ? <Check className="h-3 w-3" strokeWidth={3} /> : i + 1}
                  </span>
                  <span
                    className={`mt-2 text-[9px] uppercase tracking-[0.18em] leading-tight ${
                      active
                        ? "text-gold-600 font-medium"
                        : done
                        ? "text-ivory-100/70"
                        : "text-ivory-100/35"
                    }`}
                  >
                    {STAGE_LABEL[stage].split(" ")[0]}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </Section>

      {/* Deliverables — compact 3-col grid */}
      <Section title="Deliverables">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
          {deliverableMeta.map(({ key, label, icon: Icon }) => {
            const status = booking.deliverables[key];
            const s = statusStyles[status];
            return (
              <div
                key={key}
                className="p-3 rounded-sm border border-black/5 bg-black/[0.02] flex items-center gap-2.5"
              >
                <Icon className="h-4 w-4 text-gold-600/60 shrink-0" strokeWidth={1.5} />
                <div className="min-w-0 flex-1">
                  <div className="text-xs text-ivory-100 truncate">{label}</div>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className={`h-1 w-1 rounded-full ${s.dot}`} />
                    <span className={`text-[9px] uppercase tracking-[0.18em] ${s.text}`}>
                      {s.label}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Section>

      {/* Timeline + Actions side-by-side */}
      <div className="grid lg:grid-cols-3 gap-6 mt-10">
        <div className="lg:col-span-2">
          <Section title="Latest Updates" tight>
            <div className="relative pl-6">
              <div className="absolute left-[5px] top-2 bottom-2 w-px bg-black/[0.08]" />
              <div className="space-y-5">
                {booking.updates.slice(0, 5).map((u, i) => (
                  <div key={i} className="relative">
                    <span
                      className={`absolute -left-[19px] top-1.5 h-2.5 w-2.5 rounded-full ring-4 ring-ink-950 ${
                        i === 0 ? "bg-gold-400" : "bg-black/30"
                      }`}
                    />
                    <div className="text-[10px] uppercase tracking-[0.22em] text-gold-600/70">
                      {fmtShort(u.date)}
                    </div>
                    <div className="text-sm text-ivory-100/85 mt-0.5">{u.note}</div>
                  </div>
                ))}
                {booking.updates.length === 0 && (
                  <p className="text-ivory-100/40 text-sm">No updates yet.</p>
                )}
              </div>
            </div>
          </Section>
        </div>

        <div>
          <Section title="Quick Actions" tight>
            <div className="space-y-2.5">
              <ActionLink
                icon={Download}
                label="Download Files"
                href={booking.download_url ?? "#"}
                disabled={!booking.download_url}
                primary
              />
              <ActionLink
                icon={MessageCircle}
                label="WhatsApp Support"
                href="https://wa.me/917708113657"
                external
              />
              <ActionLink icon={Calendar} label="Contact Studio" href="/#contact" />
            </div>
          </Section>
        </div>
      </div>
    </motion.div>
  );
}

function Section({
  title,
  tight,
  children,
}: {
  title: string;
  tight?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section className={tight ? "mb-0" : "mb-10"}>
      <div className="flex items-baseline gap-3 mb-4">
        <span className="h-px w-6 bg-azure-400/70" />
        <h2 className="text-[10px] uppercase tracking-[0.3em] text-ivory-100/70">{title}</h2>
      </div>
      {children}
    </section>
  );
}

function KeyStat({
  label,
  value,
  icon: Icon,
  accent,
}: {
  label: string;
  value: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  accent?: boolean;
}) {
  return (
    <div>
      <div className="flex items-center gap-1.5 text-[9px] uppercase tracking-[0.22em] text-ivory-100/40 mb-1">
        <Icon className="h-3 w-3" strokeWidth={1.5} /> {label}
      </div>
      <div className={`font-display text-lg sm:text-xl ${accent ? "gold-text" : "text-ivory-100"}`}>
        {value}
      </div>
    </div>
  );
}

function ActionLink({
  icon: Icon,
  label,
  href,
  external,
  disabled,
  primary,
}: {
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  label: string;
  href: string;
  external?: boolean;
  disabled?: boolean;
  primary?: boolean;
}) {
  const cls = `flex items-center justify-between gap-3 px-4 py-3 rounded-sm border text-sm transition group ${
    primary
      ? "bg-gold-400/10 border-gold-400/30 text-gold-200 hover:bg-gold-400/15 hover:border-gold-400/50"
      : "bg-black/[0.02] border-black/[0.08] text-ivory-100/80 hover:border-gold-400/40 hover:text-gold-600"
  } ${disabled ? "opacity-30 pointer-events-none" : ""}`;
  const inner = (
    <>
      <span className="flex items-center gap-3">
        <Icon className="h-4 w-4" strokeWidth={1.5} />
        {label}
      </span>
      <ArrowLeft className="h-3.5 w-3.5 rotate-180 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
    </>
  );
  return external ? (
    <a className={cls} href={href} target="_blank" rel="noreferrer">
      {inner}
    </a>
  ) : (
    <a className={cls} href={href}>
      {inner}
    </a>
  );
}

function fmtShort(d?: string | null) {
  if (!d) return "—";
  try {
    return new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short" });
  } catch {
    return d;
  }
}
