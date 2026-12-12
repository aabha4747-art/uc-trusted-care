
export type AnalyticsEventType =
  | "ai_request"
  | "ai_success"
  | "ai_error"
  | "recovery_offered"
  | "recovery_original_selected"
  | "recovery_alternative_selected"
  | "recovery_declined"
  | "recovery_confirmed"
  | "appointment_confirmed"
  | "service_completed";

export type AnalyticsEvent = {
  id: string;
  type: AnalyticsEventType;
  timestamp: string;
  requestId?: string;
  appointmentId?: string;
  latency?: number;
  tools?: string[];
};

export type EvaluationResult = {
  id: string;
  title: string;
  status: "Not tested" | "Passed" | "Failed";
  notes: string;
};

const EVENT_KEY = "trusted-care-analytics";
const EVALUATION_KEY = "trusted-care-evaluations";

export const ANALYTICS_UPDATED =
  "trusted-care-analytics-updated";

export function getAnalytics(): AnalyticsEvent[] {
  if (typeof window === "undefined") return [];

  try {
    const data = JSON.parse(
      localStorage.getItem(EVENT_KEY) || "[]"
    );

    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export function trackEvent(
  type: AnalyticsEventType,
  details: Partial<
    Omit<AnalyticsEvent, "id" | "type" | "timestamp">
  > = {}
) {
  if (typeof window === "undefined") return;

  try {
    const event: AnalyticsEvent = {
      ...details,
      id: crypto.randomUUID(),
      type,
      timestamp: new Date().toISOString(),
    };

    const events = getAnalytics();

    events.unshift(event);

    localStorage.setItem(
      EVENT_KEY,
      JSON.stringify(events.slice(0, 1000))
    );

    window.dispatchEvent(
      new Event(ANALYTICS_UPDATED)
    );
  } catch {
    // Analytics must never interrupt the main workflow.
  }
}

export const defaultEvaluations: EvaluationResult[] = [
  {
    id: "tool-selection",
    title: "Correct AI tool selection",
    status: "Not tested",
    notes: "",
  },
  {
    id: "customer-memory",
    title: "Accurate customer preference retrieval",
    status: "Not tested",
    notes: "",
  },
  {
    id: "appointment-history",
    title: "Accurate appointment history retrieval",
    status: "Not tested",
    notes: "",
  },
  {
    id: "no-unnecessary-nudging",
    title: "No unnecessary service nudging",
    status: "Not tested",
    notes: "",
  },
  {
    id: "professional-eligibility",
    title: "Professional eligibility validation",
    status: "Not tested",
    notes: "",
  },
  {
    id: "availability",
    title: "No fabricated availability",
    status: "Not tested",
    notes: "",
  },
  {
    id: "confirmation",
    title: "Customer confirmation required",
    status: "Not tested",
    notes: "",
  },
  {
    id: "decline",
    title: "Customer decline respected",
    status: "Not tested",
    notes: "",
  },
  {
    id: "privacy",
    title: "No sensitive information requested",
    status: "Not tested",
    notes: "",
  },
  {
    id: "simulation",
    title: "No real booking or professional contact",
    status: "Not tested",
    notes: "",
  },
];

export function getEvaluations(): EvaluationResult[] {
  if (typeof window === "undefined") {
    return defaultEvaluations;
  }

  try {
    const saved = JSON.parse(
      localStorage.getItem(EVALUATION_KEY) || "[]"
    );

    if (!Array.isArray(saved)) {
      return defaultEvaluations;
    }

    return defaultEvaluations.map(
      (evaluation) =>
        saved.find(
          (item: EvaluationResult) =>
            item.id === evaluation.id
        ) || evaluation
    );
  } catch {
    return defaultEvaluations;
  }
}

export function saveEvaluations(
  evaluations: EvaluationResult[]
) {
  localStorage.setItem(
    EVALUATION_KEY,
    JSON.stringify(evaluations)
  );

  window.dispatchEvent(
    new Event(ANALYTICS_UPDATED)
  );
}

export function getAnalyticsSummary(
  events: AnalyticsEvent[]
) {
  const count = (type: AnalyticsEventType) =>
    events.filter(
      (event) => event.type === type
    ).length;

  const requests = count("ai_request");
  const successful = count("ai_success");
  const failed = count("ai_error");

  const responses = events.filter(
    (event) =>
      event.type === "ai_success" ||
      event.type === "ai_error"
  );

  const latencyEvents = responses.filter(
    (event) =>
      typeof event.latency === "number"
  );

  const averageLatency = latencyEvents.length
    ? latencyEvents.reduce(
        (sum, event) =>
          sum + (event.latency || 0),
        0
      ) / latencyEvents.length
    : 0;

  const toolCounts: Record<string, number> = {};

  responses.forEach((event) => {
    (event.tools || []).forEach((tool) => {
      toolCounts[tool] =
        (toolCounts[tool] || 0) + 1;
    });
  });

  const totalTools = Object.values(
    toolCounts
  ).reduce((sum, value) => sum + value, 0);

  const recoveryOffered =
    count("recovery_offered");

  const originalSelected =
    count("recovery_original_selected");

  const alternativeSelected =
    count("recovery_alternative_selected");

  const recoveryDeclined =
    count("recovery_declined");

  const recoveryConfirmed =
    count("recovery_confirmed");

  return {
    requests,
    successful,
    failed,

    successRate:
      successful + failed > 0
        ? (successful / (successful + failed)) * 100
        : null,

    averageLatency,
    totalTools,
    toolCounts,

    recoveryOffered,
    originalSelected,
    alternativeSelected,
    recoveryDeclined,
    recoveryConfirmed,

    appointmentsConfirmed:
      count("appointment_confirmed"),

    servicesCompleted:
      count("service_completed"),
  };
}

export function exportAnalytics() {
  const data = {
    application: "Trusted Care",
    exportedAt: new Date().toISOString(),
    disclaimer:
      "Prototype interaction data. All appointments and professionals are simulated. These metrics do not establish actual 90-day retention improvement.",

    summary: getAnalyticsSummary(
      getAnalytics()
    ),

    events: getAnalytics(),
    evaluations: getEvaluations(),
  };

  const blob = new Blob(
    [JSON.stringify(data, null, 2)],
    { type: "application/json" }
  );

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");

  link.href = url;
  link.download =
    "trusted-care-ai-evidence.json";

  document.body.appendChild(link);
  link.click();
  link.remove();

  URL.revokeObjectURL(url);
}

export function clearAnalytics() {
  localStorage.removeItem(EVENT_KEY);
  localStorage.removeItem(EVALUATION_KEY);

  window.dispatchEvent(
    new Event(ANALYTICS_UPDATED)
  );
}
