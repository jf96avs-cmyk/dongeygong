"use client";

// Realistic product mockup built entirely in code — no images needed.
// Shows the Callexio dashboard across desktop, tablet, and mobile viewports.

function MissedCallRow({
  name,
  time,
  status,
  recovered,
}: {
  name: string;
  time: string;
  status: "texted" | "booked" | "pending";
  recovered?: string;
}) {
  const statusStyles = {
    texted: "bg-blue-100 text-blue-700",
    booked: "bg-green-100 text-green-700",
    pending: "bg-yellow-100 text-yellow-700",
  };
  const statusLabel = {
    texted: "Text Sent",
    booked: "Booked",
    pending: "Pending",
  };

  return (
    <div className="flex items-center gap-2 py-1.5 px-2 rounded-lg hover:bg-slate-50 transition-colors">
      <div className="w-7 h-7 rounded-full bg-slate-200 flex items-center justify-center text-xs font-bold text-slate-500 shrink-0">
        {name[0]}
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-xs font-semibold text-slate-800 truncate">{name}</div>
        <div className="text-[10px] text-slate-400">{time}</div>
      </div>
      <div className="flex items-center gap-1.5 shrink-0">
        {recovered && (
          <span className="text-[10px] font-bold text-green-600">{recovered}</span>
        )}
        <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-full ${statusStyles[status]}`}>
          {statusLabel[status]}
        </span>
      </div>
    </div>
  );
}

function KpiCard({ label, value, change }: { label: string; value: string; change: string }) {
  return (
    <div className="bg-white rounded-xl p-3 border border-slate-100 shadow-soft flex flex-col gap-1">
      <div className="text-[10px] text-slate-400 font-medium uppercase tracking-wide">{label}</div>
      <div className="text-lg font-extrabold text-slate-800">{value}</div>
      <div className="text-[10px] text-green-600 font-semibold">{change}</div>
    </div>
  );
}

function DesktopMockup() {
  return (
    <div className="bg-[#0F172A] rounded-2xl overflow-hidden border border-white/10 shadow-elevated w-full">
      {/* Titlebar */}
      <div className="flex items-center gap-1.5 px-4 py-2.5 bg-[#1E293B] border-b border-white/10">
        <div className="w-3 h-3 rounded-full bg-red-400" />
        <div className="w-3 h-3 rounded-full bg-yellow-400" />
        <div className="w-3 h-3 rounded-full bg-green-400" />
        <div className="flex-1 mx-4">
          <div className="bg-[#0F172A] rounded-md px-3 py-1 text-[10px] text-slate-400 text-center">
            app.callexio.com/dashboard
          </div>
        </div>
      </div>

      {/* App shell */}
      <div className="flex h-[300px]">
        {/* Sidebar */}
        <div className="w-44 bg-[#1E293B] flex flex-col border-r border-white/10 p-3 gap-1 shrink-0">
          <div className="flex items-center gap-2 px-2 py-1.5 mb-2">
            <div className="w-6 h-6 rounded-md bg-[#2563EB] flex items-center justify-center">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                <path d="M3 5a2 2 0 0 1 2-2h3.28a1 1 0 0 1 .948.684l1.498 4.493a1 1 0 0 1-.502 1.21l-2.257 1.13a11.042 11.042 0 0 0 5.516 5.516l1.13-2.257a1 1 0 0 1 1.21-.502l4.493 1.498a1 1 0 0 1 .684.949V19a2 2 0 0 1-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </div>
            <span className="text-xs font-bold text-white">Callexio</span>
          </div>
          {["Dashboard", "Missed Calls", "Leads", "Follow-Ups", "Reviews", "Settings"].map((item, i) => (
            <div
              key={item}
              className={`flex items-center gap-2 px-2 py-1.5 rounded-lg text-xs cursor-pointer transition-colors ${
                i === 0 ? "bg-[#2563EB]/20 text-[#60A5FA]" : "text-slate-400 hover:text-white hover:bg-white/5"
              }`}
            >
              <div className={`w-1.5 h-1.5 rounded-full ${i === 0 ? "bg-[#2563EB]" : "bg-transparent"}`} />
              {item}
            </div>
          ))}
        </div>

        {/* Main content */}
        <div className="flex-1 bg-[#F8FAFC] overflow-hidden flex flex-col">
          {/* Top bar */}
          <div className="flex items-center justify-between px-4 py-2.5 bg-white border-b border-slate-100">
            <span className="text-xs font-bold text-slate-700">Dashboard</span>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-400 pulse-dot" />
              <span className="text-[10px] text-slate-400">Live · Sunnydale HVAC</span>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-hidden p-3 flex gap-3">
            {/* Left column */}
            <div className="flex-1 flex flex-col gap-3">
              {/* KPI row */}
              <div className="grid grid-cols-3 gap-2">
                <KpiCard label="Recovered Rev." value="$8,400" change="↑ 12% this month" />
                <KpiCard label="Leads Captured" value="34" change="↑ 8 vs last month" />
                <KpiCard label="Avg. Response" value="18s" change="Instant text back" />
              </div>

              {/* Missed call feed */}
              <div className="bg-white rounded-xl border border-slate-100 overflow-hidden shadow-soft flex-1">
                <div className="flex items-center justify-between px-3 py-2 border-b border-slate-100">
                  <span className="text-[11px] font-bold text-slate-600">Missed Calls — Today</span>
                  <span className="text-[10px] text-[#2563EB] font-semibold">7 captured</span>
                </div>
                <div className="p-1.5 flex flex-col gap-0.5">
                  <MissedCallRow name="Mike Torres" time="8:14 AM" status="booked" recovered="+$1,400" />
                  <MissedCallRow name="Linda Chen" time="9:02 AM" status="texted" />
                  <MissedCallRow name="Brandon K." time="10:31 AM" status="booked" recovered="+$890" />
                  <MissedCallRow name="Sarah M." time="11:45 AM" status="texted" />
                  <MissedCallRow name="James R." time="1:12 PM" status="pending" />
                </div>
              </div>
            </div>

            {/* Right column */}
            <div className="w-40 shrink-0 flex flex-col gap-3">
              {/* Review pipeline */}
              <div className="bg-white rounded-xl border border-slate-100 shadow-soft p-3">
                <div className="text-[10px] font-bold text-slate-600 mb-2">Reviews Sent</div>
                {[
                  { name: "Chris D.", stars: 5 },
                  { name: "Amy L.", stars: 5 },
                  { name: "Frank B.", stars: 4 },
                ].map((r) => (
                  <div key={r.name} className="flex items-center justify-between py-1">
                    <span className="text-[10px] text-slate-500">{r.name}</span>
                    <span className="text-[10px] text-yellow-500">
                      {"★".repeat(r.stars)}
                    </span>
                  </div>
                ))}
                <div className="mt-2 pt-2 border-t border-slate-100 text-[10px] text-green-600 font-semibold">
                  4.9★ avg · 23 new
                </div>
              </div>

              {/* Quote follow-ups */}
              <div className="bg-white rounded-xl border border-slate-100 shadow-soft p-3 flex-1">
                <div className="text-[10px] font-bold text-slate-600 mb-2">Quote Follow-Ups</div>
                {[
                  { name: "HVAC Install", status: "Sent", color: "blue" },
                  { name: "Panel Upgrade", status: "Opened", color: "teal" },
                  { name: "Re-pipe job", status: "Booked", color: "green" },
                ].map((q) => (
                  <div key={q.name} className="flex items-center justify-between py-1">
                    <span className="text-[10px] text-slate-500 truncate">{q.name}</span>
                    <span
                      className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full ${
                        q.color === "green"
                          ? "bg-green-100 text-green-700"
                          : q.color === "teal"
                          ? "bg-teal-100 text-teal-700"
                          : "bg-blue-100 text-blue-700"
                      }`}
                    >
                      {q.status}
                    </span>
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

function MobileMockup() {
  return (
    <div className="w-[160px] shrink-0 bg-[#0F172A] rounded-[24px] overflow-hidden border-4 border-[#1E293B] shadow-elevated">
      {/* Notch */}
      <div className="flex justify-center pt-2 pb-1">
        <div className="w-16 h-3.5 bg-[#1E293B] rounded-full" />
      </div>

      {/* Screen content */}
      <div className="bg-[#F8FAFC] min-h-[320px] px-2 py-2 flex flex-col gap-2">
        {/* Header */}
        <div className="bg-[#2563EB] rounded-xl p-2.5 text-white">
          <div className="text-[9px] opacity-70 mb-0.5">Good morning ☀️</div>
          <div className="text-xs font-bold">Sunnydale HVAC</div>
          <div className="flex gap-2 mt-2">
            <div className="bg-white/20 rounded-lg px-2 py-1 flex-1 text-center">
              <div className="text-sm font-extrabold">$8,400</div>
              <div className="text-[8px] opacity-70">Recovered</div>
            </div>
            <div className="bg-white/20 rounded-lg px-2 py-1 flex-1 text-center">
              <div className="text-sm font-extrabold">34</div>
              <div className="text-[8px] opacity-70">Leads</div>
            </div>
          </div>
        </div>

        {/* Notification cards */}
        <div className="bg-white rounded-xl border border-slate-100 p-2 shadow-soft">
          <div className="text-[9px] font-bold text-slate-600 mb-1.5">Latest Activity</div>
          {[
            { icon: "📞", text: "Mike Torres — Booked!", color: "green" },
            { icon: "💬", text: "Text sent to Linda C.", color: "blue" },
            { icon: "⭐", text: "Chris D. left 5 stars", color: "yellow" },
            { icon: "📄", text: "Quote opened — Panel job", color: "teal" },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-1.5 py-1 border-b border-slate-50 last:border-0">
              <span className="text-xs">{item.icon}</span>
              <span className="text-[9px] text-slate-600 leading-tight">{item.text}</span>
            </div>
          ))}
        </div>

        {/* Alert */}
        <div className="bg-green-50 border border-green-200 rounded-xl p-2">
          <div className="text-[9px] font-bold text-green-700">+$2,290 recovered today</div>
          <div className="text-[8px] text-green-600">2 jobs booked from missed calls</div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="bg-white flex justify-around py-2 border-t border-slate-100">
        {["🏠", "📞", "💬", "⭐"].map((icon) => (
          <span key={icon} className="text-sm">{icon}</span>
        ))}
      </div>
    </div>
  );
}

export function ProductMockup() {
  return (
    <div className="relative w-full">
      {/* Glow effect */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-[#2563EB]/10 rounded-full blur-3xl" />
        <div className="absolute top-1/3 right-10 w-[200px] h-[200px] bg-[#0EA5A4]/10 rounded-full blur-3xl" />
      </div>

      {/* Desktop mockup — full width on top */}
      <div className="mb-4">
        <DesktopMockup />
      </div>

      {/* Mobile mockup — positioned bottom-right */}
      <div className="flex justify-end pr-4">
        <MobileMockup />
      </div>
    </div>
  );
}
