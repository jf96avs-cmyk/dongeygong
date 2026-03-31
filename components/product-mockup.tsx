"use client";

// ─── Sub-components ────────────────────────────────────────────────────────

// Sidebar nav icon shapes
const NAV_ICONS: Record<string, React.ReactNode> = {
  Dashboard: (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" />
      <rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" />
    </svg>
  ),
  "Missed Calls": (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M3 5a2 2 0 0 1 2-2h3.28a1 1 0 0 1 .948.684l1.498 4.493a1 1 0 0 1-.502 1.21l-2.257 1.13a11.042 11.042 0 0 0 5.516 5.516l1.13-2.257a1 1 0 0 1 1.21-.502l4.493 1.498a1 1 0 0 1 .684.949V19a2 2 0 0 1-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
  ),
  Leads: (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
  "Follow-Ups": (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
    </svg>
  ),
  Reviews: (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  ),
  Settings: (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  ),
};

type CallStatus = "texted" | "booked" | "pending";

function MissedCallRow({
  name,
  time,
  status,
  recovered,
}: {
  name: string;
  time: string;
  status: CallStatus;
  recovered?: string;
}) {
  const badge = {
    texted: { bg: "bg-[#EFF6FF]", text: "text-[#2563EB]", label: "Text Sent" },
    booked:  { bg: "bg-[#DCFCE7]", text: "text-[#15803D]", label: "Booked ✓" },
    pending: { bg: "bg-[#FEF9C3]", text: "text-[#854D0E]", label: "Pending" },
  }[status];

  return (
    <div className="flex items-center gap-2 py-[5px] px-1.5 rounded-lg hover:bg-slate-50 transition-colors group">
      {/* Avatar */}
      <div
        className="w-6 h-6 rounded-full flex items-center justify-center text-[9px] font-bold shrink-0"
        style={{
          background: status === "booked"
            ? "linear-gradient(135deg,#DCFCE7,#BBF7D0)"
            : "linear-gradient(135deg,#E2E8F0,#CBD5E1)",
          color: status === "booked" ? "#15803D" : "#64748B",
        }}
      >
        {name.split(" ").map((n) => n[0]).join("")}
      </div>

      {/* Name & time */}
      <div className="flex-1 min-w-0">
        <div className="text-[10px] font-semibold text-slate-700 truncate leading-tight">{name}</div>
        <div className="text-[9px] text-slate-400 leading-tight">{time}</div>
      </div>

      {/* Value + status */}
      <div className="flex items-center gap-1.5 shrink-0">
        {recovered && (
          <span className="text-[9px] font-extrabold text-[#15803D] bg-[#DCFCE7] px-1 py-0.5 rounded">
            {recovered}
          </span>
        )}
        <span className={`text-[9px] font-semibold px-1.5 py-0.5 rounded-full ${badge.bg} ${badge.text}`}>
          {badge.label}
        </span>
      </div>
    </div>
  );
}

function KpiCard({
  label,
  value,
  change,
  accent,
}: {
  label: string;
  value: string;
  change: string;
  accent: "blue" | "teal" | "gold";
}) {
  const colors = {
    blue: { bar: "#2563EB", text: "text-[#2563EB]", bg: "bg-[#EFF6FF]/60" },
    teal: { bar: "#0EA5A4", text: "text-[#0EA5A4]", bg: "bg-[#F0FDFC]/60" },
    gold: { bar: "#EAB308", text: "text-[#CA8A04]", bg: "bg-[#FEFCE8]/60" },
  }[accent];

  return (
    <div className={`rounded-xl p-3 border border-slate-100 shadow-[0_1px_3px_rgba(0,0,0,0.06)] flex flex-col gap-1.5 bg-white relative overflow-hidden`}>
      {/* Top accent line */}
      <div className="absolute top-0 left-0 right-0 h-[2px]" style={{ background: colors.bar }} />
      <div className="text-[9px] text-slate-400 font-medium uppercase tracking-wide pt-0.5">{label}</div>
      <div className={`text-[1.0625rem] font-extrabold tracking-tight ${colors.text}`}>{value}</div>
      <div className="text-[9px] text-slate-500 font-medium">{change}</div>
      {/* Mini bar chart sparkline */}
      <div className="flex items-end gap-[2px] h-[10px] mt-0.5">
        {[3, 5, 4, 7, 6, 8, 9, 7, 10].map((h, i) => (
          <div
            key={i}
            className="flex-1 rounded-[1px] opacity-60"
            style={{ height: `${h * 10}%`, background: colors.bar }}
          />
        ))}
      </div>
    </div>
  );
}

function DesktopMockup() {
  return (
    <div
      className="bg-[#0C1525] rounded-2xl overflow-hidden w-full"
      style={{
        boxShadow:
          "0 0 0 1px rgba(255,255,255,0.08), 0 24px 64px rgba(0,0,0,0.5), 0 8px 24px rgba(0,0,0,0.3)",
      }}
    >
      {/* Browser chrome */}
      <div className="flex items-center gap-1.5 px-4 py-[10px] bg-[#1A2535] border-b border-white/[0.07]">
        <div className="w-3 h-3 rounded-full bg-[#FF5F57]" />
        <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
        <div className="w-3 h-3 rounded-full bg-[#28C840]" />
        <div className="flex-1 mx-4">
          <div
            className="bg-[#0C1525] border border-white/[0.08] rounded-md px-3 py-[4px]
              text-[10px] text-slate-400 text-center tracking-tight"
          >
            app.callexio.com/dashboard
          </div>
        </div>
        <div className="w-5 h-5 rounded-md bg-white/[0.06] border border-white/[0.08]" />
      </div>

      {/* App shell */}
      <div className="flex h-[296px]">
        {/* Sidebar */}
        <div className="w-[148px] bg-[#111827] flex flex-col border-r border-white/[0.07] shrink-0">
          {/* Brand in sidebar */}
          <div className="flex items-center gap-2 px-3 py-3 border-b border-white/[0.07]">
            <div className="w-6 h-6 rounded-md bg-[#2563EB] flex items-center justify-center shadow-sm shrink-0">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
                <path d="M3 5a2 2 0 0 1 2-2h3.28a1 1 0 0 1 .948.684l1.498 4.493a1 1 0 0 1-.502 1.21l-2.257 1.13a11.042 11.042 0 0 0 5.516 5.516l1.13-2.257a1 1 0 0 1 1.21-.502l4.493 1.498a1 1 0 0 1 .684.949V19a2 2 0 0 1-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </div>
            <span className="text-[11px] font-bold text-white tracking-tight">Callexio</span>
          </div>

          {/* Nav items */}
          <div className="flex flex-col gap-0.5 p-2 flex-1">
            {(["Dashboard", "Missed Calls", "Leads", "Follow-Ups", "Reviews", "Settings"] as const).map(
              (item, i) => (
                <div
                  key={item}
                  className={`flex items-center gap-2 px-2 py-[7px] rounded-lg text-[10px] font-medium transition-colors ${
                    i === 0
                      ? "bg-[#2563EB]/20 text-[#60A5FA]"
                      : "text-slate-500 hover:text-slate-300 hover:bg-white/[0.05]"
                  }`}
                >
                  <span className={i === 0 ? "text-[#60A5FA]" : "text-slate-500"}>
                    {NAV_ICONS[item]}
                  </span>
                  {item}
                  {item === "Missed Calls" && (
                    <span className="ml-auto text-[8px] font-bold bg-[#EF4444] text-white px-1 py-px rounded-full">
                      7
                    </span>
                  )}
                </div>
              )
            )}
          </div>

          {/* Account row */}
          <div className="px-3 py-2.5 border-t border-white/[0.07] flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-[#2563EB]/20 border border-[#2563EB]/30 flex items-center justify-center">
              <span className="text-[9px] font-bold text-[#60A5FA]">SH</span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[9px] font-semibold text-slate-300 truncate">Sunnydale HVAC</div>
              <div className="text-[8px] text-slate-500">Pro Plan</div>
            </div>
          </div>
        </div>

        {/* Main content area */}
        <div className="flex-1 bg-[#F8FAFC] overflow-hidden flex flex-col">
          {/* Topbar */}
          <div className="flex items-center justify-between px-4 py-2.5 bg-white border-b border-slate-100 shrink-0">
            <div>
              <span className="text-[11px] font-bold text-slate-700">Dashboard</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-green-500 pulse-dot" />
                <span className="text-[9px] text-slate-400 font-medium">Live · Today</span>
              </div>
              <div className="w-5 h-5 rounded-md bg-slate-100 flex items-center justify-center">
                <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="#94A3B8" strokeWidth="2">
                  <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0" />
                </svg>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-hidden p-3 flex gap-3 min-h-0">
            {/* Left column */}
            <div className="flex-1 min-w-0 flex flex-col gap-3">
              {/* Recovered revenue banner */}
              <div className="bg-gradient-to-r from-[#0F172A] to-[#1E3A5F] rounded-xl px-3 py-2.5 flex items-center justify-between">
                <div>
                  <div className="text-[9px] text-blue-300 font-medium">Revenue Recovered — This Month</div>
                  <div className="text-[15px] font-extrabold text-white tracking-tight mt-0.5">$8,400</div>
                </div>
                <div className="text-right">
                  <div className="text-[9px] text-slate-400">vs. last month</div>
                  <div className="text-[11px] font-bold text-green-400">↑ +$1,200</div>
                </div>
              </div>

              {/* KPI row */}
              <div className="grid grid-cols-3 gap-2">
                <KpiCard label="Leads Captured" value="34" change="↑ 8 this month" accent="blue" />
                <KpiCard label="Avg. Response" value="18s" change="Instant text back" accent="teal" />
                <KpiCard label="Review Rating" value="4.9★" change="23 new reviews" accent="gold" />
              </div>

              {/* Missed call feed */}
              <div className="bg-white rounded-xl border border-slate-100 overflow-hidden flex-1 flex flex-col shadow-[0_1px_3px_rgba(0,0,0,0.05)]">
                <div className="flex items-center justify-between px-3 py-2 border-b border-slate-100 shrink-0">
                  <span className="text-[10px] font-bold text-slate-600">Missed Calls — Today</span>
                  <span className="text-[9px] text-[#2563EB] font-semibold bg-[#EFF6FF] px-1.5 py-0.5 rounded-full">
                    7 captured
                  </span>
                </div>
                <div className="p-1.5 flex flex-col gap-px overflow-hidden">
                  <MissedCallRow name="Mike Torres" time="8:14 AM" status="booked" recovered="+$1,400" />
                  <MissedCallRow name="Linda Chen" time="9:02 AM" status="texted" />
                  <MissedCallRow name="Brandon K." time="10:31 AM" status="booked" recovered="+$890" />
                  <MissedCallRow name="Sarah M." time="11:45 AM" status="texted" />
                  <MissedCallRow name="James R." time="1:12 PM" status="pending" />
                </div>
              </div>
            </div>

            {/* Right column */}
            <div className="w-[148px] shrink-0 flex flex-col gap-3">
              {/* Review pipeline */}
              <div className="bg-white rounded-xl border border-slate-100 shadow-[0_1px_3px_rgba(0,0,0,0.05)] p-3">
                <div className="text-[10px] font-bold text-slate-600 mb-2">Recent Reviews</div>
                {[
                  { name: "Chris D.", stars: 5 },
                  { name: "Amy L.", stars: 5 },
                  { name: "Frank B.", stars: 4 },
                ].map((r) => (
                  <div key={r.name} className="flex items-center justify-between py-[4px] border-b border-slate-50 last:border-0">
                    <span className="text-[9px] text-slate-500 font-medium">{r.name}</span>
                    <span className="text-[9px] text-[#EAB308] tracking-tight">
                      {"★".repeat(r.stars)}{"☆".repeat(5 - r.stars)}
                    </span>
                  </div>
                ))}
                <div className="mt-1.5 pt-1.5 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[9px] text-slate-400">Avg rating</span>
                  <span className="text-[9px] font-bold text-[#CA8A04]">4.9★</span>
                </div>
              </div>

              {/* Quote follow-ups */}
              <div className="bg-white rounded-xl border border-slate-100 shadow-[0_1px_3px_rgba(0,0,0,0.05)] p-3 flex-1">
                <div className="text-[10px] font-bold text-slate-600 mb-2">Quote Follow-Ups</div>
                {[
                  { name: "HVAC Install", status: "Sent", dot: "bg-[#2563EB]" },
                  { name: "Panel Upgrade", status: "Opened", dot: "bg-[#0EA5A4]" },
                  { name: "Re-pipe job", status: "Booked ✓", dot: "bg-[#16A34A]" },
                  { name: "Water heater", status: "Sent", dot: "bg-[#2563EB]" },
                ].map((q) => (
                  <div key={q.name} className="flex items-center gap-1.5 py-[4px] border-b border-slate-50 last:border-0">
                    <div className={`w-1.5 h-1.5 rounded-full ${q.dot} shrink-0`} />
                    <span className="text-[9px] text-slate-500 truncate flex-1">{q.name}</span>
                    <span className="text-[8px] text-slate-400 shrink-0">{q.status}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MobileNotification({ icon, text, color }: { icon: string; text: string; color: string }) {
  return (
    <div
      className="flex items-center gap-2 py-[5px] border-b border-slate-50 last:border-0"
    >
      <div
        className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] shrink-0 ${color}`}
      >
        {icon}
      </div>
      <span className="text-[9px] text-slate-600 leading-tight">{text}</span>
    </div>
  );
}

function MobileMockup() {
  return (
    <div
      className="w-[152px] shrink-0 rounded-[26px] overflow-hidden"
      style={{
        background: "#0C1525",
        boxShadow:
          "0 0 0 1px rgba(255,255,255,0.10), 0 0 0 4px #1A2535, 0 0 0 5px rgba(255,255,255,0.06), 0 20px 48px rgba(0,0,0,0.6)",
      }}
    >
      {/* Status bar */}
      <div className="flex items-center justify-between px-4 pt-2.5 pb-1">
        <span className="text-[8px] text-white/70 font-semibold">9:41</span>
        <div className="flex items-center gap-1">
          <div className="flex items-end gap-px h-3">
            {[3, 5, 7, 4].map((h, i) => (
              <div
                key={i}
                className="w-[3px] bg-white/70 rounded-[1px]"
                style={{ height: `${h * 2}px` }}
              />
            ))}
          </div>
          <svg width="10" height="8" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="2.5">
            <rect x="1" y="6" width="18" height="12" rx="2" />
            <path d="M23 13v-2a4 4 0 0 0 0 2z" />
          </svg>
        </div>
      </div>

      {/* App screen */}
      <div className="bg-[#F8FAFC] mx-1 rounded-t-2xl overflow-hidden flex flex-col" style={{ minHeight: 332 }}>
        {/* App header */}
        <div className="bg-[#2563EB] px-3 py-3">
          <div className="flex items-center justify-between mb-2.5">
            <div>
              <div className="text-[8px] text-blue-200 font-medium">Good morning</div>
              <div className="text-[11px] font-bold text-white tracking-tight mt-px">Sunnydale HVAC</div>
            </div>
            <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0" />
              </svg>
            </div>
          </div>
          {/* Stats row */}
          <div className="grid grid-cols-2 gap-1.5">
            <div className="bg-white/15 rounded-lg px-2 py-1.5">
              <div className="text-[11px] font-extrabold text-white">$8,400</div>
              <div className="text-[8px] text-blue-200 mt-px">Recovered</div>
            </div>
            <div className="bg-white/15 rounded-lg px-2 py-1.5">
              <div className="text-[11px] font-extrabold text-white">34</div>
              <div className="text-[8px] text-blue-200 mt-px">Leads</div>
            </div>
          </div>
        </div>

        {/* Activity feed */}
        <div className="flex-1 px-2 pt-2.5 pb-2 flex flex-col gap-2">
          <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-2.5">
            <div className="text-[9px] font-bold text-slate-600 mb-1.5">Today&apos;s Activity</div>
            <MobileNotification icon="✓" text="Mike Torres — Booked $1,400" color="bg-green-100 text-green-700" />
            <MobileNotification icon="💬" text="Text sent to Linda C." color="bg-blue-100 text-blue-600" />
            <MobileNotification icon="⭐" text="Chris D. left 5 stars" color="bg-yellow-100 text-yellow-600" />
            <MobileNotification icon="📄" text="Quote opened — Panel job" color="bg-slate-100 text-slate-500" />
          </div>

          {/* Recovery alert */}
          <div className="bg-green-50 border border-green-200 rounded-xl px-2.5 py-2">
            <div className="text-[9px] font-bold text-green-700">+$2,290 recovered today</div>
            <div className="text-[8px] text-green-600 mt-px">2 jobs booked from missed calls</div>
          </div>
        </div>

        {/* Bottom nav */}
        <div className="bg-white border-t border-slate-100 flex justify-around py-1.5 px-2 shrink-0">
          {[
            { icon: "⊞", active: true },
            { icon: "📞", active: false },
            { icon: "💬", active: false },
            { icon: "⭐", active: false },
          ].map((item, i) => (
            <div
              key={i}
              className={`flex flex-col items-center gap-0.5 ${
                item.active ? "text-[#2563EB]" : "text-slate-400"
              }`}
            >
              <span className="text-base leading-none">{item.icon}</span>
              {item.active && (
                <div className="w-1 h-1 rounded-full bg-[#2563EB]" />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Home indicator */}
      <div className="bg-[#0C1525] flex justify-center py-1.5">
        <div className="w-12 h-1 rounded-full bg-white/30" />
      </div>
    </div>
  );
}

// ─── Composed layout ───────────────────────────────────────────────────────

export function ProductMockup() {
  return (
    <div className="relative w-full select-none">
      {/* Ambient glow behind mockups */}
      <div className="pointer-events-none absolute -inset-4 -z-10">
        <div className="absolute top-1/3 left-1/3 w-64 h-64 bg-[#2563EB]/12 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-8 w-40 h-40 bg-[#0EA5A4]/10 rounded-full blur-2xl" />
      </div>

      {/* Desktop mockup — main visual */}
      <div className="w-full">
        <DesktopMockup />
      </div>

      {/* Mobile mockup — overlapping bottom-right corner */}
      <div
        className="absolute -bottom-6 -right-3 sm:-right-4 z-10"
        style={{ filter: "drop-shadow(0 20px 40px rgba(0,0,0,0.4))" }}
      >
        <MobileMockup />
      </div>

      {/* Spacer so the overlapping mobile doesn't clip the section */}
      <div className="h-20" />
    </div>
  );
}
