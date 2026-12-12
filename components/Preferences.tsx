
"use client";

import { useState } from "react";
import {
  UserRound,
  CalendarDays,
  Heart,
  Bell,
  Save,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

export type CustomerPreferences = {
  name: string;
  city: string;
  service: string;
  minDays: number;
  maxDays: number;
  daysSinceLastService: number;
  professional: string;
  appointmentTime: string;
  flexibility: string;
  products: string;
  notes: string;
  reminders: boolean;
};

export const defaultPreferences: CustomerPreferences = {
  name: "Ananya",
  city: "Bengaluru",
  service: "Facial",
  minDays: 35,
  maxDays: 45,
  daysSinceLastService: 36,
  professional: "Priya Sharma",
  appointmentTime: "Weekend mornings",
  flexibility: "Wait for trusted professional",
  products: "",
  notes: "",
  reminders: true,
};

const inputClass =
  "mt-2 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100";

type Props = {
  preferences: CustomerPreferences;
  onSave: (preferences: CustomerPreferences) => void;
};

export default function Preferences({
  preferences,
  onSave,
}: Props) {
  const [form, setForm] = useState(preferences);
  const [saved, setSaved] = useState(false);

  function update<K extends keyof CustomerPreferences>(
    key: K,
    value: CustomerPreferences[K]
  ) {
    setForm((previous) => ({
      ...previous,
      [key]: value,
    }));
    setSaved(false);
  }

  const valid =
    form.name.trim().length > 0 &&
    form.minDays > 0 &&
    form.maxDays >= form.minDays &&
    form.daysSinceLastService >= 0;

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold tracking-widest text-violet-600">
          YOUR PERSONAL SERVICE MEMORY
        </p>

        <h1 className="mt-2 text-3xl font-bold">
          My preferences
        </h1>

        <p className="mt-3 text-gray-500">
          Help Trusted Care understand your routine,
          requirements and trusted professionals.
        </p>
      </div>

      <div className="flex items-start gap-4 rounded-2xl bg-violet-50 p-5">
        <Sparkles className="shrink-0 text-violet-600" />
        <div>
          <h3 className="font-semibold text-violet-900">
            Care that remembers you
          </h3>
          <p className="mt-2 text-sm text-violet-700">
            Your saved preferences will guide future
            recommendations. You can change or remove
            them at any time.
          </p>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">

        {/* Personal information */}

        <section className="rounded-2xl border border-gray-100 bg-white p-6">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-xl bg-violet-50 p-3 text-violet-600">
              <UserRound size={22} />
            </div>
            <h2 className="text-lg font-semibold">
              Personal information
            </h2>
          </div>

          <div className="space-y-5">
            <label className="block text-sm font-medium">
              Display name
              <input
                className={inputClass}
                value={form.name}
                onChange={(e) =>
                  update("name", e.target.value)
                }
              />
            </label>

            <label className="block text-sm font-medium">
              City
              <select
                className={inputClass}
                value={form.city}
                onChange={(e) =>
                  update("city", e.target.value)
                }
              >
                <option>Bengaluru</option>
                <option>Mumbai</option>
                <option>Delhi</option>
                <option>Hyderabad</option>
                <option>Chennai</option>
                <option>Pune</option>
              </select>
            </label>
          </div>
        </section>

        {/* Service routine */}

        <section className="rounded-2xl border border-gray-100 bg-white p-6">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-xl bg-violet-50 p-3 text-violet-600">
              <CalendarDays size={22} />
            </div>
            <h2 className="text-lg font-semibold">
              Your service routine
            </h2>
          </div>

          <div className="space-y-5">
            <label className="block text-sm font-medium">
              Preferred service
              <select
                className={inputClass}
                value={form.service}
                onChange={(e) =>
                  update("service", e.target.value)
                }
              >
                <option>Facial</option>
                <option>Haircut</option>
                <option>Waxing</option>
                <option>Manicure</option>
                <option>Pedicure</option>
                <option>Beard grooming</option>
              </select>
            </label>

            <div className="grid grid-cols-2 gap-4">
              <label className="text-sm font-medium">
                Minimum interval (days)
                <input
                  type="number"
                  min={1}
                  className={inputClass}
                  value={form.minDays}
                  onChange={(e) =>
                    update("minDays", Number(e.target.value))
                  }
                />
              </label>

              <label className="text-sm font-medium">
                Maximum interval (days)
                <input
                  type="number"
                  min={1}
                  className={inputClass}
                  value={form.maxDays}
                  onChange={(e) =>
                    update("maxDays", Number(e.target.value))
                  }
                />
              </label>
            </div>

            <label className="block text-sm font-medium">
              Days since your last completed service
              <input
                type="number"
                min={0}
                className={inputClass}
                value={form.daysSinceLastService}
                onChange={(e) =>
                  update(
                    "daysSinceLastService",
                    Number(e.target.value)
                  )
                }
              />
            </label>
          </div>
        </section>

        {/* Professional preferences */}

        <section className="rounded-2xl border border-gray-100 bg-white p-6">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-xl bg-rose-50 p-3 text-rose-500">
              <Heart size={22} />
            </div>
            <h2 className="text-lg font-semibold">
              Trusted professional
            </h2>
          </div>

          <div className="space-y-5">
            <label className="block text-sm font-medium">
              Preferred professional (fictional)
              <select
                className={inputClass}
                value={form.professional}
                onChange={(e) =>
                  update("professional", e.target.value)
                }
              >
                <option>Priya Sharma</option>
                <option>Neha Verma</option>
                <option>Rahul Mehta</option>
                <option>Anjali Rao</option>
                <option>Vikram Singh</option>
                <option>Meera Patel</option>
                <option>No preference</option>
              </select>
            </label>

            <label className="block text-sm font-medium">
              If your preferred professional is unavailable
              <select
                className={inputClass}
                value={form.flexibility}
                onChange={(e) =>
                  update("flexibility", e.target.value)
                }
              >
                <option>Wait for trusted professional</option>
                <option>Find earliest suitable alternative</option>
                <option>Ask me before recommending</option>
              </select>
            </label>

            <label className="block text-sm font-medium">
              Preferred appointment time
              <select
                className={inputClass}
                value={form.appointmentTime}
                onChange={(e) =>
                  update("appointmentTime", e.target.value)
                }
              >
                <option>Weekend mornings</option>
                <option>Weekend evenings</option>
                <option>Weekday mornings</option>
                <option>Weekday evenings</option>
                <option>Any available time</option>
              </select>
            </label>
          </div>
        </section>

        {/* Service experience */}

        <section className="rounded-2xl border border-gray-100 bg-white p-6">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
              <Sparkles size={22} />
            </div>
            <h2 className="text-lg font-semibold">
              Service experience
            </h2>
          </div>

          <div className="space-y-5">
            <label className="block text-sm font-medium">
              Product preferences
              <textarea
                rows={3}
                className={inputClass}
                placeholder="Example: Fragrance-free products"
                value={form.products}
                onChange={(e) =>
                  update("products", e.target.value)
                }
              />
            </label>

            <label className="block text-sm font-medium">
              Additional requirements
              <textarea
                rows={4}
                className={inputClass}
                placeholder="Tell us what makes a service experience comfortable for you..."
                value={form.notes}
                onChange={(e) =>
                  update("notes", e.target.value)
                }
              />
            </label>
          </div>
        </section>
      </div>

      {/* Reminder consent */}

      <section className="flex items-center justify-between gap-5 rounded-2xl border border-gray-100 bg-white p-6">
        <div className="flex items-center gap-4">
          <div className="rounded-xl bg-violet-50 p-3 text-violet-600">
            <Bell size={22} />
          </div>
          <div>
            <h3 className="font-semibold">
              Personalised reminders
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              Receive in-app suggestions near your
              preferred service window.
            </p>
          </div>
        </div>

        <button
          role="switch"
          aria-label="Personalised reminders"
          aria-checked={form.reminders}
          onClick={() =>
            update("reminders", !form.reminders)
          }
          className={`relative h-7 w-12 shrink-0 rounded-full ${
            form.reminders
              ? "bg-violet-600"
              : "bg-gray-300"
          }`}
        >
          <span
            className={`absolute top-1 h-5 w-5 rounded-full bg-white transition-all ${
              form.reminders ? "left-6" : "left-1"
            }`}
          />
        </button>
      </section>

      {!valid && (
        <p className="text-sm text-red-600">
          Enter a valid name and service interval.
          Maximum interval must be at least the minimum.
        </p>
      )}

      <div className="flex items-center justify-end gap-4">
        {saved && (
          <span className="flex items-center gap-2 text-sm text-emerald-600">
            <CheckCircle2 size={18} />
            Preferences saved
          </span>
        )}

        <button
          disabled={!valid}
          onClick={() => {
            onSave(form);
            setSaved(true);
          }}
          className="flex items-center gap-2 rounded-xl bg-violet-600 px-6 py-3 text-sm font-semibold text-white hover:bg-violet-700"
        >
          <Save size={18} />
          Save preferences
        </button>
      </div>
    </div>
  );
}
