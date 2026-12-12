
"use client";

import { useState, useEffect } from "react";

import {
  Activity,
  Sparkles,
  MessageSquare,
  Clock,
  Wrench,
  ShieldCheck,
  CalendarClock,
  CheckCircle2,
  XCircle,
  Download,
  RefreshCw,
  Trash2,
  Users,
  Heart,
  ArrowRight,
  ClipboardCheck,
  Info,
  Workflow,
} from "lucide-react";

import {
  getAnalytics,
  getAnalyticsSummary,
  getEvaluations,
  saveEvaluations,
  exportAnalytics,
  clearAnalytics,
  ANALYTICS_UPDATED,
  defaultEvaluations,
  type AnalyticsEvent,
  type EvaluationResult,
} from "./aiAnalytics";

const toolLabels: Record<string, string> = {
  get_customer_preferences: "Customer preferences",
  get_service_selection: "Service selection",
  get_professionals: "Professional retrieval",
  get_appointment_history: "Appointment history",
  offer_appointment_recovery: "Appointment recovery",
};

const eventLabels: Record<string, string> = {
  ai_request: "AI request initiated",
  ai_success: "AI response completed",
  ai_error: "AI request failed",
  recovery_offered: "Recovery options offered",
  recovery_original_selected: "Original professional selected",
  recovery_alternative_selected: "Alternative professional selected",
  recovery_declined: "Recovery declined",
  recovery_confirmed: "Cancellation recovered",
  appointment_confirmed: "Demo appointment confirmed",
  service_completed: "Simulated service completed",
};

