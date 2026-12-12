
"use client";

import { useState, useEffect } from "react";

import Professionals, { professionals } from "@/components/Professionals";
import type { RecoveryAppointment } from "@/components/AIActionCard";

import Appointments from "@/components/Appointments";

import AIAssistant from "@/components/AIAssistant";

import AIActivity from "@/components/AIActivity";

import SettingsPage from "@/components/Settings";

import Preferences, {
  CustomerPreferences,
  defaultPreferences,
} from "@/components/Preferences";

import Services, {
  type Service,
} from "@/components/Services";

import type {
  RecoveryRequest,
} from "@/components/AIActionCard";





import {
  LayoutDashboard,
  Sparkles,
  Users,
  CalendarDays,
  ShoppingBag,
  Heart,
  Activity,
  Settings,
  Bell,
  ArrowUpRight,
  ArrowRight,
  Clock,
  CheckCircle2,
  ShieldCheck,
  Menu,
  X,
} from "lucide-react";

const navigation = [
  { name: "Overview", icon: LayoutDashboard },
  { name: "Book Services", icon: ShoppingBag },
  { name: "AI Assistant", icon: Sparkles },
  { name: "Professionals", icon: Users },
  { name: "Appointments", icon: CalendarDays },
  { name: "My Preferences", icon: Heart },
  { name: "AI Activity", icon: Activity },
];

