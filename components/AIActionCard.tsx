
"use client";

import { useState } from "react";
import {
  CalendarClock,
  Users,
  Heart,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

import {
  professionals,
  matchProfessionals,
} from "./Professionals";

import type { CustomerPreferences } from "./Preferences";
import type { Service } from "./Services";

export type RecoveryAppointment = {
  id: string;
  services: Service[];
  professional: string;
  date: string;
  time: string;
  total: number;
  duration: number;
  status: "Upcoming" | "Cancelled" | "Completed";
};

export type RecoveryRequest = {
  appointmentId: string;
  professional: string;
};

type Props = {
  appointment: RecoveryAppointment;
  preferences: CustomerPreferences;
  onRecover: (request: RecoveryRequest) => void;
  onDecline: () => void;
  disabled?: boolean;
};

export default function AIActionCard({
  appointment,
  preferences,
  onRecover,
  onDecline,
  disabled = false,
}: Props) {
  const [showAlternatives, setShowAlternatives] =
    useState(false);

  const [declined, setDeclined] = useState(false);

  const originalProfessional = professionals.find(
    (p) => p.name === appointment.professional
  );

  const matches = matchProfessionals(
    preferences,
    appointment.services
  ).filter(
    (item) =>
      item.eligible && item.professional.available
  );

  const originalAvailable = matches.some(
    (item) =>
      item.professional.name ===
      appointment.professional
  );

  const alternatives = matches.filter(
    (item) =>
      item.professional.name !==
      appointment.professional
  );

  if (declined) {
    return (
      <div className="mt-4 flex items-start gap-3 rounded-2xl bg-emerald-50 p-5 text-sm text-emerald-800">
        <CheckCircle2 size={20} className="shrink-0" />

        <div>
          <p className="font-semibold">
            No appointment needed right now.
          </p>

          <p className="mt-2 text-xs">
            Your cancelled appointment remains
            unchanged. Return whenever you need care.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-5 w-full max-w-lg overflow-hidden rounded-2xl border border-violet-100 bg-white whitespace-normal">

      {/* Card heading */}
      <div className="flex items-center gap-2 bg-violet-50 px-5 py-3 text-xs font-semibold tracking-wider text-violet-700">
        <CalendarClock size={17} />
        PERSONALISED APPOINTMENT RECOVERY
      </div>

      <div className="space-y-5 p-5">

        {/* Original professional */}
        <div className="flex items-center gap-4">
          {originalProfessional && (
            <img
              src={originalProfessional.image}
              alt={originalProfessional.name}
              className="h-20 w-20 rounded-xl object-cover object-top"
            />
          )}

          <div className="min-w-0 flex-1">
            <h3 className="text-lg font-bold text-gray-900">
              {appointment.professional}
            </h3>

            <p className="mt-1 text-xs font-medium text-violet-600">
              {appointment.professional ===
              preferences.professional
                ? "Your trusted professional"
                : "Original professional"}
            </p>

            <p className="mt-1 text-xs text-gray-400">
              Fictional professional profile
            </p>

            <p
              className={`mt-2 text-xs font-medium ${
                originalAvailable
                  ? "text-emerald-600"
                  : "text-amber-600"
              }`}
            >
              {originalAvailable
                ? "Eligible · Simulated availability"
                : "Currently unavailable or ineligible"}
            </p>
          </div>
        </div>

        {/* Original services */}
        <div className="space-y-3 rounded-xl bg-gray-50 p-4">
          {appointment.services.map((service) => (
            <div
              key={service.id}
              className="flex items-center gap-3"
            >
              <img
                src={service.image}
                alt={service.name}
                className="h-12 w-12 rounded-lg object-cover"
              />

              <div className="flex-1">
                <p className="text-sm font-semibold">
                  {service.name}
                </p>

                <p className="mt-1 text-xs text-gray-500">
                  {service.duration} min
                </p>
              </div>

              <p className="text-sm font-semibold">
                ₹{service.price.toLocaleString("en-IN")}
              </p>
            </div>
          ))}

          <div className="flex justify-between border-t border-gray-200 pt-3 text-sm font-bold">
            <span>
              {appointment.duration} min
            </span>

            <span>
              ₹{appointment.total.toLocaleString("en-IN")}
            </span>
          </div>
        </div>

        {/* Cancelled appointment */}
        <div className="rounded-xl bg-amber-50 p-4">
          <p className="text-xs font-semibold text-amber-700">
            CANCELLED APPOINTMENT
          </p>

          <p className="mt-2 text-sm text-amber-900">
            {new Date(
              appointment.date + "T00:00:00"
            ).toLocaleDateString("en-IN", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
            {" · "}
            {appointment.time}
          </p>
        </div>

        {/* Recovery actions */}
        <div className="space-y-3">
          <button
            disabled={!originalAvailable || disabled}
            onClick={() =>
              onRecover({
                appointmentId: appointment.id,
                professional: appointment.professional,
              })
            }
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 px-4 py-4 text-sm font-semibold text-white disabled:opacity-40"
          >
            <CalendarClock size={18} />
            Explore rescheduling options
          </button>

          <button
            disabled={disabled}
            onClick={() =>
              setShowAlternatives(!showAlternatives)
            }
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-violet-200 px-4 py-4 text-sm font-semibold text-violet-700 disabled:opacity-40"
          >
            <Users size={18} />

            {showAlternatives
              ? "Hide alternative professionals"
              : "Explore alternative professionals"}
          </button>

          {/* Alternative professionals */}
          {showAlternatives && (
            <div className="space-y-3 rounded-xl bg-violet-50 p-4">
              <p className="text-xs font-semibold text-violet-700">
                ELIGIBLE ALTERNATIVES
              </p>

              {alternatives.length === 0 && (
                <p className="text-sm text-gray-600">
                  No eligible alternatives are currently
                  available in the simulation.
                </p>
              )}

              {alternatives.map(({ professional: p }) => (
                <div
                  key={p.id}
                  className="rounded-xl border border-violet-100 bg-white p-3"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={p.image}
                      alt={p.name}
                      className="h-14 w-14 rounded-lg object-cover object-top"
                    />

                    <div className="flex-1">
                      <p className="text-sm font-bold">
                        {p.name}
                      </p>

                      <p className="text-xs text-gray-500">
                        {p.role}
                      </p>

                      <p className="mt-1 text-xs text-emerald-600">
                        Matches all selected services
                      </p>
                    </div>
                  </div>

                  <p className="mt-3 text-xs text-gray-500">
                    {p.slots.join(" · ")}
                  </p>

                  <button
                    disabled={disabled}
                    onClick={() =>
                      onRecover({
                        appointmentId: appointment.id,
                        professional: p.name,
                      })
                    }
                    className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-black py-3 text-xs font-semibold text-white disabled:opacity-40"
                  >
                    Continue with {p.name.split(" ")[0]}
                    <ArrowRight size={15} />
                  </button>
                </div>
              ))}
            </div>
          )}

          <button
            disabled={disabled}
            onClick={() => {
              setDeclined(true);
              onDecline();
            }}
            className="flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm text-gray-500 hover:bg-gray-50 disabled:opacity-40"
          >
            <Heart size={17} />
            I don't need this service anymore
          </button>
        </div>

        <p className="text-center text-xs leading-relaxed text-gray-400">
          AI-assisted recovery · Rule-based eligibility
          · Simulated appointments only
        </p>
      </div>
    </div>
  );
}
