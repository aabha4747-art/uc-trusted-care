
"use client";

import { useState, useRef, useEffect } from "react";
import {
  Sparkles,
  Send,
  Bot,
  UserRound,
  Repeat,
  Users,
  CalendarClock,
  Heart,
  Loader2,
  Trash2,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";

import type { CustomerPreferences } from "./Preferences";
import type { Service } from "./Services";
import { professionals } from "./Professionals";
import { trackEvent } from "./aiAnalytics";

import AIActionCard, {
  type RecoveryAppointment,
  type RecoveryRequest,
} from "./AIActionCard";

type Message = {
  role: "user" | "assistant";
  content: string;
  recovery?: RecoveryAppointment;
};

type Props = {
  preferences: CustomerPreferences;
  selectedServices: Service[];
  onNavigate: (page: string) => void;
  onRecover: (request: RecoveryRequest) => void;
  onDecline: () => void;
};

const suggestions = [
  {
    title: "Repeat my last service",
    description: "Continue a familiar care routine",
    icon: Repeat,
    prompt: "Help me repeat my last completed service.",
  },
  {
    title: "Find my trusted professional",
    description: "Care with familiar faces",
    icon: Users,
    prompt: "Find my trusted professional and check suitability for my selected services.",
  },
  {
    title: "Recover an appointment",
    description: "Explore suitable alternatives",
    icon: CalendarClock,
    prompt: "Help me recover my cancelled appointment.",
  },
  {
    title: "Do I need another service?",
    description: "Care without unnecessary bookings",
    icon: Heart,
    prompt: "Help me decide whether I genuinely need another service right now.",
  },
];

const initialMessage: Message = {
  role: "assistant",
  content:
    "Hi! I'm your Trusted Care assistant. I can help you explore your care preferences, reconnect with familiar professionals and plan your next appointment when you genuinely need one. How can I help today?",
};

export default function AIAssistant({
  preferences,
  selectedServices,
  onNavigate,
  onRecover,
  onDecline,
}: Props) {
  const [messages, setMessages] =
    useState<Message[]>([initialMessage]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
    });
  }, [messages, loading]);

  async function sendMessage(text: string) {
    if (!text.trim() || loading) return;

    const message = text.trim();

    const updatedMessages: Message[] = [
      ...messages,
      {
        role: "user",
        content: message,
      },
    ];

    setMessages(updatedMessages);
    setInput("");
    setLoading(true);
    setError("");

    const requestId = crypto.randomUUID();
const requestStartedAt = Date.now();

trackEvent("ai_request", {
  requestId,
});

    try {
      let appointments: RecoveryAppointment[] = [];

      try {
        appointments = JSON.parse(
          localStorage.getItem(
            "trusted-care-appointments"
          ) || "[]"
        );
      } catch {
        appointments = [];
      }

      const startTime = Date.now();

      const response = await fetch("/api/chat", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          message,
          history: updatedMessages.slice(0, -1).slice(-10),
          context: {
            preferences,
            selectedServices,
            professionals,
            appointments,
          },
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Unable to connect to AI."
        );
      }

      const recovery =
  data.action?.type === "appointment_recovery"
    ? appointments.find(
        (appointment) =>
          appointment.id ===
            data.action.appointmentId &&
          appointment.status === "Cancelled"
      )
    : undefined;

    trackEvent("ai_success", {
  requestId,
  latency: Date.now() - requestStartedAt,
  tools: Array.isArray(data.tools)
    ? data.tools
    : [],
});

if (recovery) {
  trackEvent("recovery_offered", {
    requestId,
    appointmentId: recovery.id,
  });
}

setMessages((previous) => [
  ...previous,
  {
    role: "assistant",
    content: data.reply,
    recovery,
  },
]);

      try {
        const activity = JSON.parse(
          localStorage.getItem(
            "trusted-care-ai-activity"
          ) || "[]"
        );

        activity.unshift({
          id: crypto.randomUUID(),
          timestamp: new Date().toISOString(),
          latency: Date.now() - startTime,
          status: "Success",
          tools: data.tools || [],
        });

        localStorage.setItem(
          "trusted-care-ai-activity",
          JSON.stringify(activity.slice(0, 100))
        );
      } catch {
        // Activity logging must not interrupt the chat.
      }
    } catch (err) {
  trackEvent("ai_error", {
    requestId,
    latency: Date.now() - requestStartedAt,
  });

  setError(
        err instanceof Error
          ? err.message
          : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6 pb-10">

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-[2px] text-violet-600">
            INTELLIGENT PERSONAL CARE
          </p>

          <h1 className="mt-2 text-3xl font-bold lg:text-4xl">
            Trusted Care AI
          </h1>

          <p className="mt-3 text-gray-500">
            Your intelligent personal care companion.
          </p>
        </div>

        <span className="rounded-full bg-violet-50 px-4 py-2 text-xs font-medium text-violet-700">
          Powered by Gemini
        </span>
      </div>

      {/* Hero section */}
      <section className="rounded-3xl bg-gradient-to-br from-violet-100 to-purple-50 p-8">
        <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-violet-700">
          <Sparkles size={20} />
          PERSONALISED INTELLIGENCE
        </div>

        <h2 className="mt-4 text-3xl font-bold">
          Care that understands you.
        </h2>

        <p className="mt-3 max-w-xl text-sm leading-relaxed text-gray-600">
          Make informed care decisions using your
          saved preferences, trusted professionals
          and simulated service history.
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {[
            "Preference memory",
            "Professional matching",
            "Appointment recovery",
            "Need-based recommendations",
          ].map((item) => (
            <span
              key={item}
              className="rounded-full bg-white px-4 py-2 text-xs text-violet-700"
            >
              {item}
            </span>
          ))}
        </div>
      </section>

      {/* Suggested prompts */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {suggestions.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.title}
              disabled={loading}
              onClick={() => sendMessage(item.prompt)}
              className="rounded-2xl border border-gray-100 bg-white p-5 text-left transition hover:border-violet-300 hover:shadow-md disabled:opacity-50"
            >
              <div className="inline-flex rounded-xl bg-violet-50 p-3 text-violet-600">
                <Icon size={22} />
              </div>

              <h3 className="mt-4 text-sm font-semibold">
                {item.title}
              </h3>

              <p className="mt-2 text-xs leading-relaxed text-gray-500">
                {item.description}
              </p>
            </button>
          );
        })}
      </div>

      {/* Chat interface */}
      <section className="overflow-hidden rounded-3xl border border-gray-100 bg-white">

        <div className="flex items-center justify-between border-b border-gray-100 p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-violet-100 p-3 text-violet-600">
              <Bot size={24} />
            </div>

            <div>
              <h2 className="font-semibold">
                Trusted Care Assistant
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                AI-powered personal care guidance
              </p>
            </div>
          </div>

          <button
            aria-label="Clear conversation"
            disabled={loading}
            onClick={() => {
              setMessages([initialMessage]);
              setError("");
            }}
            className="rounded-xl border border-gray-100 p-3 text-gray-400 hover:text-rose-500"
          >
            <Trash2 size={18} />
          </button>
        </div>

        <div className="h-[440px] space-y-6 overflow-y-auto bg-gray-50/50 p-6">

          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex items-start gap-3 ${
                message.role === "user"
                  ? "flex-row-reverse"
                  : ""
              }`}
            >
              <div
                className={`shrink-0 rounded-xl p-3 ${
                  message.role === "user"
                    ? "bg-black text-white"
                    : "bg-violet-100 text-violet-600"
                }`}
              >
                {message.role === "user" ? (
                  <UserRound size={18} />
                ) : (
                  <Sparkles size={18} />
                )}
              </div>

              <div
                className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-5 py-4 text-sm leading-relaxed ${
                  message.role === "user"
                    ? "bg-violet-600 text-white"
                    : "border border-gray-100 bg-white text-gray-700"
                }`}
              >
                {message.content}
                {message.role === "assistant" &&
  message.recovery &&
  index === messages.length - 1 && (
    <AIActionCard
      appointment={message.recovery}
      preferences={preferences}
      disabled={loading}
      onRecover={(request) => {
  trackEvent(
    request.professional ===
      message.recovery?.professional
      ? "recovery_original_selected"
      : "recovery_alternative_selected",
    {
      appointmentId: request.appointmentId,
    }
  );

  onRecover(request);
}}
      onDecline={() => {
  trackEvent("recovery_declined", {
    appointmentId: message.recovery?.id,
  });

  onDecline();

        setMessages((previous) => [
          ...previous,
          {
            role: "user",
            content:
              "I don't need this service anymore.",
          },
          {
            role: "assistant",
            content:
              "Understood. No further appointment action has been taken. Your care routine can continue whenever you genuinely need it.",
          },
        ]);
      }}
    />
  )}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-3 text-sm text-violet-600">
              <Loader2
                size={20}
                className="animate-spin"
              />
              Preparing your personalised response...
            </div>
          )}

          {error && (
            <div className="rounded-xl bg-rose-50 p-4 text-sm text-rose-700">
              {error}
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <form
          onSubmit={(event) => {
            event.preventDefault();
            sendMessage(input);
          }}
          className="flex items-center gap-3 border-t border-gray-100 p-5"
        >
          <input
            value={input}
            maxLength={4000}
            onChange={(event) =>
              setInput(event.target.value)
            }
            placeholder="Ask about your personal care..."
            className="min-w-0 flex-1 rounded-xl border border-gray-200 bg-gray-50 px-4 py-4 text-sm outline-none focus:border-violet-400"
          />

          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="rounded-xl bg-violet-600 p-4 text-white disabled:opacity-40"
          >
            {loading ? (
              <Loader2
                size={20}
                className="animate-spin"
              />
            ) : (
              <Send size={20} />
            )}
          </button>
        </form>
      </section>

      {/* Navigation shortcuts */}
      <div className="grid gap-4 md:grid-cols-3">
        {[
          "Book Services",
          "Professionals",
          "Appointments",
        ].map((page) => (
          <button
            key={page}
            onClick={() => onNavigate(page)}
            className="flex items-center justify-between rounded-2xl border border-gray-100 bg-white p-5 text-sm font-medium"
          >
            Explore {page}
            <ArrowRight
              size={18}
              className="text-violet-600"
            />
          </button>
        ))}
      </div>

      <div className="flex items-start gap-3 rounded-2xl bg-emerald-50 p-5 text-xs leading-relaxed text-emerald-800">
        <ShieldCheck
          size={22}
          className="shrink-0"
        />

        <p>
          This AI assistant uses simulated professional
          and appointment data. Your care preferences
          and demo history are sent to the AI provider
          to personalise responses. Do not enter
          addresses, phone numbers or sensitive
          personal information. No real booking,
          payment or professional contact will occur.
        </p>
      </div>
    </div>
  );
}