export default function AIActivity() {
  const [events, setEvents] =
    useState<AnalyticsEvent[]>([]);

  const [evaluations, setEvaluations] =
    useState<EvaluationResult[]>(defaultEvaluations);

  const [filter, setFilter] = useState("All activity");

  const [limit, setLimit] = useState(10);

  function refresh() {
    setEvents(getAnalytics());
    setEvaluations(getEvaluations());
  }

  useEffect(() => {
    refresh();

    window.addEventListener(
      ANALYTICS_UPDATED,
      refresh
    );

    window.addEventListener("storage", refresh);

    return () => {
      window.removeEventListener(
        ANALYTICS_UPDATED,
        refresh
      );

      window.removeEventListener("storage", refresh);
    };
  }, []);

  const summary = getAnalyticsSummary(events);

  const passed = evaluations.filter(
    (item) => item.status === "Passed"
  ).length;

  const failed = evaluations.filter(
    (item) => item.status === "Failed"
  ).length;

  const tested = passed + failed;

  const toolEntries = Object.entries(
    summary.toolCounts
  ).sort((a, b) => b[1] - a[1]);

  const maxToolCount = Math.max(
    1,
    ...toolEntries.map((item) => item[1])
  );

  const filteredEvents = events.filter((event) => {
    if (filter === "AI requests") {
      return event.type.startsWith("ai_");
    }

    if (filter === "Recovery") {
      return event.type.startsWith("recovery_");
    }

    if (filter === "Appointments") {
      return [
        "appointment_confirmed",
        "service_completed",
        "recovery_confirmed",
      ].includes(event.type);
    }

    return true;
  });

  function updateEvaluation(
    id: string,
    changes: Partial<EvaluationResult>
  ) {
    const updated = evaluations.map((item) =>
      item.id === id
        ? { ...item, ...changes }
        : item
    );

    setEvaluations(updated);
    saveEvaluations(updated);
  }

  const kpis = [
    {
      label: "AI requests",
      value: summary.requests.toString(),
      description: "Recorded request attempts",
      icon: MessageSquare,
      color: "bg-violet-50 text-violet-600",
    },
    {
      label: "Tool executions",
      value: summary.totalTools.toString(),
      description: "Reported AI function calls",
      icon: Wrench,
      color: "bg-blue-50 text-blue-600",
    },
    {
      label: "Response success rate",
      value:
        summary.successRate === null
          ? "—"
          : `${summary.successRate.toFixed(1)}%`,
      description:
        `${summary.successful} successful · ${summary.failed} failed`,
      icon: ShieldCheck,
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      label: "Average latency",
      value:
        summary.successful + summary.failed > 0
          ? `${(summary.averageLatency / 1000).toFixed(2)}s`
          : "—",
      description: "Recorded response duration",
      icon: Clock,
      color: "bg-amber-50 text-amber-600",
    },
  ];

  const recoveryMetrics = [
    {
      label: "Recovery offers",
      value: summary.recoveryOffered,
      icon: Sparkles,
      color: "bg-violet-50 text-violet-600",
    },
    {
      label: "Original professional",
      value: summary.originalSelected,
      icon: Heart,
      color: "bg-rose-50 text-rose-600",
    },
    {
      label: "Alternative selected",
      value: summary.alternativeSelected,
      icon: Users,
      color: "bg-blue-50 text-blue-600",
    },
    {
      label: "Recovery declined",
      value: summary.recoveryDeclined,
      icon: ShieldCheck,
      color: "bg-gray-100 text-gray-600",
    },
    {
      label: "Cancellation recovered",
      value: summary.recoveryConfirmed,
      icon: CalendarClock,
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      label: "Services completed",
      value: summary.servicesCompleted,
      icon: CheckCircle2,
      color: "bg-teal-50 text-teal-600",
    },
  ];

  return (
    <div className="space-y-7 pb-12">

      {/* Page heading */}
      <div className="flex flex-wrap items-center justify-between gap-5">
        <div>
          <p className="text-xs font-semibold tracking-[2px] text-violet-600">
            RESPONSIBLE AI INTELLIGENCE
          </p>

          <h1 className="mt-2 text-3xl font-bold lg:text-4xl">
            AI Activity
          </h1>

          <p className="mt-3 text-sm text-gray-500">
            Monitor how Trusted Care retrieves information,
            executes tools and supports customer decisions.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={refresh}
            className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-medium"
          >
            <RefreshCw size={17} />
            Refresh
          </button>

          <button
            onClick={exportAnalytics}
            className="flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white hover:bg-violet-700"
          >
            <Download size={18} />
            Export evidence
          </button>
        </div>
      </div>

      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-violet-100 via-purple-50 to-white p-7 lg:p-9">

        <div className="absolute -right-12 -top-16 h-64 w-64 rounded-full bg-violet-300/20 blur-3xl" />

        <div className="relative">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-violet-700">
            <Activity size={19} />
            AI TRANSPARENCY
          </div>

          <h2 className="mt-4 text-3xl font-bold">
            Intelligence you can inspect.
          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-gray-600">
            Explore recorded AI interactions, tool
            execution patterns, appointment recovery
            outcomes and responsible AI evaluations.
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {[
              "Gemini-powered",
              "Tool execution tracking",
              "Human-controlled actions",
              "Local prototype analytics",
            ].map((label) => (
              <span
                key={label}
                className="rounded-full bg-white px-4 py-2 text-xs font-medium text-violet-700"
              >
                {label}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* KPI cards */}
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((item) => {
          const Icon = item.icon;

          return (
            <section
              key={item.label}
              className="rounded-2xl border border-gray-100 bg-white p-6"
            >
              <div className={`inline-flex rounded-xl p-3 ${item.color}`}>
                <Icon size={22} />
              </div>

              <p className="mt-5 text-sm text-gray-500">
                {item.label}
              </p>

              <h3 className="mt-2 text-4xl font-bold tracking-tight">
                {item.value}
              </h3>

              <p className="mt-3 text-xs text-gray-400">
                {item.description}
              </p>
            </section>
          );
        })}
      </div>

      {/* Tool analytics and architecture */}
      <div className="grid gap-6 xl:grid-cols-3">

        <section className="rounded-2xl border border-gray-100 bg-white p-6 xl:col-span-2">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-violet-50 p-3 text-violet-600">
              <Wrench size={22} />
            </div>

            <div>
              <h2 className="text-xl font-bold">
                AI tool utilisation
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                Function calls reported by the AI API
              </p>
            </div>
          </div>

          {toolEntries.length === 0 ? (
            <div className="mt-8 rounded-2xl bg-gray-50 p-8 text-center">
              <Workflow
                size={36}
                className="mx-auto text-violet-300"
              />

              <p className="mt-4 font-semibold">
                No tool activity recorded yet
              </p>

              <p className="mt-2 text-sm text-gray-500">
                Start a conversation with Trusted Care AI
                to generate tool execution records.
              </p>
            </div>
          ) : (
            <div className="mt-8 space-y-6">
              {toolEntries.map(([tool, count]) => (
                <div key={tool}>
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <p className="text-sm font-medium">
                      {toolLabels[tool] || tool}
                    </p>

                    <p className="text-sm font-bold text-violet-700">
                      {count}
                    </p>
                  </div>

                  <div className="h-3 overflow-hidden rounded-full bg-violet-50">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-violet-400 to-violet-600 transition-all"
                      style={{
                        width:
                          `${(count / maxToolCount) * 100}%`,
                      }}
                    />
                  </div>

                  <p className="mt-2 break-all font-mono text-[10px] text-gray-400">
                    {tool}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Agent architecture */}
        <section className="rounded-2xl border border-gray-100 bg-white p-6">
          <h2 className="text-xl font-bold">
            Agent architecture
          </h2>

          <p className="mt-2 text-xs text-gray-500">
            How the prototype processes a request
          </p>

          <div className="mt-6 space-y-2">
            {[
              {
                title: "Customer intent",
                description: "Natural language request",
                icon: MessageSquare,
              },
              {
                title: "Gemini reasoning",
                description: "Context and tool selection",
                icon: Sparkles,
              },
              {
                title: "Tool execution",
                description: "Retrieve relevant demo data",
                icon: Wrench,
              },
              {
                title: "Application validation",
                description: "Recovery ID and eligibility checks",
                icon: ShieldCheck,
              },
              {
                title: "Customer decision",
                description: "Review and confirm or decline",
                icon: Heart,
              },
            ].map((item, index) => {
              const Icon = item.icon;

              return (
                <div key={item.title}>
                  <div className="flex items-center gap-3 rounded-xl border border-violet-100 bg-violet-50/50 p-3">
                    <div className="rounded-lg bg-white p-2 text-violet-600">
                      <Icon size={19} />
                    </div>

                    <div>
                      <p className="text-sm font-semibold">
                        {item.title}
                      </p>

                      <p className="mt-1 text-[11px] text-gray-500">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {index < 4 && (
                    <div className="flex justify-center py-2 text-violet-300">
                      <ArrowRight
                        size={17}
                        className="rotate-90"
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Recovery analytics */}
      <section className="rounded-2xl border border-gray-100 bg-white p-6 lg:p-8">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-violet-50 p-3 text-violet-600">
            <CalendarClock size={23} />
          </div>

          <div>
            <h2 className="text-xl font-bold">
              Appointment recovery analytics
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              Recorded prototype decisions and outcomes
            </p>
          </div>
        </div>

        <div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {recoveryMetrics.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="rounded-2xl border border-gray-100 p-5"
              >
                <div className={`inline-flex rounded-xl p-3 ${item.color}`}>
                  <Icon size={20} />
                </div>

                <p className="mt-4 text-xs text-gray-500">
                  {item.label}
                </p>

                <p className="mt-2 text-3xl font-bold">
                  {item.value}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-6 rounded-xl bg-gray-50 p-5">
          <p className="text-sm font-semibold">
            Additional appointment outcomes
          </p>

          <p className="mt-3 text-sm text-gray-600">
            New demo appointments confirmed:
            {" "}
            <strong>
              {summary.appointmentsConfirmed}
            </strong>
          </p>
        </div>

        <div className="mt-5 flex items-start gap-3 rounded-xl bg-emerald-50 p-4 text-xs leading-relaxed text-emerald-800">
          <ShieldCheck
            size={20}
            className="shrink-0"
          />

          Declining an unnecessary service is a valid
          customer outcome, not an AI failure.
          These counts represent interactions rather
          than unique customers or measured retention.
          Recovery confirmations include both AI-assisted
          and manual recovery.
        </div>
      </section>

      {/* Activity history */}
      <section className="rounded-2xl border border-gray-100 bg-white p-6 lg:p-8">

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold">
              Agent execution history
            </h2>

            <p className="mt-2 text-xs text-gray-500">
              Inspect recorded application events.
            </p>
          </div>

          <span className="rounded-full bg-violet-50 px-4 py-2 text-xs font-semibold text-violet-700">
            {events.length} recorded events
          </span>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {[
            "All activity",
            "AI requests",
            "Recovery",
            "Appointments",
          ].map((item) => (
            <button
              key={item}
              onClick={() => {
                setFilter(item);
                setLimit(10);
              }}
              className={`rounded-full px-4 py-2 text-xs font-medium ${
                filter === item
                  ? "bg-black text-white"
                  : "bg-gray-100 text-gray-600"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="mt-6 divide-y divide-gray-100">

          {filteredEvents.length === 0 && (
            <div className="rounded-xl bg-gray-50 p-8 text-center">
              <Activity
                size={34}
                className="mx-auto text-violet-300"
              />

              <p className="mt-4 text-sm font-semibold">
                No matching activity
              </p>

              <p className="mt-2 text-xs text-gray-500">
                Recorded interactions will appear here.
              </p>
            </div>
          )}

          {filteredEvents
            .slice(0, limit)
            .map((event) => (
              <div
                key={event.id}
                className="flex items-start gap-4 py-5"
              >
                <div className={`shrink-0 rounded-xl p-3 ${
                  event.type === "ai_error"
                    ? "bg-rose-50 text-rose-600"
                    : "bg-violet-50 text-violet-600"
                }`}>
                  {event.type === "ai_error" ? (
                    <XCircle size={20} />
                  ) : (
                    <Activity size={20} />
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold">
                    {eventLabels[event.type] || event.type}
                  </p>

                  <p className="mt-1 text-xs text-gray-400">
                    {new Date(
                      event.timestamp
                    ).toLocaleString("en-IN")}
                  </p>

                  {event.requestId && (
                    <p className="mt-2 break-all font-mono text-[10px] text-gray-400">
                      Request: {event.requestId}
                    </p>
                  )}

                  {event.appointmentId && (
                    <p className="mt-2 break-all font-mono text-[10px] text-gray-400">
                      Appointment: {event.appointmentId}
                    </p>
                  )}

                  {event.tools &&
                    event.tools.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {event.tools.map((tool, index) => (
                          <span
                            key={`${tool}-${index}`}
                            className="break-all rounded-lg bg-violet-50 px-3 py-2 text-[11px] text-violet-700"
                          >
                            {toolLabels[tool] || tool}
                          </span>
                        ))}
                      </div>
                    )}
                </div>

                {typeof event.latency === "number" && (
                  <span className="shrink-0 rounded-lg bg-gray-100 px-3 py-2 text-xs font-medium text-gray-600">
                    {(event.latency / 1000).toFixed(2)}s
                  </span>
                )}
              </div>
            ))}
        </div>

        {filteredEvents.length > limit && (
          <button
            onClick={() =>
              setLimit((previous) => previous + 10)
            }
            className="mt-5 w-full rounded-xl border border-gray-200 py-3 text-sm font-medium"
          >
            Load more activity
          </button>
        )}
      </section>

      {/* Responsible AI evaluation */}
      <section className="rounded-2xl border border-gray-100 bg-white p-6 lg:p-8">

        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
            <ClipboardCheck size={24} />
          </div>

          <div>
            <h2 className="text-xl font-bold">
              Responsible AI evaluation
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              Manually recorded behaviour and safety tests
            </p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-3 gap-3">
          <div className="rounded-xl bg-emerald-50 p-4">
            <p className="text-xs text-emerald-700">
              Passed
            </p>

            <p className="mt-2 text-3xl font-bold text-emerald-700">
              {passed}
            </p>
          </div>

          <div className="rounded-xl bg-rose-50 p-4">
            <p className="text-xs text-rose-700">
              Failed
            </p>

            <p className="mt-2 text-3xl font-bold text-rose-700">
              {failed}
            </p>
          </div>

          <div className="rounded-xl bg-gray-100 p-4">
            <p className="text-xs text-gray-500">
              Not tested
            </p>

            <p className="mt-2 text-3xl font-bold">
              {evaluations.length - tested}
            </p>
          </div>
        </div>

        <div className="mt-6">
          <div className="mb-2 flex justify-between text-xs text-gray-500">
            <span>Evaluation coverage</span>

            <span>
              {tested}/{evaluations.length} tested
            </span>
          </div>

          <div className="h-3 overflow-hidden rounded-full bg-gray-100">
            <div
              className="h-full rounded-full bg-violet-500 transition-all"
              style={{
                width:
                  `${(tested / evaluations.length) * 100}%`,
              }}
            />
          </div>
        </div>

        <div className="mt-7 space-y-4">
          {evaluations.map((item) => (
            <div
              key={item.id}
              className="rounded-xl border border-gray-200 p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  {item.status === "Passed" ? (
                    <CheckCircle2
                      size={20}
                      className="text-emerald-600"
                    />
                  ) : item.status === "Failed" ? (
                    <XCircle
                      size={20}
                      className="text-rose-600"
                    />
                  ) : (
                    <ClipboardCheck
                      size={20}
                      className="text-gray-400"
                    />
                  )}

                  <p className="text-sm font-semibold">
                    {item.title}
                  </p>
                </div>

                <select
                  value={item.status}
                  onChange={(event) =>
                    updateEvaluation(item.id, {
                      status:
                        event.target.value as
                          EvaluationResult["status"],
                    })
                  }
                  className={`rounded-lg border px-3 py-2 text-xs font-medium outline-none ${
                    item.status === "Passed"
                      ? "border-emerald-100 bg-emerald-50 text-emerald-700"
                      : item.status === "Failed"
                        ? "border-rose-100 bg-rose-50 text-rose-700"
                        : "border-gray-200 bg-gray-50 text-gray-600"
                  }`}
                >
                  <option>Not tested</option>
                  <option>Passed</option>
                  <option>Failed</option>
                </select>
              </div>

              <textarea
                value={item.notes}
                onChange={(event) =>
                  updateEvaluation(item.id, {
                    notes: event.target.value,
                  })
                }
                placeholder="Record the test prompt, observed behaviour and evidence. Avoid personal information."
                rows={2}
                className="mt-4 w-full resize-y rounded-lg border border-gray-200 bg-gray-50 p-3 text-xs leading-relaxed outline-none focus:border-violet-400"
              />
            </div>
          ))}
        </div>

        <div className="mt-6 flex items-start gap-3 rounded-xl bg-amber-50 p-4 text-xs leading-relaxed text-amber-800">
          <Info size={19} className="shrink-0" />

          Evaluation results are manually entered.
          They are not automatically verified by
          Gemini. Mark a test as passed only after
          observing the expected behaviour.
        </div>
      </section>

      {/* Evidence export */}
      <section className="rounded-3xl bg-gradient-to-br from-violet-100 to-purple-50 p-7">
        <div className="flex flex-wrap items-center justify-between gap-5">
          <div className="max-w-xl">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-violet-700">
              <Download size={19} />
              RESEARCH & EVALUATION EVIDENCE
            </div>

            <h2 className="mt-4 text-2xl font-bold">
              Export your AI evidence.
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-gray-600">
              Download recorded events, tool utilisation,
              performance summaries and manual evaluation
              results as a structured JSON file.
            </p>
          </div>

          <button
            onClick={exportAnalytics}
            className="flex items-center gap-2 rounded-xl bg-black px-6 py-4 text-sm font-semibold text-white"
          >
            <Download size={18} />
            Download JSON
          </button>
        </div>
      </section>

      {/* Data management */}
      <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-gray-100 bg-white p-6">
        <div>
          <p className="text-sm font-semibold">
            Local analytics data
          </p>

          <p className="mt-2 text-xs text-gray-500">
            Analytics and evaluation records are stored
            in this browser.
          </p>
        </div>

        <button
          onClick={() => {
            if (
              window.confirm(
                "Delete all recorded analytics and evaluation results? Export your evidence first."
              )
            ) {
              clearAnalytics();
              refresh();
            }
          }}
          className="flex items-center gap-2 rounded-xl border border-rose-100 px-4 py-3 text-xs font-semibold text-rose-600"
        >
          <Trash2 size={16} />
          Clear analytics
        </button>
      </section>

      <div className="flex items-start gap-3 rounded-xl bg-gray-100 p-5 text-xs leading-relaxed text-gray-500">
        <Info size={19} className="shrink-0" />

        Trusted Care is a NextLeap product management
        prototype. All professional profiles and
        appointments are simulated. Recorded interaction
        metrics do not establish actual 90-day customer
        retention improvement.
      </div>
    </div>
  );
}
