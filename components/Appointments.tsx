
"use client";

import { useState, useEffect } from "react";
import {
  CalendarDays,
  Clock,
  Heart,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  ShoppingBag,
  ShieldCheck,
  CalendarClock,
  XCircle,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import type { CustomerPreferences } from "./Preferences";
import type { Service } from "./Services";
import {
  professionals,
  matchProfessionals,
} from "./Professionals";

import type {
  RecoveryRequest,
} from "./AIActionCard";

import { trackEvent } from "./aiAnalytics";

type Appointment = {
  id: string;
  services: Service[];
  professional: string;
  date: string;
  time: string;
  total: number;
  duration: number;
  status: "Upcoming" | "Cancelled" | "Completed";
};

type Props = {
  preferences: CustomerPreferences;
  selectedServices: Service[];
  onBrowse: () => void;
  recoveryRequest?: RecoveryRequest | null;
  onRecoveryHandled?: () => void;
};
const STORAGE_KEY = "trusted-care-appointments";

function dateKey(date: Date) {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");
}

function formatDate(value: string) {
  return new Date(value + "T00:00:00").toLocaleDateString(
    "en-IN",
    {
      weekday: "short",
      day: "numeric",
      month: "long",
      year: "numeric",
    }
  );
}

export default function Appointments({
  preferences,
  selectedServices,
  onBrowse,
  recoveryRequest,
  onRecoveryHandled,
}: Props) {
  const [appointments, setAppointments] =
    useState<Appointment[]>([]);

  const [ready, setReady] = useState(false);

  const [services, setServices] =
    useState<Service[]>(selectedServices);

  const [professionalName, setProfessionalName] =
    useState(preferences.professional);

  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [week, setWeek] = useState(0);

  const [view, setView] =
    useState("Plan appointment");

  const [message, setMessage] = useState("");

  const [rescheduleId, setRescheduleId] =
    useState<string | null>(null);

  const [recovery, setRecovery] =
    useState<Appointment | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);

      if (saved) {
        setAppointments(JSON.parse(saved));
      }
    } catch {
      setAppointments([]);
    }

    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(appointments)
      );
    }
  }, [appointments, ready]);

  useEffect(() => {
  if (!ready || !recoveryRequest) return;

  const original = appointments.find(
    (appointment) =>
      appointment.id ===
        recoveryRequest.appointmentId &&
      appointment.status === "Cancelled"
  );

  if (!original) {
    setMessage(
      "This cancelled appointment could not be found."
    );

    onRecoveryHandled?.();
    return;
  }

  const validProfessional = matchProfessionals(
    preferences,
    original.services
  ).some(
    (item) =>
      item.eligible &&
      item.professional.available &&
      item.professional.name ===
        recoveryRequest.professional
  );

  if (!validProfessional) {
    setMessage(
      "The selected professional is no longer eligible or available."
    );

    onRecoveryHandled?.();
    return;
  }

  setServices([...original.services]);
  setProfessionalName(
    recoveryRequest.professional
  );

  setRescheduleId(original.id);
  setDate("");
  setTime("");
  setWeek(0);
  setRecovery(null);
  setView("Plan appointment");

  setMessage(
    "Your AI-assisted recovery plan is ready. Choose a new date and time to continue."
  );

  onRecoveryHandled?.();
}, [
  ready,
  recoveryRequest,
  appointments,
  preferences,
  onRecoveryHandled,
]);

  const matches = matchProfessionals(
    preferences,
    services
  );

  const eligible = matches.filter(
    (item) =>
      item.eligible &&
      item.professional.available
  );

  const professional =
    eligible.find(
      (item) =>
        item.professional.name === professionalName
    )?.professional ||
    eligible[0]?.professional;

  const total = services.reduce(
    (sum, service) => sum + service.price,
    0
  );

  const duration = services.reduce(
    (sum, service) => sum + service.duration,
    0
  );

  const dates = Array.from(
    { length: 7 },
    (_, index) => {
      const day = new Date();

      day.setDate(
        day.getDate() + 1 + week * 7 + index
      );

      return day;
    }
  );

  const selectedDate = date
    ? new Date(date + "T00:00:00")
    : null;

  const isWeekend =
    selectedDate?.getDay() === 0 ||
    selectedDate?.getDay() === 6;

  const morningPreference = isWeekend
    ? "Weekend mornings"
    : "Weekday mornings";

  const eveningPreference = isWeekend
    ? "Weekend evenings"
    : "Weekday evenings";

  const availableTimes: string[] = [];

  if (date && professional) {
    if (
      professional.slots.includes(morningPreference)
    ) {
      availableTimes.push(
        "09:00 AM",
        "10:30 AM",
        "11:30 AM"
      );
    }

    if (
      professional.slots.includes(eveningPreference)
    ) {
      availableTimes.push(
        "04:00 PM",
        "05:30 PM",
        "07:00 PM"
      );
    }
  }

  const freeTimes = availableTimes.filter(
    (slot) =>
      !appointments.some(
        (appointment) =>
          appointment.id !== rescheduleId &&
          appointment.status === "Upcoming" &&
          appointment.professional === professional?.name &&
          appointment.date === date &&
          appointment.time === slot
      )
  );

  const preferredUnavailable =
    preferences.professional !== "No preference" &&
    !eligible.some(
      (item) =>
        item.professional.name === preferences.professional
    );

  const upcoming = appointments.filter(
    (appointment) =>
      appointment.status === "Upcoming"
  );

  function confirmAppointment() {
    if (
      !ready ||
      !professional ||
      !date ||
      !time ||
      !freeTimes.includes(time) ||
      services.length === 0
    ) {
      return;
    }

    const appointment: Appointment = {
      id: rescheduleId || crypto.randomUUID(),
      services: [...services],
      professional: professional.name,
      date,
      time,
      total,
      duration,
      status: "Upcoming",
    };

    setAppointments((previous) =>
      rescheduleId
        ? previous.map((item) =>
            item.id === rescheduleId
              ? appointment
              : item
          )
        : [appointment, ...previous]
    );

    setMessage(
      rescheduleId
        ? "Your demo appointment has been rescheduled."
        : "Your demo appointment has been confirmed."
    );

    if (rescheduleId) {
  const original = appointments.find(
    (item) => item.id === rescheduleId
  );

  if (original?.status === "Cancelled") {
    trackEvent("recovery_confirmed", {
      appointmentId: appointment.id,
    });
  }
} else {
  trackEvent("appointment_confirmed", {
    appointmentId: appointment.id,
  });
}

    setRescheduleId(null);
    setRecovery(null);
    setDate("");
    setTime("");
    setView("My appointments");
  }

  function cancelAppointment(
    appointment: Appointment
  ) {
    setAppointments((previous) =>
      previous.map((item) =>
        item.id === appointment.id
          ? { ...item, status: "Cancelled" }
          : item
      )
    );

    setRecovery(appointment);

    setMessage(
      "Your demo appointment has been cancelled."
    );
  }

  function rescheduleAppointment(
    appointment: Appointment
  ) {
    setServices(appointment.services);
    setProfessionalName(appointment.professional);
    setRescheduleId(appointment.id);
    setDate("");
    setTime("");
    setWeek(0);
    setRecovery(null);
    setMessage("");
    setView("Plan appointment");
  }

  function completeAppointment(id: string) {

    if (
  appointments.some(
    (item) =>
      item.id === id &&
      item.status === "Upcoming"
  )
) {
  trackEvent("service_completed", {
    appointmentId: id,
  });
}
    setAppointments((previous) =>
      previous.map((item) =>
        item.id === id
          ? { ...item, status: "Completed" }
          : item
      )
    );

    setMessage(
      "Service marked as completed in the simulation."
    );
  }

  return (
    <div className="space-y-7 pb-12">
      {/* Page heading */}
      <div>
        <p className="text-xs font-semibold tracking-[2px] text-violet-600">
          CARE ON YOUR TERMS
        </p>

        <h1 className="mt-2 text-3xl font-bold lg:text-4xl">
          Your appointments
        </h1>

        <p className="mt-3 text-gray-500">
          Plan, manage and reconnect with your
          personal care routine.
        </p>
      </div>

      {/* Navigation */}
      <div className="flex flex-wrap gap-3">
        {[
          "Plan appointment",
          "My appointments",
          "Service history",
        ].map((item) => (
          <button
            key={item}
            onClick={() => {
              setView(item);
              setMessage("");
            }}
            className={`rounded-full px-5 py-3 text-sm font-medium ${
              view === item
                ? "bg-black text-white"
                : "border border-gray-200 bg-white text-gray-600"
            }`}
          >
            {item}

            {item === "My appointments" &&
              ` (${upcoming.length})`}
          </button>
        ))}
      </div>

      {message && (
        <div className="flex items-center gap-3 rounded-2xl bg-emerald-50 p-5 text-sm text-emerald-700">
          <CheckCircle2 size={21} />
          {message}
        </div>
      )}

      {rescheduleId && view === "Plan appointment" && (
  <div className="flex items-start gap-4 rounded-2xl border border-violet-100 bg-violet-50 p-5">
    <CalendarClock
      size={24}
      className="shrink-0 text-violet-600"
    />

    <div>
      <p className="text-sm font-semibold text-violet-800">
        Appointment recovery in progress
      </p>

      <p className="mt-2 text-xs leading-relaxed text-violet-700">
        Your original services have been preserved.
        Choose a suitable professional, date and time.
        Your appointment will only change after you
        confirm the reschedule.
      </p>
    </div>
  </div>
)}

      {/* Appointment planner */}
      {view === "Plan appointment" && (
        <>
          {services.length === 0 ? (
            <section className="rounded-3xl bg-white p-12 text-center">
              <ShoppingBag
                size={45}
                className="mx-auto text-violet-400"
              />

              <h2 className="mt-5 text-xl font-bold">
                Start with your care needs
              </h2>

              <p className="mt-3 text-sm text-gray-500">
                Select individual services or build
                your own care combination.
              </p>

              <button
                onClick={onBrowse}
                className="mt-6 rounded-xl bg-black px-6 py-3 text-sm font-semibold text-white"
              >
                Explore services
              </button>
            </section>
          ) : (
            <div className="grid items-start gap-6 xl:grid-cols-3">
              <div className="space-y-6 xl:col-span-2">

                {/* Professional selection */}
                <section className="rounded-2xl border border-gray-100 bg-white p-6">
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-violet-50 p-3 text-violet-600">
                      <Heart size={22} />
                    </div>

                    <div>
                      <h2 className="text-xl font-bold">
                        Choose your professional
                      </h2>

                      <p className="mt-1 text-xs text-gray-500">
                        Matched to your selected services
                      </p>
                    </div>
                  </div>

                  {preferredUnavailable && (
                    <div className="mt-5 rounded-xl bg-amber-50 p-4 text-sm text-amber-800">
                      Your trusted professional is
                      unavailable or cannot provide
                      every selected service.
                      You can choose an eligible
                      alternative or return later.
                    </div>
                  )}

                  {eligible.length === 0 && (
                    <div className="mt-5 rounded-xl bg-gray-50 p-5">
                      <p className="font-semibold">
                        No eligible professional found
                      </p>

                      <p className="mt-2 text-sm text-gray-500">
                        Try splitting your selected
                        services into separate appointments.
                      </p>

                      <button
                        onClick={onBrowse}
                        className="mt-4 text-sm font-semibold text-violet-600"
                      >
                        Edit service selection
                      </button>
                    </div>
                  )}

                  <div className="mt-5 space-y-3">
                    {eligible.map(({ professional: p }) => (
                      <button
                        key={p.id}
                        onClick={() => {
                          setProfessionalName(p.name);
                          setDate("");
                          setTime("");
                        }}
                        className={`flex w-full items-center gap-4 rounded-2xl border p-4 text-left ${
                          professional?.id === p.id
                            ? "border-violet-500 bg-violet-50"
                            : "border-gray-200"
                        }`}
                      >
                        <img
                          src={p.image}
                          alt={p.name}
                          className="h-16 w-16 rounded-xl object-cover object-top"
                        />

                        <div className="flex-1">
                          <p className="font-semibold">
                            {p.name}
                          </p>

                          <p className="mt-1 text-xs text-gray-500">
                            {p.role}
                          </p>

                          <p className="mt-2 text-xs text-emerald-600">
                            Eligible · Simulated availability
                          </p>

                          {p.name === preferences.professional && (
                            <p className="mt-1 text-xs font-medium text-violet-600">
                              Your trusted professional
                            </p>
                          )}
                        </div>

                        {professional?.id === p.id && (
                          <CheckCircle2
                            size={23}
                            className="text-violet-600"
                          />
                        )}
                      </button>
                    ))}
                  </div>
                </section>

                {/* Date selection */}
                <section className="rounded-2xl border border-gray-100 bg-white p-6">
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-violet-50 p-3 text-violet-600">
                      <CalendarDays size={22} />
                    </div>

                    <h2 className="text-xl font-bold">
                      Select a date
                    </h2>
                  </div>

                  <div className="mt-6 flex items-center justify-between">
                    <button
                      aria-label="Previous week"
                      disabled={week === 0}
                      onClick={() =>
                        setWeek((previous) =>
                          Math.max(0, previous - 1)
                        )
                      }
                      className="rounded-lg border p-2 disabled:opacity-30"
                    >
                      <ChevronLeft size={20} />
                    </button>

                    <p className="text-sm font-semibold">
                      {dates[0].toLocaleDateString(
                        "en-IN",
                        {
                          month: "long",
                          year: "numeric",
                        }
                      )}
                    </p>

                    <button
                      aria-label="Next week"
                      disabled={week >= 12}
                      onClick={() =>
                        setWeek((previous) => previous + 1)
                      }
                      className="rounded-lg border p-2 disabled:opacity-30"
                    >
                      <ChevronRight size={20} />
                    </button>
                  </div>

                  <div className="mt-5 grid grid-cols-7 gap-2">
                    {dates.map((day) => {
                      const value = dateKey(day);

                      return (
                        <button
                          key={value}
                          disabled={!professional}
                          onClick={() => {
                            setDate(value);
                            setTime("");
                          }}
                          className={`rounded-xl border px-1 py-4 text-center ${
                            date === value
                              ? "border-violet-600 bg-violet-600 text-white"
                              : "border-gray-100 bg-gray-50"
                          }`}
                        >
                          <p className="text-xs">
                            {day.toLocaleDateString(
                              "en-IN",
                              { weekday: "short" }
                            )}
                          </p>

                          <p className="mt-2 text-xl font-bold">
                            {day.getDate()}
                          </p>

                          <p className="mt-1 text-[10px]">
                            {day.toLocaleDateString(
                              "en-IN",
                              { month: "short" }
                            )}
                          </p>
                        </button>
                      );
                    })}
                  </div>

                  <p className="mt-4 text-xs text-gray-400">
                    Dates and availability are simulated.
                  </p>
                </section>

                {/* Time slots */}
                <section className="rounded-2xl border border-gray-100 bg-white p-6">
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-violet-50 p-3 text-violet-600">
                      <Clock size={22} />
                    </div>

                    <h2 className="text-xl font-bold">
                      Available time slots
                    </h2>
                  </div>

                  {!date ? (
                    <p className="mt-5 text-sm text-gray-500">
                      Select a date to explore available
                      time slots.
                    </p>
                  ) : freeTimes.length === 0 ? (
                    <div className="mt-5 rounded-xl bg-amber-50 p-4 text-sm text-amber-800">
                      No simulated slots are available
                      on this date. Try another date
                      or eligible professional.
                    </div>
                  ) : (
                    <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                      {freeTimes.map((slot) => (
                        <button
                          key={slot}
                          onClick={() => setTime(slot)}
                          className={`rounded-xl border py-3 text-sm font-medium ${
                            time === slot
                              ? "border-violet-500 bg-violet-50 text-violet-700"
                              : "border-gray-200 text-gray-600"
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  )}
                </section>
              </div>

              {/* Appointment summary */}
              <section className="rounded-2xl border border-gray-100 bg-white p-6">
                <h2 className="text-xl font-bold">
                  Appointment summary
                </h2>

                <div className="mt-6 space-y-4">
                  {services.map((service) => (
                    <div
                      key={service.id}
                      className="flex items-center gap-3"
                    >
                      <img
                        src={service.image}
                        alt={service.name}
                        className="h-14 w-14 rounded-lg object-cover"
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
                </div>

                <button
                  onClick={onBrowse}
                  className="mt-5 text-xs font-semibold text-violet-600"
                >
                  Edit selected services
                </button>

                <div className="mt-6 space-y-4 border-t border-gray-100 pt-5 text-sm">
                  <div>
                    <p className="text-gray-400">
                      Professional
                    </p>

                    <p className="mt-1 font-semibold">
                      {professional?.name || "Not selected"}
                    </p>
                  </div>

                  <div>
                    <p className="text-gray-400">
                      Appointment date
                    </p>

                    <p className="mt-1 font-semibold">
                      {date
                        ? formatDate(date)
                        : "Not selected"}
                    </p>
                  </div>

                  <div>
                    <p className="text-gray-400">
                      Time
                    </p>

                    <p className="mt-1 font-semibold">
                      {time || "Not selected"}
                    </p>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-gray-500">
                      Total duration
                    </span>
                    <span>{duration} min</span>
                  </div>

                  <div className="flex justify-between border-t pt-5 text-xl font-bold">
                    <span>Total</span>

                    <span>
                      ₹{total.toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>

                <button
                  disabled={
                    !ready ||
                    !professional ||
                    !date ||
                    !time ||
                    !freeTimes.includes(time)
                  }
                  onClick={confirmAppointment}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 py-4 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {rescheduleId
                    ? "Confirm reschedule"
                    : "Confirm demo appointment"}

                  <ArrowRight size={17} />
                </button>

                <div className="mt-5 flex gap-2 rounded-xl bg-emerald-50 p-4 text-xs leading-relaxed text-emerald-700">
                  <ShieldCheck
                    size={19}
                    className="shrink-0"
                  />

                  This is a simulated appointment.
                  No payment or real booking will occur.
                </div>
              </section>
            </div>
          )}
        </>
      )}

      {/* Cancellation recovery */}
      {recovery && (
        <section className="rounded-3xl bg-gradient-to-br from-violet-100 to-purple-50 p-7">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-violet-700">
            <Sparkles size={19} />
            TRUSTED CARE RECOVERY
          </div>

          <h2 className="mt-4 text-2xl font-bold">
            Your care plan can wait for you.
          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-gray-600">
            Your appointment with {recovery.professional}
            was cancelled. If you still need the
            service, you can explore another date
            or choose an eligible alternative.
            There is no need to rebook immediately.
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            <button
              onClick={() =>
                rescheduleAppointment(recovery)
              }
              className="rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white"
            >
              Explore rescheduling
            </button>

            <button
              onClick={() => {
                setRecovery(null);
                setMessage(
                  "No further action taken. Return whenever you need care."
                );
              }}
              className="rounded-xl bg-white px-5 py-3 text-sm font-semibold"
            >
              I don't need the service now
            </button>
          </div>

          <p className="mt-4 text-xs text-gray-500">
            Rule-based recovery recommendation
          </p>
        </section>
      )}

      {/* Upcoming appointments and history */}
      {view !== "Plan appointment" && (
        <div className="space-y-5">
          {appointments
            .filter((appointment) =>
              view === "My appointments"
                ? appointment.status === "Upcoming"
                : appointment.status !== "Upcoming"
            )
            .map((appointment) => {
              const p = professionals.find(
                (item) =>
                  item.name === appointment.professional
              );

              return (
                <article
                  key={appointment.id}
                  className="rounded-2xl border border-gray-100 bg-white p-6"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-center gap-4">
                      {p && (
                        <img
                          src={p.image}
                          alt={p.name}
                          className="h-20 w-20 rounded-xl object-cover object-top"
                        />
                      )}

                      <div>
                        <p className="text-lg font-bold">
                          {appointment.professional}
                        </p>

                        <p className="mt-2 text-sm text-gray-500">
                          {appointment.services
                            .map((service) => service.name)
                            .join(" + ")}
                        </p>

                        <p className="mt-2 text-xs text-gray-400">
                          Simulated appointment
                        </p>
                      </div>
                    </div>

                    <span
                      className={`rounded-full px-4 py-2 text-xs font-semibold ${
                        appointment.status === "Upcoming"
                          ? "bg-violet-50 text-violet-700"
                          : appointment.status === "Completed"
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-rose-50 text-rose-700"
                      }`}
                    >
                      {appointment.status}
                    </span>
                  </div>

                  <div className="mt-6 grid gap-4 rounded-xl bg-gray-50 p-4 sm:grid-cols-3">
                    <div>
                      <p className="flex items-center gap-2 text-xs text-gray-500">
                        <CalendarDays size={15} />
                        Date
                      </p>

                      <p className="mt-2 text-sm font-semibold">
                        {formatDate(appointment.date)}
                      </p>
                    </div>

                    <div>
                      <p className="flex items-center gap-2 text-xs text-gray-500">
                        <Clock size={15} />
                        Time
                      </p>

                      <p className="mt-2 text-sm font-semibold">
                        {appointment.time}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-gray-500">
                        Demo total
                      </p>

                      <p className="mt-2 font-bold">
                        ₹{appointment.total.toLocaleString("en-IN")}
                      </p>
                    </div>
                  </div>

                  {appointment.status === "Upcoming" && (
                    <div className="mt-6 flex flex-wrap gap-3">
                      <button
                        onClick={() =>
                          rescheduleAppointment(appointment)
                        }
                        className="flex items-center gap-2 rounded-xl border border-gray-200 px-4 py-3 text-sm font-medium"
                      >
                        <CalendarClock size={17} />
                        Reschedule
                      </button>

                      <button
                        onClick={() =>
                          cancelAppointment(appointment)
                        }
                        className="flex items-center gap-2 rounded-xl border border-rose-100 px-4 py-3 text-sm font-medium text-rose-600"
                      >
                        <XCircle size={17} />
                        Cancel
                      </button>

                      <button
                        onClick={() =>
                          completeAppointment(appointment.id)
                        }
                        className="flex items-center gap-2 rounded-xl bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700"
                      >
                        <CheckCircle2 size={17} />
                        Simulate completion
                      </button>
                    </div>
                  )}

                  {appointment.status === "Cancelled" && (
                    <button
                      onClick={() =>
                        rescheduleAppointment(appointment)
                      }
                      className="mt-5 rounded-xl bg-violet-50 px-5 py-3 text-sm font-semibold text-violet-700"
                    >
                      Explore another appointment
                    </button>
                  )}
                </article>
              );
            })}

          {!appointments.some((appointment) =>
            view === "My appointments"
              ? appointment.status === "Upcoming"
              : appointment.status !== "Upcoming"
          ) && (
            <div className="rounded-2xl bg-white p-12 text-center">
              <CalendarDays
                size={42}
                className="mx-auto text-violet-300"
              />

              <h2 className="mt-5 text-lg font-semibold">
                {view === "My appointments"
                  ? "No upcoming appointments"
                  : "No service history yet"}
              </h2>

              <p className="mt-3 text-sm text-gray-500">
                Your simulated appointment activity
                will appear here.
              </p>

              <button
                onClick={onBrowse}
                className="mt-5 rounded-xl bg-black px-5 py-3 text-sm text-white"
              >
                Explore services
              </button>
            </div>
          )}
        </div>
      )}

      <div className="flex items-center justify-center gap-2 text-center text-xs text-gray-400">
        <AlertCircle size={14} />
        Prototype only · All appointments are simulated
      </div>
    </div>
  );
}
