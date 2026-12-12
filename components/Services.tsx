
"use client";

import { useState } from "react";
import {
  Search,
  Sparkles,
  Clock,
  ArrowRight,
  ShoppingBag,
  X,
  Check,
  ImageIcon,
  Plus,
  Minus,
} from "lucide-react";

import type {
  CustomerPreferences,
} from "./Preferences";

export type Service = {
  id: number;
  name: string;
  category: string;
  description: string;
  includes: string[];
  price: number;
  duration: number;
  image: string;
};

export const services: Service[] = [
  {
    id: 1,
    name: "Classic Facial",
    category: "Beauty",
    description:
      "A refreshing facial experience with cleansing, exfoliation and gentle facial massage.",
    includes: [
      "Deep cleansing",
      "Exfoliation",
      "Facial massage",
      "Face mask",
    ],
    price: 799,
    duration: 60,
    image: "/services/facial.png",
  },
  {
    id: 2,
    name: "Skin Cleanup",
    category: "Beauty",
    description:
      "A simple skincare session for cleansing and refreshing your skin.",
    includes: [
      "Cleansing",
      "Gentle exfoliation",
      "Moisturising",
    ],
    price: 399,
    duration: 30,
    image: "/services/cleanup.png",
  },
  {
    id: 3,
    name: "Full Arms Waxing",
    category: "Beauty",
    description:
      "Convenient at-home hair removal with post-wax care.",
    includes: [
      "Full arms waxing",
      "Post-wax care",
    ],
    price: 349,
    duration: 30,
    image: "/services/waxing.png",
  },
  {
    id: 4,
    name: "Classic Manicure",
    category: "Beauty",
    description:
      "Give your hands and nails a refreshing care session.",
    includes: [
      "Nail shaping",
      "Hand massage",
      "Nail polish",
    ],
    price: 499,
    duration: 40,
    image: "/services/manicure.png",
  },
  {
    id: 5,
    name: "Classic Pedicure",
    category: "Beauty",
    description:
      "A relaxing foot care experience with nail grooming and massage.",
    includes: [
      "Foot soak",
      "Nail shaping",
      "Foot massage",
    ],
    price: 699,
    duration: 50,
    image: "/services/pedicure.png",
  },
  {
    id: 6,
    name: "Classic Haircut",
    category: "Grooming",
    description:
      "A personalised haircut based on your preferred style.",
    includes: [
      "Style consultation",
      "Haircut",
      "Basic styling",
    ],
    price: 399,
    duration: 40,
    image: "/services/haircut.png",
  },
  {
    id: 7,
    name: "Beard Styling",
    category: "Grooming",
    description:
      "Precision beard trimming and shaping for a well-groomed look.",
    includes: [
      "Beard trimming",
      "Shaping",
      "Finishing",
    ],
    price: 249,
    duration: 20,
    image: "/services/beard.png",
  },
  {
    id: 8,
    name: "Relaxing Head Massage",
    category: "Massage",
    description:
      "A calming head massage designed for everyday relaxation.",
    includes: [
      "Scalp massage",
      "Neck massage",
    ],
    price: 499,
    duration: 30,
    image: "/services/head-massage.png",
  },
  {
    id: 9,
    name: "Full Body Massage",
    category: "Massage",
    description:
      "A full-body relaxation session with your preferred pressure.",
    includes: [
      "Body massage",
      "Pressure consultation",
    ],
    price: 999,
    duration: 60,
    image: "/services/massage.png",
  },
  {
    id: 10,
    name: "Glow Essentials",
    category: "Packages",
    description:
      "Combine a facial and skin cleanup in one convenient care session.",
    includes: [
      "Facial",
      "Skin cleanup",
      "Face mask",
    ],
    price: 999,
    duration: 75,
    image: "/services/facial.png",
  },
  {
    id: 11,
    name: "Complete Grooming",
    category: "Packages",
    description:
      "A complete grooming session for your hair and beard.",
    includes: [
      "Haircut",
      "Beard styling",
    ],
    price: 599,
    duration: 60,
    image: "/services/haircut.png",
  },
  {
    id: 12,
    name: "Hand & Foot Ritual",
    category: "Packages",
    description:
      "A combined manicure and pedicure experience.",
    includes: [
      "Manicure",
      "Pedicure",
      "Hand and foot massage",
    ],
    price: 1199,
    duration: 90,
    image: "/services/pedicure.png",
  },
  {
    id: 13,
    name: "Deep Relaxation",
    category: "Packages",
    description:
      "Unwind with a combined body and head massage.",
    includes: [
      "Full body massage",
      "Head massage",
    ],
    price: 1499,
    duration: 90,
    image: "/services/massage.png",
  },
  {
    id: 14,
    name: "Complete Beauty Ritual",
    category: "Packages",
    description:
      "A complete personal care session combining skin, hand and foot care.",
    includes: [
      "Facial",
      "Manicure",
      "Pedicure",
    ],
    price: 2299,
    duration: 150,
    image: "/services/beauty-package.png",
  },
];

