
"use client";

import { useState } from "react";
import {
  Heart,
  Sparkles,
  Star,
  Clock,
  CheckCircle2,
  CalendarDays,
  Search,
  X,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";

import type { CustomerPreferences } from "./Preferences";
import type { Service } from "./Services";

export type Professional = {
  id: number;
  name: string;
  role: string;
  image: string;
  experience: number;
  rating: number;
  completed: number;
  skills: string[];
  serviceIds: number[];
  slots: string[];
  available: boolean;
  description: string;
};

export const professionals: Professional[] = [
  {
    id: 1,
    name: "Priya Sharma",
    role: "Beauty Specialist",
    image: "/professionals/Priya.png",
    experience: 7,
    rating: 4.9,
    completed: 840,
    skills: ["Facial", "Cleanup", "Waxing", "Manicure", "Pedicure"],
    serviceIds: [1, 2, 3, 4, 5, 10, 12, 14],
    slots: ["Weekend mornings", "Weekday mornings"],
    available: true,
    description:
      "Specialises in personalised skincare and beauty routines, with an emphasis on consistent service experiences.",
  },
  {
    id: 2,
    name: "Neha Verma",
    role: "Beauty & Wellness Specialist",
    image: "/professionals/Neha.png",
    experience: 5,
    rating: 4.8,
    completed: 620,
    skills: ["Facial", "Cleanup", "Manicure", "Pedicure", "Massage"],
    serviceIds: [1, 2, 4, 5, 8, 9, 10, 12, 13, 14],
    slots: ["Weekday evenings", "Weekend evenings"],
    available: true,
    description:
      "Combines beauty and relaxation services with a personalised approach to customer comfort.",
  },
  {
    id: 3,
    name: "Rahul Mehta",
    role: "Men's Grooming Specialist",
    image: "/professionals/Rahul.png",
    experience: 6,
    rating: 4.9,
    completed: 950,
    skills: ["Haircut", "Beard styling", "Head massage"],
    serviceIds: [6, 7, 8, 11],
    slots: ["Weekend evenings", "Weekday mornings"],
    available: true,
    description:
      "Experienced in hair styling, beard grooming and maintaining familiar customer grooming preferences.",
  },
  {
    id: 4,
    name: "Anjali Rao",
    role: "Nail & Beauty Specialist",
    image: "/professionals/Anjali.png",
    experience: 4,
    rating: 4.8,
    completed: 480,
    skills: ["Manicure", "Pedicure", "Waxing", "Cleanup"],
    serviceIds: [2, 3, 4, 5, 12],
    slots: ["Weekend mornings", "Weekday evenings"],
    available: true,
    description:
      "Focuses on nail care, hand and foot treatments and everyday beauty services.",
  },
  {
    id: 5,
    name: "Vikram Singh",
    role: "Massage Specialist",
    image: "/professionals/Vikram.png",
    experience: 8,
    rating: 4.9,
    completed: 1100,
    skills: ["Body massage", "Head massage"],
    serviceIds: [8, 9, 13],
    slots: ["Weekend mornings", "Weekend evenings"],
    available: true,
    description:
      "Specialises in relaxation massage experiences adapted to customer pressure and comfort preferences.",
  },
  {
    id: 6,
    name: "Meera Patel",
    role: "Senior Beauty Specialist",
    image: "/professionals/Meera.png",
    experience: 10,
    rating: 4.9,
    completed: 1350,
    skills: ["Facial", "Cleanup", "Waxing", "Manicure", "Pedicure"],
    serviceIds: [1, 2, 3, 4, 5, 10, 12, 14],
    slots: ["Weekday mornings", "Weekday evenings"],
    available: false,
    description:
      "Experienced in comprehensive beauty routines and personalised skincare experiences.",
  },
];

export function matchProfessionals(
  preferences: CustomerPreferences,
  selectedServices: Service[]
) {
  return professionals
    .map((professional) => {
      const eligible = selectedServices.every(
        (service) =>
          professional.serviceIds.includes(service.id)
      );

      const trusted =
        professional.name === preferences.professional;

      const timeMatch =
        preferences.appointmentTime === "Any available time" ||
        professional.slots.includes(
          preferences.appointmentTime
        );

      const routineMatch = professional.skills.some(
        (skill) =>
          skill.toLowerCase().includes(
            preferences.service.toLowerCase()
          )
      );

      const score =
        (trusted ? 50 : 0) +
        (timeMatch ? 25 : 0) +
        (routineMatch ? 15 : 0) +
        (professional.available ? 10 : 0);

      return {
        professional,
        eligible,
        trusted,
        timeMatch,
        routineMatch,
        score,
      };
    })
    .sort(
      (a, b) =>
        Number(b.eligible && b.professional.available) -
          Number(a.eligible && a.professional.available) ||
        b.score - a.score
    );
}

type Props = {
  preferences: CustomerPreferences;
  selectedServices: Service[];
  onSelect: (name: string) => void;
  onContinue: () => void;
};

export default function Professionals({
  preferences,
  selectedServices,
  onSelect,
  onContinue,
}: Props) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All professionals");
  const [profile, setProfile] =
    useState<Professional | null>(null);

  const matches = matchProfessionals(
    preferences,
    selectedServices
  );

  const bestMatch = matches.find(
    (item) =>
      item.eligible && item.professional.available
  );

  const filtered = matches.filter((item) => {
    const p = item.professional;

    const searchMatch = [
      p.name,
      p.role,
      ...p.skills,
    ]
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase());

    const filterMatch =
      filter === "All professionals" ||
      (filter === "Available" && p.available) ||
      (filter === "Trusted" && item.trusted) ||
      (filter === "Service matches" && item.eligible);

    return searchMatch && filterMatch;
  });

  return (
    <div className="space-y-7">
      <div>
        <p className="text-xs font-semibold tracking-[2px] text-violet-600">
          CARE BUILT ON TRUST
        </p>

        <h1 className="mt-2 text-3xl font-bold lg:text-4xl">
          Your trusted professionals
        </h1>

        <p className="mt-3 text-gray-500">
          Familiar faces. Personalised care.
          Consistent experiences.
        </p>
      </div>

      {/* Personalised matching */}
      <section className="rounded-3xl bg-gradient-to-br from-violet-100 to-purple-50 p-7">
        <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-violet-700">
          <Sparkles size={18} />
          PERSONALISED MATCHING
        </div>

        <h2 className="mt-4 text-2xl font-bold">
          {bestMatch
            ? `Meet your match, ${bestMatch.professional.name}.`
            : "Let's find a suitable professional."}
        </h2>

        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-gray-600">
          {bestMatch
            ? "This recommendation considers your selected services, trusted professional preference and preferred appointment time."
            : "No single available professional can currently provide every selected service. Consider adjusting or splitting your care plan."}
        </p>

        {selectedServices.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-2">
            {selectedServices.map((service) => (
              <span
                key={service.id}
                className="rounded-full bg-white px-4 py-2 text-xs font-medium"
              >
                {service.name}
              </span>
            ))}
          </div>
        )}

        {bestMatch && (
          <button
            onClick={() =>
              setProfile(bestMatch.professional)
            }
            className="mt-5 flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white"
          >
            Explore recommended professional
            <ArrowRight size={17} />
          </button>
        )}

        <p className="mt-4 text-xs text-gray-500">
          Rule-based matching · Simulated professional data
        </p>
      </section>

      {/* Search */}
      <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-5 py-4">
        <Search size={20} className="text-gray-400" />

        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search professionals or specialisations..."
          className="w-full bg-transparent text-sm outline-none"
        />
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        {[
          "All professionals",
          "Available",
          "Trusted",
          "Service matches",
        ].map((item) => (
          <button
            key={item}
            onClick={() => setFilter(item)}
            className={`rounded-full px-5 py-3 text-sm font-medium ${
              filter === item
                ? "bg-black text-white"
                : "border border-gray-200 bg-white text-gray-600"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      {/* Professional cards */}
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((item) => {
          const p = item.professional;

          return (
            <article
              key={p.id}
              className="group overflow-hidden rounded-2xl border border-gray-100 bg-white transition-shadow hover:shadow-lg"
            >
              <div className="relative h-64 overflow-hidden bg-violet-50">
                <img
                  src={p.image}
                  alt={`Illustrative portrait of ${p.name}`}
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />

                <button
                  aria-label={`Set ${p.name} as trusted professional`}
                  onClick={() => onSelect(p.name)}
                  className="absolute right-4 top-4 rounded-full bg-white p-3 shadow-sm"
                >
                  <Heart
                    size={20}
                    className={
                      item.trusted
                        ? "fill-rose-500 text-rose-500"
                        : "text-gray-500"
                    }
                  />
                </button>

                {item.trusted && (
                  <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-2 text-xs font-semibold text-violet-700">
                    Your trusted professional
                  </span>
                )}
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="text-xl font-bold">
                    {p.name}
                  </h2>

                  <span className="flex items-center gap-1 text-sm font-semibold">
                    <Star
                      size={16}
                      className="fill-amber-400 text-amber-400"
                    />
                    {p.rating}
                  </span>
                </div>

                <p className="mt-1 text-sm text-gray-500">
                  {p.role}
                </p>

                <p className="mt-2 text-xs text-gray-400">
                  Fictional profile · Demo rating
                </p>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-gray-50 p-3">
                    <p className="text-lg font-bold">
                      {p.experience} years
                    </p>
                    <p className="text-xs text-gray-500">
                      Demo experience
                    </p>
                  </div>

                  <div className="rounded-xl bg-gray-50 p-3">
                    <p className="text-lg font-bold">
                      {p.completed}+
                    </p>
                    <p className="text-xs text-gray-500">
                      Demo services
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {p.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full bg-violet-50 px-3 py-1.5 text-xs text-violet-700"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="mt-5 space-y-3 border-t border-gray-100 pt-5">
                  <div className="flex items-center gap-2 text-sm">
                    <span
                      className={`h-2 w-2 rounded-full ${
                        p.available
                          ? "bg-emerald-500"
                          : "bg-gray-400"
                      }`}
                    />

                    <span
                      className={
                        p.available
                          ? "text-emerald-600"
                          : "text-gray-500"
                      }
                    >
                      {p.available
                        ? "Available in simulation"
                        : "Currently unavailable in simulation"}
                    </span>
                  </div>

                  {selectedServices.length > 0 && (
                    <div className="flex items-center gap-2 text-xs">
                      <ShieldCheck
                        size={16}
                        className={
                          item.eligible
                            ? "text-emerald-600"
                            : "text-gray-400"
                        }
                      />

                      {item.eligible
                        ? "Matches all selected services"
                        : "Does not cover all selected services"}
                    </div>
                  )}

                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <Clock size={16} />
                    {p.slots.join(" · ")}
                  </div>
                </div>

                <button
                  onClick={() => setProfile(p)}
                  className="mt-6 w-full rounded-xl bg-black py-3 text-sm font-semibold text-white"
                >
                  View profile
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="rounded-2xl bg-white p-10 text-center text-gray-500">
          No matching professionals found.
        </div>
      )}

      {/* Profile modal */}
      {profile && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm">
          <div
            role="dialog"
            aria-modal="true"
            aria-label={profile.name}
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white"
          >
            <div className="relative h-64">
              <img
                src={profile.image}
                alt={profile.name}
                className="h-full w-full object-cover object-top"
              />

              <button
                aria-label="Close profile"
                onClick={() => setProfile(null)}
                className="absolute right-4 top-4 rounded-full bg-white p-3"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-7">
              <h2 className="text-2xl font-bold">
                {profile.name}
              </h2>

              <p className="mt-2 text-violet-600">
                {profile.role}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-gray-600">
                {profile.description}
              </p>

              <h3 className="mt-6 font-semibold">
                Specialisations
              </h3>

              <div className="mt-3 space-y-3">
                {profile.skills.map((skill) => (
                  <div
                    key={skill}
                    className="flex items-center gap-2 text-sm text-gray-600"
                  >
                    <CheckCircle2
                      size={17}
                      className="text-emerald-600"
                    />
                    {skill}
                  </div>
                ))}
              </div>

              <h3 className="mt-6 flex items-center gap-2 font-semibold">
                <CalendarDays size={19} />
                Simulated availability
              </h3>

              <div className="mt-3 flex flex-wrap gap-2">
                {profile.available ? (
                  profile.slots.map((slot) => (
                    <span
                      key={slot}
                      className="rounded-lg border border-gray-200 px-3 py-2 text-xs"
                    >
                      {slot}
                    </span>
                  ))
                ) : (
                  <p className="text-sm text-gray-500">
                    No simulated slots currently available.
                  </p>
                )}
              </div>

              <button
                onClick={() => onSelect(profile.name)}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-violet-200 bg-violet-50 py-3 text-sm font-semibold text-violet-700"
              >
                <Heart size={18} />
                {preferences.professional === profile.name
                  ? "Saved as trusted professional"
                  : "Set as trusted professional"}
              </button>

              <button
                disabled={
                  !profile.available ||
                  selectedServices.length === 0 ||
                  !selectedServices.every((service) =>
                    profile.serviceIds.includes(service.id)
                  )
                }
                onClick={() => {
                  onSelect(profile.name);
                  setProfile(null);
                  onContinue();
                }}
                className="mt-3 w-full rounded-xl bg-black py-4 text-sm font-semibold text-white"
              >
                Continue to appointment
              </button>

              <p className="mt-4 text-center text-xs leading-relaxed text-gray-400">
                Fictional professional. All experience,
                ratings and availability are simulated.
                No real professional will be contacted.
              </p>
            </div>
          </div>
        </div>
      )}

      <p className="text-center text-xs text-gray-400">
        All professional profiles and statistics are
        illustrative prototype data.
      </p>
    </div>
  );
}
