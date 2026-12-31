"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

/* ========================================================================= */
/* 1. StackedSignalLayers — Hero glass slab stack (Methodology)              */
/* ========================================================================= */
export function StackedSignalLayers({ className }: { className?: string }) {
  const slabs = [
    { top: 0, bg: "from-purple-100/95 via-fuchsia-50/90 to-white/95", border: "border-purple-200/70", icon: "analytics", delay: 0 },
    { top: 38, bg: "from-purple-200/80 via-violet-100/75 to-purple-50/90", border: "border-purple-200/80", icon: null, delay: 0.15 },
    { top: 76, bg: "from-violet-200/70 via-purple-100/70 to-white/80", border: "border-purple-200/70", icon: null, delay: 0.3 },
    { top: 114, bg: "from-[#9333EA]/90 via-[#A855F7]/85 to-[#C084FC]/85", border: "border-purple-400/60", icon: "insights", highlight: true, delay: 0.45 },
    { top: 152, bg: "from-purple-100/80 via-violet-50/75 to-white/70", border: "border-purple-200/60", icon: null, delay: 0.6 },
  ]

  return (
    <div className={cn("relative mx-auto w-full max-w-[280px] sm:max-w-[320px] h-[250px] sm:h-[260px] select-none", className)}>
      {/* Ambient violet glow */}
      <div className="pointer-events-none absolute inset-6 rounded-full bg-purple-400/20 blur-3xl" />

      {slabs.map((slab, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: [0, idx === 3 ? -6 : -3, 0] }}
          transition={{
            opacity: { duration: 0.5, delay: slab.delay * 0.4 },
            y: { duration: 4.5 + idx * 0.4, repeat: Infinity, ease: "easeInOut", delay: slab.delay },
          }}
          style={{ top: slab.top, zIndex: 10 - idx }}
          className={cn(
            "absolute inset-x-4 h-[68px] rounded-2xl border bg-gradient-to-br backdrop-blur-md flex items-center justify-between px-5 -rotate-[5deg] transition-transform duration-300",
            slab.bg,
            slab.border,
            slab.highlight
              ? "shadow-[0_22px_50px_-10px_rgba(147,51,234,0.45)]"
              : "shadow-[0_14px_30px_-14px_rgba(124,58,237,0.22)]"
          )}
        >
          {slab.icon ? (
            <>
              <span
                className={cn(
                  "h-2 w-12 rounded-full",
                  slab.highlight ? "bg-white/40" : "bg-purple-300/60"
                )}
              />
              <span
                className={cn(
                  "material-symbols-outlined text-[24px]",
                  slab.highlight ? "text-white" : "text-[#9333EA]"
                )}
              >
                {slab.icon}
              </span>
              <span
                className={cn(
                  "h-2 w-8 rounded-full",
                  slab.highlight ? "bg-white/30" : "bg-purple-200/70"
                )}
              />
            </>
          ) : (
            <div className="w-full h-1.5 rounded-full bg-white/40" />
          )}
        </motion.div>
      ))}
    </div>
  )
}

/* ========================================================================= */
/* 2. ReactiveVsStructuredVisual — Chaos pills vs Calm bars (Methodology)    */
/* ========================================================================= */
const REACTIVE_CHIPS = [
  { text: "NOISE", top: "24%", left: "8%", rotate: "-8deg" },
  { text: "GUESS", top: "18%", left: "40%", rotate: "6deg" },
  { text: "REACT", top: "50%", left: "16%", rotate: "10deg" },
  { text: "DRIFT", top: "56%", left: "50%", rotate: "-9deg" },
  { text: "CHURN", top: "36%", left: "60%", rotate: "7deg" },
]

const CALM_BARS = [
  { total: 58, fill: 48, active: false },
  { total: 82, fill: 68, active: true },
  { total: 52, fill: 42, active: false },
  { total: 74, fill: 58, active: true },
]