const categories = [
  "All Services",
  "Beauty",
  "Grooming",
  "Massage",
  "Packages",
];

function ServiceImage({
  service,
}: {
  service: Service;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative h-52 overflow-hidden bg-gradient-to-br from-violet-100 to-orange-50">
      {!failed ? (
        <img
          src={service.image}
          alt={service.name}
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <div className="flex h-full flex-col items-center justify-center gap-3 text-violet-400">
          <ImageIcon size={38} strokeWidth={1.2} />
          <span className="text-xs">
            {service.name}
          </span>
        </div>
      )}

      {service.category === "Packages" && (
        <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-violet-700">
          Service combination
        </span>
      )}
    </div>
  );
}

type Props = {
  preferences: CustomerPreferences;
  onBook: (selected: Service[]) => void;
};

export default function Services({
  preferences,
  onBook,
}: Props) {
  const [category, setCategory] =
    useState("All Services");

  const [search, setSearch] = useState("");
  const [selected, setSelected] =
    useState<Service[]>([]);

  const [details, setDetails] =
    useState<Service | null>(null);

  const [cartOpen, setCartOpen] =
    useState(false);

  const filtered = services.filter((service) => {
    const categoryMatch =
      category === "All Services" ||
      service.category === category;

    const query = search.toLowerCase().trim();

    const searchMatch = [
      service.name,
      service.category,
      service.description,
      ...service.includes,
    ]
      .join(" ")
      .toLowerCase()
      .includes(query);

    return categoryMatch && searchMatch;
  });

  const recommended = services.filter((service) =>
    [service.name, ...service.includes]
      .join(" ")
      .toLowerCase()
      .includes(preferences.service.toLowerCase())
  );

  const total = selected.reduce(
    (sum, service) => sum + service.price,
    0
  );

  const duration = selected.reduce(
    (sum, service) => sum + service.duration,
    0
  );

  function toggleService(service: Service) {
    setSelected((previous) =>
      previous.some((item) => item.id === service.id)
        ? previous.filter(
            (item) => item.id !== service.id
          )
        : [...previous, service]
    );
  }

  return (
    <div className="space-y-8 pb-24">
      {/* Heading */}
      <div className="flex flex-wrap items-center justify-between gap-5">
        <div>
          <p className="text-xs font-semibold tracking-[2px] text-violet-600">
            CARE, CURATED FOR YOU
          </p>

          <h1 className="mt-2 text-3xl font-bold tracking-tight lg:text-4xl">
            What care do you need today?
          </h1>

          <p className="mt-3 text-gray-500">
            Explore individual services or create your
            own personalised care experience.
          </p>
        </div>

        <button
          onClick={() => setCartOpen(true)}
          className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-semibold"
        >
          <ShoppingBag size={20} />
          Your selection
          <span className="rounded-full bg-violet-100 px-2 py-1 text-xs text-violet-700">
            {selected.length}
          </span>
        </button>
      </div>

      {/* Search */}
      <div className="flex items-center gap-3 rounded-2xl border border-gray-200 bg-white px-5 py-4">
        <Search size={21} className="text-gray-400" />

        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search facials, grooming, massage, packages..."
          className="w-full bg-transparent text-sm outline-none"
        />

        {search && (
          <button
            aria-label="Clear search"
            onClick={() => setSearch("")}
          >
            <X size={18} />
          </button>
        )}
      </div>

      {/* Personalised section */}
      {recommended.length > 0 && (
        <section className="rounded-3xl bg-gradient-to-br from-violet-100 to-purple-50 p-7">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-violet-700">
            <Sparkles size={18} />
            BASED ON YOUR PREFERENCES
          </div>

          <h2 className="mt-4 text-2xl font-bold">
            Your familiar care routine
          </h2>

          <p className="mt-2 text-sm text-gray-600">
            You saved {preferences.service.toLowerCase()} as
            your preferred service. Explore related
            options whenever you need them.
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            {recommended.map((service) => (
              <button
                key={service.id}
                onClick={() => setDetails(service)}
                className="flex items-center gap-3 rounded-xl bg-white px-4 py-3 text-sm font-medium shadow-sm"
              >
                {service.name}
                <ArrowRight
                  size={16}
                  className="text-violet-600"
                />
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Categories */}
      <div className="flex flex-wrap gap-3">
        {categories.map((item) => (
          <button
            key={item}
            onClick={() => setCategory(item)}
            className={`rounded-full px-5 py-3 text-sm font-medium ${
              category === item
                ? "bg-black text-white"
                : "border border-gray-200 bg-white text-gray-600 hover:bg-gray-100"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      {/* Service cards */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">
          {category}
        </h2>
        <span className="text-sm text-gray-400">
          {filtered.length} services
        </span>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((service) => {
          const added = selected.some(
            (item) => item.id === service.id
          );

          return (
            <article
              key={service.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white transition-shadow hover:shadow-lg"
            >
              <ServiceImage service={service} />

              <div className="flex flex-1 flex-col p-5">
                <p className="text-xs font-medium uppercase tracking-wider text-violet-600">
                  {service.category}
                </p>

                <h3 className="mt-2 text-xl font-semibold">
                  {service.name}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-gray-500">
                  {service.description}
                </p>

                <div className="my-4 space-y-2">
                  {service.includes.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2 text-xs text-gray-600"
                    >
                      <Check
                        size={14}
                        className="text-emerald-600"
                      />
                      {item}
                    </div>
                  ))}
                </div>

                <div className="mt-auto border-t border-gray-100 pt-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-2xl font-bold">
                        ₹{service.price.toLocaleString("en-IN")}
                      </p>
                      <p className="mt-1 text-xs text-gray-400">
                        Demo price
                      </p>
                    </div>

                    <span className="flex items-center gap-2 text-sm text-gray-500">
                      <Clock size={16} />
                      {service.duration} min
                    </span>
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-3">
                    <button
                      onClick={() => setDetails(service)}
                      className="rounded-xl border border-gray-200 py-3 text-sm font-medium hover:bg-gray-50"
                    >
                      View details
                    </button>

                    <button
                      onClick={() => toggleService(service)}
                      className={`flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold ${
                        added
                          ? "bg-violet-100 text-violet-700"
                          : "bg-black text-white hover:bg-gray-800"
                      }`}
                    >
                      {added ? (
                        <>
                          <Check size={16} />
                          Added
                        </>
                      ) : (
                        <>
                          <Plus size={16} />
                          Add
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="rounded-2xl bg-white p-12 text-center">
          <Search
            size={35}
            className="mx-auto text-gray-300"
          />
          <h3 className="mt-4 font-semibold">
            No services found
          </h3>
          <p className="mt-2 text-sm text-gray-500">
            Try another search or category.
          </p>
        </div>
      )}

      {/* Floating selection bar */}
      {selected.length > 0 && (
        <div className="fixed bottom-5 left-4 right-4 z-30 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-black p-5 text-white shadow-xl lg:left-auto lg:right-10 lg:w-[480px]">
          <div>
            <p className="text-xs text-gray-300">
              {selected.length} selected · {duration} min
            </p>

            <p className="mt-1 text-xl font-bold">
              ₹{total.toLocaleString("en-IN")}
            </p>
          </div>

          <button
            onClick={() => setCartOpen(true)}
            className="flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold"
          >
            Review selection
            <ArrowRight size={17} />
          </button>
        </div>
      )}

      {/* Service details modal */}
      {details && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm">
          <div
            role="dialog"
            aria-modal="true"
            aria-label={details.name}
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white"
          >
            <ServiceImage
              key={details.id}
              service={details}
            />

            <div className="p-7">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-violet-600">
                  {details.category}
                </span>

                <button
                  aria-label="Close details"
                  onClick={() => setDetails(null)}
                  className="rounded-full bg-gray-100 p-2"
                >
                  <X size={18} />
                </button>
              </div>

              <h2 className="mt-3 text-2xl font-bold">
                {details.name}
              </h2>

              <p className="mt-3 leading-relaxed text-gray-500">
                {details.description}
              </p>

              <h3 className="mt-6 font-semibold">
                What's included
              </h3>

              <div className="mt-3 space-y-3">
                {details.includes.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 text-sm text-gray-600"
                  >
                    <Check
                      size={17}
                      className="text-emerald-600"
                    />
                    {item}
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-xl bg-gray-50 p-4">
                <p className="font-semibold">
                  ₹{details.price.toLocaleString("en-IN")}
                </p>
                <p className="mt-1 text-sm text-gray-500">
                  {details.duration} minutes · Demo price
                </p>
              </div>

              <button
                onClick={() => {
                  toggleService(details);
                  setDetails(null);
                }}
                className="mt-5 w-full rounded-xl bg-black py-4 font-semibold text-white"
              >
                {selected.some(
                  (item) => item.id === details.id
                )
                  ? "Remove from selection"
                  : "Add to my care plan"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Custom service combination */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-sm">
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Your care plan"
            className="flex h-full w-full max-w-md flex-col bg-white p-6 shadow-xl"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">
                Your care plan
              </h2>

              <button
                aria-label="Close selection"
                onClick={() => setCartOpen(false)}
                className="rounded-full bg-gray-100 p-2"
              >
                <X size={20} />
              </button>
            </div>

            <p className="mt-3 text-sm text-gray-500">
              Combine the services you genuinely need
              into a personalised appointment plan.
            </p>

            <div className="mt-6 flex-1 space-y-4 overflow-y-auto">
              {selected.length === 0 && (
                <div className="py-10 text-center text-gray-400">
                  <ShoppingBag
                    size={35}
                    className="mx-auto mb-3"
                  />
                  No services selected yet.
                </div>
              )}

              {selected.map((service) => (
                <div
                  key={service.id}
                  className="flex items-center justify-between gap-4 rounded-xl border border-gray-100 p-4"
                >
                  <div>
                    <p className="font-semibold">
                      {service.name}
                    </p>

                    <p className="mt-1 text-xs text-gray-500">
                      {service.duration} min
                    </p>

                    <p className="mt-2 text-sm font-medium">
                      ₹{service.price.toLocaleString("en-IN")}
                    </p>
                  </div>

                  <button
                    aria-label={`Remove ${service.name}`}
                    onClick={() => toggleService(service)}
                    className="rounded-lg bg-gray-100 p-2"
                  >
                    <Minus size={16} />
                  </button>
                </div>
              ))}
            </div>

            <div className="mt-5 border-t pt-5">
              <div className="flex justify-between text-sm text-gray-500">
                <span>Estimated duration</span>
                <span>{duration} min</span>
              </div>

              <div className="mt-4 flex justify-between text-xl font-bold">
                <span>Total</span>
                <span>
                  ₹{total.toLocaleString("en-IN")}
                </span>
              </div>

              <button
                disabled={selected.length === 0}
                onClick={() => {
                  onBook(selected);
                  setCartOpen(false);
                }}
                className="mt-5 flex w-full items-center justify-center gap-3 rounded-xl bg-violet-600 py-4 font-semibold text-white"
              >
                Continue to appointment
                <ArrowRight size={18} />
              </button>

              <p className="mt-4 text-center text-xs leading-relaxed text-gray-400">
                Prototype only. No payment, real booking
                or professional contact will occur.
              </p>
            </div>
          </div>
        </div>
      )}

      <p className="text-center text-xs text-gray-400">
        All services, combinations, durations and prices
        are illustrative prototype data.
      </p>
    </div>
  );
}
