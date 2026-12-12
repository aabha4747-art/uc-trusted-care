
"use client";

import {
  Settings as SettingsIcon,
  User,
  MapPin,
  ShieldCheck,
  Brain,
  Sparkles,
  CalendarDays,
  Download,
  Trash2,
  ChevronRight,
  Database,
  Info,
  CheckCircle2,
  Lock,
  Heart,
} from "lucide-react";

import { useState } from "react";

import {
  type CustomerPreferences,
} from "./Preferences";

import {
  getAnalytics,
  getEvaluations,
} from "./aiAnalytics";

type Props = {
  preferences: CustomerPreferences;
  onNavigate: (page: string) => void;
};

const storageKeys = [
  "trusted-care-preferences",
  "trusted-care-appointments",
  "trusted-care-ai-activity",
  "trusted-care-analytics",
  "trusted-care-evaluations",
];

export default function Settings({
  preferences,
  onNavigate,
}: Props) {
  const [message, setMessage] = useState("");

  function readLocalData(key: string) {
    try {
      return JSON.parse(
        localStorage.getItem(key) || "null"
      );
    } catch {
      return null;
    }
  }

  function exportCustomerData() {
    const data = {
      application: "Trusted Care",
      exportedAt: new Date().toISOString(),
      preferences,
      appointments:
        readLocalData("trusted-care-appointments") || [],
      analytics: getAnalytics(),
      evaluations: getEvaluations(),
      legacyActivity:
        readLocalData("trusted-care-ai-activity") || [],
      disclaimer:
        "Prototype data only. Appointments and professional profiles are simulated.",
    };

    const blob = new Blob(
      [JSON.stringify(data, null, 2)],
      { type: "application/json" }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = "trusted-care-my-data.json";

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);

    setMessage("Your prototype data export has been generated.");
  }

  function resetData() {
    const confirmed = window.confirm(
      "This will remove locally saved preferences, appointments, analytics and evaluation results. Export your evidence first. Continue?"
    );

    if (!confirmed) return;

    storageKeys.forEach((key) => {
      localStorage.removeItem(key);
    });

    window.location.reload();
  }

  const privacyItems = [
    {
      icon: Brain,
      title: "Customer preference memory",
      description:
        "Your service preferences and trusted professional are saved locally in this browser.",
    },
    {
      icon: Sparkles,
      title: "AI data processing",
      description:
        "When you use the AI assistant, your message, recent conversation and application context are sent to the Gemini API for processing.",
    },
    {
      icon: CalendarDays,
      title: "Simulated appointment information",
      description:
        "Appointment history and availability belong to the prototype, not Urban Company's live booking system.",
    },
    {
      icon: ShieldCheck,
      title: "Human-controlled actions",
      description:
        "The AI can recommend recovery options, but you must review and confirm any simulated appointment.",
    },
    {
      icon: Database,
      title: "Local analytics",
      description:
        "Interaction events, tool names, response durations and manual evaluation results are stored in your browser.",
    },
    {
      icon: Lock,
      title: "Sensitive information",
      description:
        "Do not enter passwords, payment details, phone numbers, home addresses or sensitive personal information.",
    },
  ];

  return (
    <div className="space-y-7 pb-12">

      {/* Page heading */}

      <div>
        <p className="text-xs font-semibold tracking-[2px] text-violet-600">
          YOUR ACCOUNT & PRIVACY
        </p>

        <h1 className="mt-2 text-3xl font-bold lg:text-4xl">
          Settings
        </h1>

        <p className="mt-3 text-sm text-gray-500">
          Manage your preferences, understand AI processing
          and stay in control of your prototype data.
        </p>
      </div>

      {/* Profile */}

      <section className="rounded-2xl border border-gray-100 bg-white p-6">

        <div className="flex flex-wrap items-center gap-5">

          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-violet-100 text-2xl font-bold text-violet-700">
            {preferences.name?.charAt(0).toUpperCase() || "U"}
          </div>

          <div className="flex-1">
            <h2 className="text-xl font-bold">
              {preferences.name || "Demo customer"}
            </h2>

            <div className="mt-2 flex items-center gap-2 text-sm text-gray-500">
              <MapPin size={15} />
              {preferences.city || "City not selected"}
            </div>

            <p className="mt-2 text-xs text-violet-600">
              Local prototype profile
            </p>
          </div>

          <button
            onClick={() => onNavigate("My Preferences")}
            className="flex items-center gap-2 rounded-xl border border-gray-200 px-4 py-3 text-sm font-medium hover:bg-gray-50"
          >
            <User size={17} />
            Edit preferences
            <ChevronRight size={16} />
          </button>
        </div>
      </section>

      {/* Privacy and AI transparency */}

      <section className="rounded-2xl border border-gray-100 bg-white p-6 lg:p-8">

        <div className="flex items-center gap-3">

          <div className="rounded-xl bg-violet-50 p-3 text-violet-600">
            <ShieldCheck size={24} />
          </div>

          <div>
            <h2 className="text-xl font-bold">
              Privacy & AI transparency
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              Understand how your information is used.
            </p>
          </div>
        </div>

        <div className="mt-7 divide-y divide-gray-100">

          {privacyItems.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="flex items-start gap-4 py-5"
              >
                <div className="shrink-0 rounded-xl bg-violet-50 p-3 text-violet-600">
                  <Icon size={20} />
                </div>

                <div>
                  <h3 className="text-sm font-semibold">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-gray-500">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-5 flex items-start gap-3 rounded-xl bg-amber-50 p-4 text-xs leading-relaxed text-amber-800">
          <Info size={20} className="shrink-0" />

          Local storage does not mean all processing
          happens on your device. AI requests are
          processed by an external AI provider.
          Resetting local data does not delete information
          previously processed by that provider.
        </div>
      </section>

      {/* Data management */}

      <section className="rounded-2xl border border-gray-100 bg-white p-6 lg:p-8">

        <h2 className="text-xl font-bold">
          Data management
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          Export or remove your locally stored prototype data.
        </p>

        <div className="mt-6 space-y-4">

          <button
            onClick={exportCustomerData}
            className="flex w-full items-center gap-4 rounded-xl border border-gray-200 p-5 text-left hover:bg-gray-50"
          >
            <div className="rounded-xl bg-violet-50 p-3 text-violet-600">
              <Download size={22} />
            </div>

            <div className="flex-1">
              <p className="text-sm font-semibold">
                Export my data
              </p>

              <p className="mt-2 text-xs text-gray-500">
                Download preferences, appointments,
                analytics and evaluation results.
              </p>
            </div>

            <ChevronRight
              size={20}
              className="text-gray-400"
            />
          </button>

          <button
            onClick={() => onNavigate("AI Activity")}
            className="flex w-full items-center gap-4 rounded-xl border border-gray-200 p-5 text-left hover:bg-gray-50"
          >
            <div className="rounded-xl bg-violet-50 p-3 text-violet-600">
              <Sparkles size={22} />
            </div>

            <div className="flex-1">
              <p className="text-sm font-semibold">
                Review AI activity
              </p>

              <p className="mt-2 text-xs text-gray-500">
                Inspect tool usage and recorded AI events.
              </p>
            </div>

            <ChevronRight
              size={20}
              className="text-gray-400"
            />
          </button>

          <button
            onClick={resetData}
            className="flex w-full items-center gap-4 rounded-xl border border-rose-100 p-5 text-left hover:bg-rose-50"
          >
            <div className="rounded-xl bg-rose-50 p-3 text-rose-600">
              <Trash2 size={22} />
            </div>

            <div className="flex-1">
              <p className="text-sm font-semibold text-rose-600">
                Reset prototype data
              </p>

              <p className="mt-2 text-xs text-gray-500">
                Remove saved preferences, appointments,
                analytics and evaluations from this browser.
              </p>
            </div>

            <ChevronRight
              size={20}
              className="text-rose-400"
            />
          </button>
        </div>

        {message && (
          <div
            role="status"
            className="mt-5 flex items-center gap-3 rounded-xl bg-emerald-50 p-4 text-sm text-emerald-700"
          >
            <CheckCircle2 size={20} />
            {message}
          </div>
        )}
      </section>

      {/* Responsible AI principles */}

      <section className="rounded-2xl border border-gray-100 bg-white p-6 lg:p-8">

        <div className="flex items-center gap-3">

          <div className="rounded-xl bg-rose-50 p-3 text-rose-600">
            <Heart size={23} />
          </div>

          <h2 className="text-xl font-bold">
            Our AI principles
          </h2>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">

          {[
            {
              title: "Genuine customer need",
              description:
                "Support repeat services only when they are relevant to the customer.",
            },
            {
              title: "Trust and continuity",
              description:
                "Consider familiar professionals and compatible alternatives.",
            },
            {
              title: "Customer autonomy",
              description:
                "Customers can decline recommendations without pressure.",
            },
            {
              title: "Transparent limitations",
              description:
                "Never represent simulated availability or bookings as real.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-xl bg-gray-50 p-5"
            >
              <CheckCircle2
                size={20}
                className="text-violet-600"
              />

              <h3 className="mt-3 text-sm font-semibold">
                {item.title}
              </h3>

              <p className="mt-2 text-xs leading-relaxed text-gray-500">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* About */}

      <section className="rounded-3xl bg-gradient-to-br from-violet-100 via-purple-50 to-white p-8">

        <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-violet-700">
          <SettingsIcon size={19} />
          ABOUT THE PROTOTYPE
        </div>

        <h2 className="mt-4 text-3xl font-bold">
          Trusted Care
        </h2>

        <p className="mt-3 text-sm leading-relaxed text-gray-600">
          An AI-native service continuity and appointment
          recovery prototype exploring how customer trust,
          personalised assistance and recovery from
          cancellations could support repeat service usage.
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {[
            "MVP v1.0",
            "NextLeap Project",
            "Gemini AI",
            "Next.js",
          ].map((label) => (
            <span
              key={label}
              className="rounded-full bg-white px-4 py-2 text-xs font-medium text-violet-700"
            >
              {label}
            </span>
          ))}
        </div>

        <div className="mt-6 border-t border-violet-200 pt-5 text-xs leading-relaxed text-gray-500">
          Independent educational prototype. Not affiliated
          with Urban Company. No real services, payments,
          professional communication or bookings are
          processed. Actual retention impact has not
          been established.
        </div>
      </section>
    </div>
  );
}