export default function Home() {
  const [active, setActive] = useState("Overview");
  const [menuOpen, setMenuOpen] = useState(false);

  const [hasNeed, setHasNeed] = useState(false);

  const [recoveryRequest, setRecoveryRequest] =
  useState<RecoveryRequest | null>(null);

  const [selectedServices, setSelectedServices] =
  useState<Service[]>([]);

function handleServiceBooking(items: Service[]) {
  setRecoveryRequest(null);
  setSelectedServices(items);
  
  setActive("Appointments");
  window.scrollTo(0, 0);
}

  const [preferences, setPreferences] =
  useState<CustomerPreferences>(defaultPreferences);

useEffect(() => {
  try {
    const stored = localStorage.getItem(
      "trusted-care-preferences"
    );

    if (stored) {
      setPreferences({
        ...defaultPreferences,
        ...JSON.parse(stored),
      });
    }
  } catch {
    setPreferences(defaultPreferences);
  }
}, []);

function savePreferences(
  updated: CustomerPreferences
) {
  setPreferences(updated);
  localStorage.setItem(
    "trusted-care-preferences",
    JSON.stringify(updated)
  );
}

  const [history, setHistory] = useState<RecoveryAppointment[]>([]);
  useEffect(() => {
    function refreshHistory() {
      try {
        const saved = JSON.parse(localStorage.getItem("trusted-care-appointments") || "[]");
        setHistory(Array.isArray(saved) ? saved : []);
      } catch { setHistory([]); }
    }
    refreshHistory();
    window.addEventListener("storage", refreshHistory);
    return () => window.removeEventListener("storage", refreshHistory);
  }, [active]);

  const trusted = professionals.find(p => p.name === preferences.professional);
  const upcoming = history.filter(a => a.status === "Upcoming");
  const cancelled = history.filter(a => a.status === "Cancelled");
  const lastCompleted = history.filter(a => a.status === "Completed" && a.services.some(s => s.name.toLowerCase().includes(preferences.service.toLowerCase())))
    .sort((a,b) => b.date.localeCompare(a.date))[0];
  const days = lastCompleted ? Math.max(0, Math.floor((Date.now() - new Date(lastCompleted.date + "T00:00:00").getTime()) / 86400000)) : preferences.daysSinceLastService;
  const windowLabel = days < preferences.minDays ? "Before window" : days > preferences.maxDays ? "Beyond window" : "Within window";
  const suggest = hasNeed && preferences.reminders && days >= preferences.minDays && upcoming.length === 0;

  return (
    <div className="min-h-screen bg-[#F7F7FA]">

      {/* Mobile navigation */}
      <div className="flex items-center justify-between border-b bg-white p-4 lg:hidden">
        <h1 className="font-bold">uc. Trusted Care</h1>
        <button onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 flex-col border-r border-gray-200 bg-white p-5 lg:flex ${
          menuOpen ? "flex" : "hidden"
        }`}
      >
        <div className="mb-12 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-black text-xl font-bold text-white">
            uc.
          </div>
          <div>
            <h1 className="font-bold">Trusted Care</h1>
            <p className="text-xs text-gray-400">
              Personal care intelligence
            </p>
          </div>
        </div>

        <p className="mb-4 text-[10px] font-semibold tracking-[2px] text-gray-400">
          WORKSPACE
        </p>

        <nav className="space-y-2">
          {navigation.map((item) => (
            <button
              key={item.name}
              onClick={() => {
                setActive(item.name);
                setMenuOpen(false);
              }}
              className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium ${
                active === item.name
                  ? "bg-violet-50 text-violet-700"
                  : "text-gray-500 hover:bg-gray-50"
              }`}
            >
              <item.icon size={19} />
              {item.name}
            </button>
          ))}
        </nav>

        <div className="mt-auto">
          <div className="mb-5 rounded-2xl bg-violet-50 p-4">
            <Sparkles size={20} className="mb-3 text-violet-600" />
            <p className="text-sm font-semibold">
              Care that remembers.
            </p>
            <p className="mt-2 text-xs leading-relaxed text-gray-500">
              Personalised around your routine,
              preferences and trusted professionals.
            </p>
          </div>

          <button
            onClick={() => { setActive("Settings"); setMenuOpen(false); }}
            className="flex items-center gap-3 px-4 py-3 text-sm text-gray-500"
          >
            <Settings size={19} />
            Settings
          </button>

          <div className="mt-4 flex items-center gap-3 border-t pt-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-100 font-semibold text-violet-700">
              {preferences.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <p className="text-sm font-semibold">{preferences.name}</p>
              <p className="text-xs text-gray-400">Demo account</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="lg:ml-64">

        <header className="flex items-center justify-between border-b border-gray-200 bg-white px-6 py-5 lg:px-10">
          <div>
            <p className="text-xs text-gray-400">
              Trusted Care / {active}
            </p>
            <h2 className="mt-1 text-lg font-semibold">
              {active}
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-500 sm:block">
              Prototype · Demo data
            </span>
            <button
              onClick={() => setActive("Notifications")}
              aria-label="Notifications"
              className="rounded-xl border border-gray-200 p-3"
            >
              <Bell size={19} />
            </button>
          </div>
        </header>

        <div className="mx-auto max-w-[1500px] p-5 lg:p-10">

          {active === "Overview" ? (
            <>
              {/* Welcome */}
              <div className="mb-8">
                <p className="mb-2 text-xs font-semibold tracking-[2px] text-violet-600">
                  YOUR PERSONAL CARE SPACE
                </p>
                <h1 className="text-3xl font-bold tracking-tight lg:text-4xl">
                  Welcome, {preferences.name}.
                </h1>
                <p className="mt-3 text-gray-500">
                  A little care, at the right time. · {preferences.city}
                </p>
              </div>

              {/* AI recommendation */}
              <section className="relative mb-6 overflow-hidden rounded-3xl bg-gradient-to-br from-[#EDE9FE] via-[#F3E8FF] to-[#FAF5FF] p-7 lg:p-10">
                <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-violet-300/20 blur-3xl" />

                <div className="relative max-w-xl">
                  <div className="mb-5 flex items-center gap-2 text-xs font-semibold tracking-wider text-violet-700">
                    <Sparkles size={17} />
                    TRUSTED CARE INTELLIGENCE
                  </div>

                  <h2 className="text-3xl font-bold leading-tight lg:text-4xl">
                    {suggest ? `Explore your ${preferences.service.toLowerCase()} routine.` : "Take care at your own pace."}
                  </h2>

                  <p className="mt-4 max-w-lg leading-relaxed text-gray-600">
                    {suggest ? `Your recorded service interval is ${days} days. Explore options with the AI assistant if you still need care.` : !hasNeed ? "Select the checkbox only if you currently need a service." : !preferences.reminders ? "Personalised reminders are disabled." : upcoming.length ? "You already have a demo appointment to review." : "Your preferred service window has not started yet."}
                  </p>

                  {suggest && (
                    <button
                      onClick={() => setActive("AI Assistant")}
                      className="mt-6 flex items-center gap-3 rounded-xl bg-violet-600 px-5 py-3 text-sm font-medium text-white hover:bg-violet-700"
                    >
                      Explore recommendation
                      <ArrowRight size={17} />
                    </button>
                  )}

                  <label className="mt-5 flex items-center gap-2 text-xs text-gray-600">
                    <input
                      type="checkbox"
                      checked={hasNeed}
                      onChange={(e) => setHasNeed(e.target.checked)}
                      className="accent-violet-600"
                    />
                    I currently need this service
                  </label>
                </div>
              </section>

              {/* Bento cards */}
              <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">

                <section className="rounded-2xl border border-gray-100 bg-white p-6">
                  <div className="mb-5 flex items-center justify-between">
                    <div className="rounded-xl bg-violet-50 p-3 text-violet-600">
                      <Clock size={21} />
                    </div>
                    <span className="rounded-full bg-violet-50 px-3 py-1 text-xs text-violet-700">
                      {windowLabel}
                    </span>
                  </div>

                  <p className="text-sm text-gray-500">
                    Your service cycle
                  </p>
                  <h3 className="mt-2 text-4xl font-bold">
                    {days}
                    <span className="ml-2 text-lg font-normal text-gray-400">
                      days
                    </span>
                  </h3>

                  <div className="mt-6 h-2 rounded-full bg-violet-100">
                    <div
  className="h-full rounded-full bg-violet-500 transition-all"
  style={{
    width: `${Math.min(
      100,
      (days /
        Math.max(1, preferences.maxDays)) * 100
    )}%`,
  }}
/>
                  </div>

                  <div className="mt-3 flex justify-between text-xs text-gray-400">
                    <span>{lastCompleted ? "Demo appointment date" : "Saved interval"}</span>
                    <span>{preferences.maxDays} days</span>
                  </div>

                  <p className="mt-5 text-sm text-gray-500">
                    Your preferred routine: every {preferences.minDays}–{preferences.maxDays} days.
                  </p>
                </section>

                <section className="rounded-2xl border border-gray-100 bg-white p-6">
                  <div className="mb-5 flex items-center justify-between">
                    <div className="rounded-xl bg-rose-50 p-3 text-rose-500">
                      <Heart size={21} />
                    </div>
                    <button
                      onClick={() => setActive("Professionals")}
                      aria-label="View professionals"
                    >
                      <ArrowUpRight size={20} className="text-gray-400" />
                    </button>
                  </div>

                  <p className="text-sm text-gray-500">
                    Your trusted professional
                  </p>

                  <div className="mt-4 flex items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-100 text-xl font-semibold text-orange-700">
                      {trusted?.name.split(" ").map(n => n[0]).join("") || "—"}
                    </div>
                    <div>
                      <h3 className="font-semibold">{preferences.professional}</h3>
                      <p className="text-xs text-gray-400">
                        {trusted ? `${trusted.role} · Fictional` : "No matched profile"}
                      </p>
                      <p className="mt-1 text-xs text-emerald-600">
                        {trusted ? (trusted.available ? "Available · Simulated" : "Unavailable · Simulated") : "Availability unknown"}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => setActive("Professionals")}
                    className="mt-6 w-full rounded-xl border border-gray-200 py-3 text-sm font-medium hover:bg-gray-50"
                  >
                    View professional
                  </button>
                </section>

                <section className="rounded-2xl border border-gray-100 bg-white p-6">
                  <div className="mb-5 flex items-center justify-between">
                    <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
                      <ShieldCheck size={21} />
                    </div>
                  </div>

                  <p className="text-sm text-gray-500">
                    Appointment reliability
                  </p>
                  <h3 className="mt-3 text-2xl font-bold">
                    {upcoming.length ? `${upcoming.length} upcoming` : "No upcoming appointments"}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-gray-500">
                    {cancelled.length ? `${cancelled.length} cancelled demo appointment(s). Review recovery options only if needed.` : "Review your demo appointments and preferences."}
                  </p>

                  <button
                    onClick={() => setActive("Appointments")}
                    className="mt-5 flex items-center gap-2 text-sm font-semibold text-violet-600"
                  >
                    View appointments
                    <ArrowRight size={16} />
                  </button>
                </section>
              </div>

              {/* Journey */}
              <section className="mt-6 rounded-2xl border border-gray-100 bg-white p-6 lg:p-8">
                <h2 className="text-xl font-semibold">
                  Your care journey
                </h2>
                <p className="mt-2 text-sm text-gray-500">
                  From your last service to your next trusted experience.
                </p>

                <div className="mt-8 grid gap-5 sm:grid-cols-3">
                  {[
                    {
                      title: "Last recorded service",
                      description: lastCompleted ? `${lastCompleted.date} · ${lastCompleted.professional} (demo)` : "No matching completed demo appointment recorded",
                      icon: CheckCircle2,
                      color: "bg-emerald-50 text-emerald-600",
                    },
                    {
                      title: "Personalised service window",
                      description: `Day ${preferences.minDays}–${preferences.maxDays} · Your routine`,
                      icon: Sparkles,
                      color: "bg-violet-50 text-violet-600",
                    },
                    {
                      title: "Next trusted appointment",
                      description: upcoming.length ? `${upcoming.length} upcoming demo appointment(s)` : "Awaiting your decision",
                      icon: CalendarDays,
                      color: "bg-gray-100 text-gray-500",
                    },
                  ].map((step) => (
                    <div
                      key={step.title}
                      className="rounded-xl border border-gray-100 p-4"
                    >
                      <div className={`mb-4 inline-flex rounded-xl p-3 ${step.color}`}>
                        <step.icon size={22} />
                      </div>
                      <h3 className="text-sm font-semibold">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-xs text-gray-500">
                        {step.description}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            </>
          ) : active === "Book Services" ? (
  <Services
    preferences={preferences}
    onBook={handleServiceBooking}
  />
) : active === "Professionals" ? (
  <Professionals
    preferences={preferences}
    selectedServices={selectedServices}
    onSelect={(name) =>
      savePreferences({
        ...preferences,
        professional: name,
      })
    }
    onContinue={() => {
      
      setActive("Appointments");
      window.scrollTo(0, 0);
    }}
  />
) : active === "My Preferences" ? (
  <Preferences
    preferences={preferences}
    onSave={savePreferences}
  />

) : active === "Notifications" ? (
  <section className="rounded-2xl bg-white p-6 space-y-4">
    <h2 className="text-xl font-bold">In-app updates</h2>
    <p>{upcoming.length} upcoming demo appointment(s).</p>
    <p>{cancelled.length} cancelled demo appointment(s).</p>
    <p>{preferences.reminders ? "Personalised routine suggestions enabled." : "Personalised routine suggestions disabled."}</p>
    <p className="text-sm text-gray-500">No external notifications are sent.</p>
    <button className="text-violet-600 font-semibold" onClick={() => setActive("Appointments")}>View appointments</button>
  </section>
) : active === "Settings" ? (
  <SettingsPage
    preferences={preferences}
    onNavigate={(page) => {
      setActive(page);
      window.scrollTo(0, 0);
    }}
  />
) : active === "AI Activity" ? (
  <AIActivity />
) : active === "AI Assistant" ? (
  <AIAssistant
  preferences={preferences}
  selectedServices={selectedServices}
  onNavigate={(page) => {
    setRecoveryRequest(null);
    setActive(page);
    window.scrollTo(0, 0);
  }}
  onRecover={(request) => {
    setRecoveryRequest(request);
    
    setActive("Appointments");
    window.scrollTo(0, 0);
  }}
  onDecline={() => {
    setRecoveryRequest(null);
  }}
/>
) : active === "Appointments" ? ( 
  <Appointments
  preferences={preferences}
  selectedServices={selectedServices}
  recoveryRequest={recoveryRequest}
  onRecoveryHandled={() =>
    setRecoveryRequest(null)
  }
  onBrowse={() => {
    setRecoveryRequest(null);
    setActive("Book Services");
    window.scrollTo(0, 0);
  }}
/>

) : (
  <section className="rounded-2xl border border-gray-100 bg-white p-8">
    <Sparkles
      className="mb-5 text-violet-600"
      size={30}
    />

    <h2 className="text-2xl font-bold">
      {active}
    </h2>

    <p className="mt-3 text-gray-500">
      This module will be implemented in the
      next development stage.
    </p>

    <button
      onClick={() => setActive("Overview")}
      className="mt-6 rounded-xl bg-black px-5 py-3 text-sm text-white"
    >
      Back to overview
    </button>
  </section>
)}

<footer className="mt-8 text-center text-xs text-gray-400">
  UC Trusted Care · NextLeap Product Management Prototype
  · Not affiliated with Urban Company
</footer>

        </div>
      </main>
    </div>
  );
}