export function ReactiveVsStructuredVisual({ className }: { className?: string }) {
  return (
    <div className={cn("grid grid-cols-1 md:grid-cols-2 gap-6", className)}>
      {/* Left: Reactive Chaos */}
      <div className="relative h-[220px] sm:h-[250px] rounded-[2rem] border border-rose-200/70 bg-gradient-to-br from-rose-50/40 via-white to-rose-50/20 overflow-hidden shadow-xs">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(244,63,94,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(244,63,94,0.06)_1px,transparent_1px)] bg-[size:28px_28px] pointer-events-none" />
        <span className="absolute top-4 left-5 text-[10px] font-bold uppercase tracking-[0.2em] text-rose-500">
          Reactive Management
        </span>

        {REACTIVE_CHIPS.map((chip, idx) => (
          <motion.span
            key={chip.text}
            animate={{ y: [0, idx % 2 === 0 ? -5 : 5, 0] }}
            transition={{ duration: 4 + idx * 0.5, repeat: Infinity, ease: "easeInOut" }}
            style={{ top: chip.top, left: chip.left, transform: `rotate(${chip.rotate})` }}
            className="absolute px-2.5 py-1.5 sm:px-3.5 sm:py-2 rounded-xl border border-rose-200 bg-rose-50/95 text-rose-600 text-[10px] sm:text-[11px] font-extrabold tracking-widest shadow-[0_8px_20px_-8px_rgba(225,29,72,0.3)] backdrop-blur-xs"
          >
            {chip.text}
          </motion.span>
        ))}
      </div>

      {/* Right: Structured Glass Bars */}
      <div className="relative h-[220px] sm:h-[250px] rounded-[2rem] border border-purple-200/70 bg-gradient-to-br from-purple-50/50 via-white to-indigo-50/30 overflow-hidden shadow-xs px-5 sm:px-8 pt-12 pb-6 flex flex-col justify-between">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(168,85,247,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(168,85,247,0.05)_1px,transparent_1px)] bg-[size:28px_28px] pointer-events-none" />
        <span className="absolute top-4 left-5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#9333EA]">
          Structured Monitoring
        </span>

        <div className="relative z-10 flex items-end justify-center gap-3 sm:gap-6 h-full pt-2">
          {CALM_BARS.map((bar, idx) => (
            <div
              key={idx}
              style={{ height: `${bar.total}%` }}
              className="flex-1 max-w-[56px] rounded-2xl border border-purple-200/60 bg-purple-100/70 backdrop-blur-xs overflow-hidden flex flex-col justify-end shadow-[0_14px_30px_-14px_rgba(124,58,237,0.28)]"
            >
              <motion.div
                initial={{ height: 0 }}
                whileInView={{ height: `${bar.fill}%` }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.7, delay: idx * 0.1, ease: "easeOut" }}
                className={cn(
                  "w-full",
                  bar.active
                    ? "bg-gradient-to-t from-[#7C3AED] via-[#A855F7] to-[#C084FC]"
                    : "bg-gradient-to-t from-[#A855F7]/70 to-[#DDD6FE]"
                )}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ========================================================================= */
/* 3. DetectionSpineTimeline — Alternating glowing spine (Methodology)       */
/* ========================================================================= */
interface SpineStep {
  icon: string
  title: string
  desc: string
}

export function DetectionSpineTimeline({ steps }: { steps: SpineStep[] }) {
  return (
    <div className="relative mx-auto max-w-4xl py-6">
      {/* Vertical Glowing Spine */}
      <div
        aria-hidden="true"
        className="hidden md:block absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-[3px] rounded-full bg-gradient-to-b from-purple-200 via-[#A855F7] to-purple-200 shadow-[0_0_16px_rgba(168,85,247,0.4)]"
      />
      <div
        aria-hidden="true"
        className="md:hidden absolute left-7 top-0 bottom-0 w-[2px] rounded-full bg-gradient-to-b from-purple-200 via-[#A855F7] to-purple-200"
      />

      <div className="space-y-12 md:space-y-16">
        {steps.map((step, idx) => {
          const isLeftText = idx % 2 === 0
          return (
            <div
              key={step.title}
              className="relative grid grid-cols-1 md:grid-cols-2 items-center gap-6 md:gap-16"
            >
              {/* Mobile Layout */}
              <div className="md:hidden flex items-start gap-5 pl-1">
                <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-purple-200/80 bg-white shadow-[0_12px_28px_-10px_rgba(147,51,234,0.35)] text-[#9333EA]">
                  <span className="material-symbols-outlined text-[24px]">{step.icon}</span>
                </div>
                <div className="pt-0.5">
                  <h3 className="text-xl font-bold text-slate-900 mb-1.5">{step.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{step.desc}</p>
                </div>
              </div>

              {/* Desktop Alternating Layout */}
              <div
                className={cn(
                  "hidden md:flex",
                  isLeftText ? "justify-end text-right pr-4" : "justify-end pr-4"
                )}
              >
                {isLeftText ? (
                  <div className="max-w-xs">
                    <h3 className="text-2xl font-bold text-slate-900 mb-2">{step.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{step.desc}</p>
                  </div>
                ) : (
                  <div className="flex h-20 w-20 items-center justify-center rounded-[1.5rem] border border-purple-100 bg-white shadow-[0_18px_40px_-14px_rgba(147,51,234,0.28)] text-[#9333EA]">
                    <span className="material-symbols-outlined text-[34px]">{step.icon}</span>
                  </div>
                )}
              </div>

              <div
                className={cn(
                  "hidden md:flex",
                  isLeftText ? "justify-start pl-4" : "justify-start text-left pl-4"
                )}
              >
                {isLeftText ? (
                  <div className="flex h-20 w-20 items-center justify-center rounded-[1.5rem] border border-purple-100 bg-white shadow-[0_18px_40px_-14px_rgba(147,51,234,0.28)] text-[#9333EA]">
                    <span className="material-symbols-outlined text-[34px]">{step.icon}</span>
                  </div>
                ) : (
                  <div className="max-w-xs">
                    <h3 className="text-2xl font-bold text-slate-900 mb-2">{step.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{step.desc}</p>
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

/* ========================================================================= */
/* 4. LayeredGlassBadge — Offset tilted glass card (About & Security heroes) */
/* ========================================================================= */
export function LayeredGlassBadge({
  icon = "layers",
  accent = "purple",
  label,
  className,
}: {
  icon?: string
  accent?: "purple" | "emerald"
  label?: string
  className?: string
}) {
  const isEmerald = accent === "emerald"

  return (
    <div className={cn("relative mx-auto w-[230px] h-[230px] sm:w-[270px] sm:h-[270px] select-none", className)}>
      {/* Soft Glow */}
      <div
        className={cn(
          "pointer-events-none absolute inset-4 rounded-full blur-3xl",
          isEmerald ? "bg-emerald-300/25" : "bg-purple-300/30"
        )}
      />

      {/* Back Tilted Glass Square */}
      <div
        className={cn(
          "absolute inset-4 rounded-[2.25rem] border bg-white/75 backdrop-blur-md rotate-[11deg] shadow-[0_20px_45px_-20px_rgba(15,23,42,0.18)]",
          isEmerald ? "border-emerald-200/70" : "border-purple-200/70"
        )}
      />

      {/* Front Floating Glass Square */}
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        className={cn(
          "absolute inset-4 rounded-[2.25rem] border bg-gradient-to-br from-white via-slate-50/95 to-purple-50/60 backdrop-blur-xl -rotate-[5deg] shadow-[0_28px_60px_-24px_rgba(15,23,42,0.22)] flex flex-col items-center justify-center gap-3",
          isEmerald ? "border-emerald-100" : "border-purple-100"
        )}
      >
        <div
          className={cn(
            "flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-full border-4 border-white shadow-[0_12px_30px_-10px_rgba(124,58,237,0.3)]",
            isEmerald
              ? "bg-gradient-to-br from-emerald-50 to-teal-100/70"
              : "bg-gradient-to-br from-purple-50 to-violet-100/70"
          )}
        >
          <span
            className={cn(
              "material-symbols-outlined text-[42px] sm:text-[48px]",
              isEmerald ? "text-emerald-600" : "text-[#7C3AED]"
            )}
          >
            {icon}
          </span>
        </div>
        {label && (
          <span
            className={cn(
              "rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] border bg-white/90",
              isEmerald
                ? "text-emerald-700 border-emerald-200/70"
                : "text-purple-700 border-purple-200/70"
            )}
          >
            {label}
          </span>
        )}
      </motion.div>
    </div>
  )
}

/* ========================================================================= */
/* 5. FeatureOrbitGraphic — Floating capability pills around core (Features) */
/* ========================================================================= */
const ORBIT_CHIPS = [
  { icon: "trending_up", label: "CPA Drift", pos: "top-2 left-2 sm:left-0" },
  { icon: "auto_awesome_motion", label: "Fatigue", pos: "top-6 right-0 sm:-right-2" },
  { icon: "bedtime", label: "Off-Hours", pos: "bottom-8 left-0 sm:-left-2" },
  { icon: "join_inner", label: "Overlap", pos: "bottom-4 right-2 sm:right-0" },
]

export function FeatureOrbitGraphic({ className }: { className?: string }) {
  return (
    <div className={cn("relative mx-auto w-full max-w-[280px] h-[250px] sm:max-w-[320px] sm:h-[280px] select-none flex items-center justify-center", className)}>
      <div className="pointer-events-none absolute inset-6 rounded-full bg-purple-300/25 blur-3xl" />

      {/* Concentric Rings */}
      <div className="absolute h-52 w-52 sm:h-60 sm:w-60 rounded-full border border-dashed border-purple-200/80" />
      <div className="absolute h-36 w-36 sm:h-40 sm:w-40 rounded-full border border-purple-200/90 bg-purple-50/40" />

      {/* Center Hub */}
      <motion.div
        animate={{ scale: [1, 1.04, 1] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="relative z-10 flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-[#7C3AED] to-[#A855F7] text-white shadow-[0_18px_40px_-10px_rgba(124,58,237,0.5)]"
      >
        <span className="material-symbols-outlined text-[36px]">radar</span>
      </motion.div>

      {/* Floating Signal Pills */}
      {ORBIT_CHIPS.map((chip, idx) => (
        <motion.div
          key={chip.label}
          animate={{ y: [0, idx % 2 === 0 ? -6 : 6, 0] }}
          transition={{ duration: 4.2 + idx * 0.5, repeat: Infinity, ease: "easeInOut" }}
          className={cn(
            "absolute z-20 inline-flex items-center gap-1.5 rounded-2xl border border-purple-100 bg-white/95 backdrop-blur-md px-3.5 py-2 shadow-[0_12px_28px_-10px_rgba(15,23,42,0.16)]",
            chip.pos
          )}
        >
          <span className="material-symbols-outlined text-[16px] text-[#9333EA]">{chip.icon}</span>
          <span className="text-[11px] font-bold text-slate-800 whitespace-nowrap">{chip.label}</span>
        </motion.div>
      ))}
    </div>
  )
}

/* ========================================================================= */
/* 6. AgencyQueueGraphic — Stacked risk-ranked client queue (Agency)         */
/* ========================================================================= */
const QUEUE_ROWS = [
  { name: "Northstar Homes", tag: "Review first", cpl: "$21.40", tone: "rose", offset: "rotate-[-2deg]" },
  { name: "Bloom Skincare", tag: "Watch fatigue", cpl: "$14.80", tone: "amber", offset: "rotate-[1.5deg]" },
  { name: "Kite Dental", tag: "Healthy", cpl: "$9.20", tone: "emerald", offset: "rotate-[-1deg]" },
]

export function AgencyQueueGraphic({ className }: { className?: string }) {
  return (
    <div className={cn("relative mx-auto w-full max-w-[340px] py-4 select-none", className)}>
      <div className="pointer-events-none absolute inset-4 rounded-full bg-purple-300/25 blur-3xl" />
      <div className="relative space-y-3">
        {QUEUE_ROWS.map((row, idx) => (
          <motion.div
            key={row.name}
            animate={{ y: [0, idx === 0 ? -4 : idx === 2 ? 3 : -2, 0] }}
            transition={{ duration: 4.5 + idx * 0.4, repeat: Infinity, ease: "easeInOut" }}
            className={cn(
              "rounded-2xl border bg-white/95 backdrop-blur-md p-4 shadow-[0_14px_34px_-16px_rgba(15,23,42,0.2)] flex items-center justify-between gap-3",
              row.offset,
              row.tone === "rose" && "border-rose-200/80",
              row.tone === "amber" && "border-amber-200/80",
              row.tone === "emerald" && "border-emerald-200/80"
            )}
          >
            <div className="flex items-center gap-3 min-w-0">
              <span
                className={cn(
                  "h-9 w-9 rounded-xl flex items-center justify-center shrink-0",
                  row.tone === "rose" && "bg-rose-50 text-rose-600",
                  row.tone === "amber" && "bg-amber-50 text-amber-600",
                  row.tone === "emerald" && "bg-emerald-50 text-emerald-600"
                )}
              >
                <span className="material-symbols-outlined text-[18px]">
                  {row.tone === "rose" ? "priority_high" : row.tone === "amber" ? "schedule" : "check_circle"}
                </span>
              </span>
              <div className="min-w-0">
                <p className="text-xs font-bold text-slate-900 truncate">{row.name}</p>
                <p className="text-[10px] font-mono text-slate-500">CPL {row.cpl}</p>
              </div>
            </div>
            <span
              className={cn(
                "rounded-full px-2.5 py-1 text-[10px] font-bold whitespace-nowrap",
                row.tone === "rose" && "bg-rose-50 text-rose-700",
                row.tone === "amber" && "bg-amber-50 text-amber-700",
                row.tone === "emerald" && "bg-emerald-50 text-emerald-700"
              )}
            >
              {row.tag}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

/* ========================================================================= */
/* 7. SoloCalmMonitorCard — Tilted frosted monitoring visual (Solopreneurs)  */
/* ========================================================================= */
export function SoloCalmMonitorCard({ className }: { className?: string }) {
  return (
    <div className={cn("relative mx-auto w-full max-w-[320px] py-4 select-none", className)}>
      <div className="pointer-events-none absolute inset-4 rounded-full bg-purple-300/25 blur-3xl" />
      <div className="absolute inset-x-4 top-6 bottom-2 rounded-[2rem] border border-purple-200/70 bg-purple-50/60 rotate-[5deg]" />
      <motion.div
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="relative rounded-[2rem] border border-purple-100 bg-white/95 backdrop-blur-xl p-6 shadow-[0_24px_50px_-20px_rgba(124,58,237,0.22)] -rotate-[2deg]"
      >
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-bold text-slate-900">1 Account Monitored</span>
          </div>
          <span className="shrink-0 whitespace-nowrap rounded-full bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[9px] font-bold uppercase text-emerald-700">
            Calm
          </span>
        </div>

        <div className="space-y-3 text-xs">
          <div className="flex items-center justify-between rounded-xl bg-[#FAF8FD] border border-purple-100/70 px-3.5 py-2.5">
            <span className="text-slate-600 font-medium">Overnight Waste</span>
            <span className="font-mono font-bold text-purple-800">Flagged</span>
          </div>
          <div className="flex items-center justify-between rounded-xl bg-[#FAF8FD] border border-purple-100/70 px-3.5 py-2.5">
            <span className="text-slate-600 font-medium">Creative Fatigue</span>
            <span className="font-mono font-bold text-emerald-700">Healthy</span>
          </div>
          <div className="flex items-center justify-between rounded-xl bg-[#FAF8FD] border border-purple-100/70 px-3.5 py-2.5">
            <span className="text-slate-600 font-medium">Read-Only Mode</span>
            <span className="font-mono font-bold text-slate-900">Active</span>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

/* ========================================================================= */
/* 8. PartnerEcosystemGraphic — Hub graphic (Partners)                       */
/* ========================================================================= */
export function PartnerEcosystemGraphic({ className }: { className?: string }) {
  return (
    <div className={cn("relative mx-auto w-full max-w-[280px] h-[250px] sm:max-w-[320px] sm:h-[260px] select-none flex items-center justify-center", className)}>
      <div className="pointer-events-none absolute inset-6 rounded-full bg-purple-300/25 blur-3xl" />
      <div className="absolute w-52 h-[2px] bg-gradient-to-r from-purple-200 via-[#A855F7] to-purple-200" />
      <div className="relative z-10 flex items-center justify-between w-full px-2">
        <motion.div
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2"
        >
          <div className="h-14 w-14 rounded-2xl border border-purple-100 bg-white shadow-md flex items-center justify-center text-slate-700">
            <span className="material-symbols-outlined text-[24px]">badge</span>
          </div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Agency</span>
        </motion.div>

        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2"
        >
          <div className="h-20 w-20 rounded-3xl bg-gradient-to-br from-[#7C3AED] to-[#A855F7] text-white shadow-[0_18px_40px_-10px_rgba(124,58,237,0.5)] flex items-center justify-center">
            <span className="material-symbols-outlined text-[34px]">handshake</span>
          </div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-purple-700">Growcin</span>
        </motion.div>

        <motion.div
          animate={{ y: [0, 4, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
          className="flex flex-col items-center gap-2"
        >
          <div className="h-14 w-14 rounded-2xl border border-purple-100 bg-white shadow-md flex items-center justify-center text-emerald-600">
            <span className="material-symbols-outlined text-[24px]">groups</span>
          </div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Clients</span>
        </motion.div>
      </div>
    </div>
  )
}

/* ========================================================================= */
/* 9. ChannelChatPreview — Frosted glass chat card (WA/IG/Web/AutoReply)     */
/* ========================================================================= */
export function ChannelChatPreview({
  variant = "whatsapp",
  headerTitle,
  headerSubtitle,
  messages,
  badge,
  className,
}: {
  variant?: "whatsapp" | "instagram" | "web" | "autoreply"
  headerTitle: string
  headerSubtitle: string
  messages: { from: "in" | "out"; text: string }[]
  badge: string
  className?: string
}) {
  const accentBg =
    variant === "whatsapp"
      ? "bg-emerald-600"
      : variant === "instagram"
      ? "bg-gradient-to-br from-fuchsia-600 to-purple-600"
      : variant === "web"
      ? "bg-gradient-to-br from-[#7C3AED] to-indigo-600"
      : "bg-gradient-to-br from-[#9333EA] to-violet-600"

  const accentIcon =
    variant === "whatsapp"
      ? "chat"
      : variant === "instagram"
      ? "forum"
      : variant === "web"
      ? "support_agent"
      : "smart_toy"

  return (
    <div className={cn("relative mx-auto w-full max-w-[340px] py-4 select-none", className)}>
      <div className="pointer-events-none absolute inset-4 rounded-full bg-purple-300/25 blur-3xl" />
      <div className="absolute inset-x-4 top-6 bottom-2 rounded-[2rem] border border-purple-200/60 bg-purple-50/50 rotate-[4deg]" />
      <motion.div
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
        className="relative rounded-[2rem] border border-purple-100 bg-white/95 backdrop-blur-xl shadow-[0_24px_55px_-22px_rgba(124,58,237,0.22)] overflow-hidden"
      >
        <div className="flex items-center justify-between gap-2 px-5 py-3.5 border-b border-slate-100 bg-slate-50/80">
          <div className="flex items-center gap-2.5">
            <div className={cn("h-9 w-9 rounded-full flex items-center justify-center text-white", accentBg)}>
              <span className="material-symbols-outlined text-[18px]">{accentIcon}</span>
            </div>
            <div>
              <p className="text-xs font-bold text-slate-900 leading-tight">{headerTitle}</p>
              <p className="text-[10px] text-slate-500">{headerSubtitle}</p>
            </div>
          </div>
          <span className="shrink-0 whitespace-nowrap rounded-full bg-purple-50 border border-purple-100 px-2 py-0.5 text-[9px] font-bold uppercase text-purple-700">
            {badge}
          </span>
        </div>

        <div className="p-4 space-y-2.5 text-xs">
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={cn(
                "px-3.5 py-2.5 rounded-2xl leading-relaxed max-w-[88%]",
                m.from === "in"
                  ? "bg-slate-100 text-slate-800 rounded-tl-xs"
                  : "bg-purple-600 text-white rounded-tr-xs ml-auto font-medium"
              )}
            >
              {m.text}
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}

/* ========================================================================= */
/* 10. EmailSequenceFlow — Connected frosted step flow (Email Automation)    */
/* ========================================================================= */
const EMAIL_NODES = [
  { icon: "mark_email_read", title: "Lead Qualified", meta: "Intent tagged from chat" },
  { icon: "send", title: "Instant Summary", meta: "Sent to prospect & rep" },
  { icon: "hub", title: "CRM Updated", meta: "HubSpot / Zoho / Webhook" },
]

export function EmailSequenceFlow({ className }: { className?: string }) {
  return (
    <div className={cn("relative mx-auto w-full max-w-[320px] py-4 select-none", className)}>
      <div className="pointer-events-none absolute inset-4 rounded-full bg-purple-300/25 blur-3xl" />
      <div className="relative space-y-3">
        <div
          aria-hidden="true"
          className="absolute left-9 top-6 bottom-6 w-[2px] bg-gradient-to-b from-purple-200 via-[#A855F7] to-purple-200"
        />
        {EMAIL_NODES.map((node, idx) => (
          <motion.div
            key={node.title}
            animate={{ x: [0, idx === 1 ? 4 : 0, 0] }}
            transition={{ duration: 4 + idx * 0.5, repeat: Infinity, ease: "easeInOut" }}
            className="relative z-10 flex items-center gap-3.5 rounded-2xl border border-purple-100 bg-white/95 backdrop-blur-md p-3.5 shadow-[0_12px_28px_-14px_rgba(124,58,237,0.2)]"
          >
            <span className="h-11 w-11 rounded-xl bg-purple-50 border border-purple-100 flex items-center justify-center text-[#9333EA] shrink-0">
              <span className="material-symbols-outlined text-[20px]">{node.icon}</span>
            </span>
            <div>
              <p className="text-xs font-bold text-slate-900">{node.title}</p>
              <p className="text-[11px] text-slate-500">{node.meta}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
