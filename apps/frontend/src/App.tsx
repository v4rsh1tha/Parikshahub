import { useCallback, useEffect, useState } from "react";

const isLocal = ["localhost","127.0.0.1"].includes(window.location.hostname);
const API = {
  application: isLocal ? "http://localhost:3001" : "https://parikshahub-application.onrender.com",
  exam: isLocal ? "http://localhost:3002" : "https://parikshahub-exam.onrender.com",
  result: isLocal ? "http://localhost:3003" : "https://parikshahub-result.onrender.com",
  simulator: isLocal ? "http://localhost:3004" : "https://parikshahub-simulators.onrender.com",
  minio: import.meta.env.VITE_MINIO_URL || "http://localhost:9000",
} as const;

type Tab = "applications" | "exams" | "results" | "system";

interface Application {
  id: string;
  examId: string;
  candidateName: string;
  candidateEmail: string;
  candidatePhone: string;
  status: string;
  paymentRef: string | null;
  rollNumber: string | null;
  admitCardKey: string | null;
  createdAt: string;
}

interface Exam {
  id: string;
  code: string;
  name: string;
  totalSeats: number;
  createdAt: string;
}

interface AnswerSheet {
  id: string;
  examId: string;
  applicationId: string;
  rollNumber: string;
  storageKey: string;
  status: string;
  uploadedAt: string;
}

interface Score {
  id: string;
  examId: string;
  applicationId: string;
  rollNumber: string;
  rawScore: number;
  maxScore: number;
  status: string;
}

interface MeritEntry {
  id: string;
  examId: string;
  applicationId: string;
  rollNumber: string;
  rank: number;
  score: number;
  publishedAt: string;
}

interface SimulatorConfig {
  payment: { failRate: number; delayMs: number; forceNextError: boolean; duplicateWebhook: boolean };
  notification: { failRate: number; delayMs: number; forceNextError: boolean };
  evaluator: { failRate: number; delayMs: number; forceNextError: boolean };
}

interface HealthStatus {
  name: string;
  url: string;
  ok: boolean;
  detail: string;
}

function badgeClass(status: string): string {
  switch (status) {
    case "ADMIT_CARD_READY":
    case "SCORED":
    case "PUBLISHED":
      return "bg-emerald-100 text-emerald-800 border-emerald-200";
    case "SUBMITTED":
    case "SCORING":
    case "CALCULATED":
      return "bg-blue-100 text-blue-800 border-blue-200";
    case "PAYMENT_PENDING":
      return "bg-amber-100 text-amber-800 border-amber-200";
    default:
      return "bg-slate-100 text-slate-700 border-slate-200";
  }
}

export function App() {
  const [tab, setTab] = useState<Tab>("applications");
  const [notice, setNotice] = useState<{ kind: "ok" | "err"; text: string } | null>(null);

  // Data state
  const [applications, setApplications] = useState<Application[]>([]);
  const [exams, setExams] = useState<Exam[]>([]);
  const [selectedExamId, setSelectedExamId] = useState<string>("");
  const [answerSheets, setAnswerSheets] = useState<AnswerSheet[]>([]);
  const [scores, setScores] = useState<Score[]>([]);
  const [meritList, setMeritList] = useState<MeritEntry[]>([]);
  const [health, setHealth] = useState<HealthStatus[]>([]);
  const [simConfig, setSimConfig] = useState<SimulatorConfig | null>(null);
  const [mockTime, setMockTime] = useState<string>("");

  // Forms
  const [appForm, setAppForm] = useState({
    examId: "GATE-2026",
    candidateName: "",
    candidateEmail: "",
    candidatePhone: "",
    idempotencyKey: "",
  });
  const [examForm, setExamForm] = useState({ code: "", name: "", totalSeats: "100" });
  const [sheetForm, setSheetForm] = useState({ applicationId: "", rollNumber: "" });

  const flash = useCallback((kind: "ok" | "err", text: string) => {
    setNotice({ kind, text });
  }, []);

  const loadApplications = useCallback(async () => {
    try {
      const token = localStorage.getItem("ph_token"); const res = await fetch(`${API.application}/applications`, { headers: token ? { Authorization: `Bearer ${token}` } : {} });
      if (!res.ok) return;
      const data = (await res.json()) as { applications: Application[] };
      setApplications(data.applications ?? []);
    } catch {
      // ignore offline
    }
  }, []);

  const loadExams = useCallback(async () => {
    try {
      const res = await fetch(`${API.exam}/exams`);
      if (!res.ok) return;
      const data = (await res.json()) as { exams: Exam[] };
      const list = data.exams ?? [];
      setExams(list);
      setSelectedExamId((prev) => prev || list[0]?.id || "");
    } catch {
      // ignore offline
    }
  }, []);

  const loadExamDetails = useCallback(async (examId: string) => {
    if (!examId) return;
    try {
      const [sheetsRes, scoresRes, meritRes] = await Promise.all([
        fetch(`${API.exam}/exams/${examId}/answer-sheets`),
        fetch(`${API.result}/scores?examId=${examId}`),
        fetch(`${API.result}/exams/${examId}/merit-list`),
      ]);
      if (sheetsRes.ok) {
        const d = (await sheetsRes.json()) as { answerSheets: AnswerSheet[] };
        setAnswerSheets(d.answerSheets ?? []);
      }
      if (scoresRes.ok) {
        const d = (await scoresRes.json()) as { scores: Score[] };
        setScores(d.scores ?? []);
      }
      if (meritRes.ok) {
        const d = (await meritRes.json()) as { meritList: MeritEntry[] };
        setMeritList(d.meritList ?? []);
      }
    } catch {
      // ignore offline
    }
  }, []);

  const loadSystem = useCallback(async () => {
    const probes = [
      { name: "application-service", url: `${API.application}/health` },
      { name: "exam-service", url: `${API.exam}/health` },
      { name: "result-service", url: `${API.result}/health` },
      { name: "simulators", url: `${API.simulator}/health` },
    ];
    const results = await Promise.all(
      probes.map(async (p) => {
        try {
          const r = await fetch(p.url);
          if (!r.ok) return { ...p, ok: false, detail: `HTTP ${r.status}` };
          const body = (await r.json()) as { status?: string; timestamp?: string };
          return { ...p, ok: true, detail: `${body.status ?? "ok"} @ ${body.timestamp ?? ""}` };
        } catch (err) {
          return { ...p, ok: false, detail: err instanceof Error ? err.message : "unreachable" };
        }
      }),
    );
    setHealth(results);

    try {
      const [cfgRes, timeRes] = await Promise.all([
        fetch(`${API.simulator}/simulators/config`),
        fetch(`${API.simulator}/simulators/time`),
      ]);
      if (cfgRes.ok) setSimConfig((await cfgRes.json()) as SimulatorConfig);
      if (timeRes.ok) {
        const t = (await timeRes.json()) as { mockTime: string | null };
        setMockTime(t.mockTime ?? "");
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    void loadApplications();
    void loadExams();
    void loadSystem();
  }, [loadApplications, loadExams, loadSystem]);

  useEffect(() => {
    if (selectedExamId) void loadExamDetails(selectedExamId);
  }, [selectedExamId, loadExamDetails]);

  // Actions
  async function handleCreateApp(e: React.FormEvent) {
    e.preventDefault();
    try {
      const headers: Record<string, string> = { "content-type": "application/json" };
      if (appForm.idempotencyKey.trim()) {
        headers["Idempotency-Key"] = appForm.idempotencyKey.trim();
      }
      const res = await fetch(`${API.application}/applications`, {
        method: "POST",
        headers,
        body: JSON.stringify({
          examId: appForm.examId,
          candidateName: appForm.candidateName,
          candidateEmail: appForm.candidateEmail,
          candidatePhone: appForm.candidatePhone,
        }),
      });
      const data = (await res.json()) as { idempotent?: boolean; error?: string; application?: Application };
      if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
      flash(
        "ok",
        data.idempotent
          ? `Idempotent replay: returned existing application ${data.application?.id}`
          : `Application created: ${data.application?.id}`,
      );
      setAppForm((f) => ({ ...f, candidateName: "", candidateEmail: "", candidatePhone: "", idempotencyKey: "" }));
      await loadApplications();
    } catch (err) {
      flash("err", err instanceof Error ? err.message : "Failed to create application");
    }
  }

  async function handlePay(appId: string) {
    try {
      const res = await fetch(`${API.application}/applications/${appId}/pay`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ amount: 500 }),
      });
      const data = (await res.json()) as { error?: string; application?: Application };
      if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
      flash("ok", `Payment processed (${data.application?.paymentRef}). Admit card worker queued.`);
      await loadApplications();
      setTimeout(() => void loadApplications(), 3500);
    } catch (err) {
      flash("err", err instanceof Error ? err.message : "Payment failed");
    }
  }

  async function handleCreateExam(e: React.FormEvent) {
    e.preventDefault();
    try {
      const res = await fetch(`${API.exam}/exams`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          code: examForm.code,
          name: examForm.name,
          totalSeats: Number(examForm.totalSeats || 100),
        }),
      });
      const data = (await res.json()) as { error?: string; exam?: Exam };
      if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
      flash("ok", `Exam ready: ${data.exam?.code}`);
      setExamForm({ code: "", name: "", totalSeats: "100" });
      await loadExams();
      if (data.exam?.id) setSelectedExamId(data.exam.id);
    } catch (err) {
      flash("err", err instanceof Error ? err.message : "Failed to create exam");
    }
  }

  async function handleSubmitSheet(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedExamId) return;
    try {
      const res = await fetch(`${API.exam}/exams/${selectedExamId}/answer-sheets`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(sheetForm),
      });
      const data = (await res.json()) as { error?: string; duplicate?: boolean };
      if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
      flash("ok", data.duplicate ? "Answer sheet already submitted." : "Answer sheet queued for scoring.");
      setSheetForm({ applicationId: "", rollNumber: "" });
      await loadExamDetails(selectedExamId);
      setTimeout(() => void loadExamDetails(selectedExamId), 3500);
    } catch (err) {
      flash("err", err instanceof Error ? err.message : "Failed to submit answer sheet");
    }
  }

  async function handlePublishResults() {
    if (!selectedExamId) return;
    try {
      const res = await fetch(`${API.result}/exams/${selectedExamId}/publish`, { method: "POST" });
      const data = (await res.json()) as { error?: string; publishedCount?: number };
      if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
      flash("ok", `Published merit list (${data.publishedCount ?? 0} candidates ranked).`);
      await loadExamDetails(selectedExamId);
    } catch (err) {
      flash("err", err instanceof Error ? err.message : "Failed to publish results");
    }
  }

  async function handleSaveSimConfig() {
    if (!simConfig) return;
    try {
      const res = await fetch(`${API.simulator}/simulators/config`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(simConfig),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setSimConfig((await res.json()) as SimulatorConfig);
      flash("ok", "Simulator fault configuration updated.");
    } catch (err) {
      flash("err", err instanceof Error ? err.message : "Failed to update simulator config");
    }
  }

  async function handleResetSim() {
    try {
      const res = await fetch(`${API.simulator}/simulators/reset`, { method: "POST" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setSimConfig((await res.json()) as SimulatorConfig);
      flash("ok", "Simulator config reset to defaults.");
    } catch (err) {
      flash("err", err instanceof Error ? err.message : "Failed to reset simulator");
    }
  }

  async function handleSetMockTime() {
    try {
      if (!mockTime.trim()) {
        await fetch(`${API.simulator}/simulators/time`, { method: "DELETE" });
        flash("ok", "Mock time cleared (using system clock).");
      } else {
        const res = await fetch(`${API.simulator}/simulators/time`, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ time: mockTime.trim() }),
        });
        if (!res.ok) throw new Error("Invalid ISO-8601 timestamp");
        flash("ok", `Mock time set to ${mockTime.trim()}`);
      }
      await loadSystem();
    } catch (err) {
      flash("err", err instanceof Error ? err.message : "Failed to update mock time");
    }
  }

  const tabs: { id: Tab; label: string }[] = [
    { id: "applications", label: "Applications & Payments" },
    { id: "exams", label: "Exams & Scoring" },
    { id: "results", label: "Results & Merit List" },
    { id: "system", label: "Health & Simulators" },
  ];

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">ParikshaHub</p>
            <h1 className="text-xl font-bold">Exam Operations Console</h1>
          </div>
          <nav className="flex flex-wrap gap-2">
            {tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`rounded-lg px-3.5 py-2 text-sm font-medium transition ${
                  tab === t.id
                    ? "bg-indigo-600 text-white shadow-sm"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {t.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 px-6 py-8">
        {notice ? (
          <div
            className={`flex items-center justify-between rounded-xl border px-4 py-3 text-sm ${
              notice.kind === "ok"
                ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                : "border-rose-200 bg-rose-50 text-rose-900"
            }`}
          >
            <span>{notice.text}</span>
            <button type="button" onClick={() => setNotice(null)} className="ml-4 font-semibold opacity-70 hover:opacity-100">
              Dismiss
            </button>
          </div>
        ) : null}

        {/* TAB 1: APPLICATIONS */}
        {tab === "applications" ? (
          <div className="grid gap-6 lg:grid-cols-3">
            <form onSubmit={handleCreateApp} className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="text-base font-semibold">New Application</h2>
              <div>
                <label className="block text-xs font-medium text-slate-600">Exam Code</label>
                <input
                  required
                  value={appForm.examId}
                  onChange={(e) => setAppForm({ ...appForm, examId: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600">Candidate Name</label>
                <input
                  required
                  placeholder="Varshitha Chanda"
                  value={appForm.candidateName}
                  onChange={(e) => setAppForm({ ...appForm, candidateName: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600">Email</label>
                <input
                  required
                  type="email"
                  placeholder="candidate@example.com"
                  value={appForm.candidateEmail}
                  onChange={(e) => setAppForm({ ...appForm, candidateEmail: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600">Phone</label>
                <input
                  required
                  placeholder="9876543210"
                  value={appForm.candidatePhone}
                  onChange={(e) => setAppForm({ ...appForm, candidatePhone: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600">Idempotency Key (optional)</label>
                <input
                  placeholder="e.g. app-key-002"
                  value={appForm.idempotencyKey}
                  onChange={(e) => setAppForm({ ...appForm, idempotencyKey: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-xs"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
              >
                Submit Application
              </button>
            </form>

            <section className="space-y-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-2">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-semibold">Applications ({applications.length})</h2>
                <button
                  type="button"
                  onClick={() => void loadApplications()}
                  className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium hover:bg-slate-50"
                >
                  Refresh
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-slate-200 text-xs uppercase text-slate-500">
                    <tr>
                      <th className="py-2 pr-3">Candidate</th>
                      <th className="py-2 pr-3">Exam</th>
                      <th className="py-2 pr-3">Status</th>
                      <th className="py-2 pr-3">Roll No</th>
                      <th className="py-2">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {applications.map((a) => (
                      <tr key={a.id}>
                        <td className="py-2.5 pr-3">
                          <div className="font-medium">{a.candidateName}</div>
                          <div className="font-mono text-xs text-slate-500">{a.id.slice(0, 8)}â€¦</div>
                        </td>
                        <td className="py-2.5 pr-3">{a.examId}</td>
                        <td className="py-2.5 pr-3">
                          <span className={`inline-block rounded-full border px-2.5 py-0.5 text-xs font-medium ${badgeClass(a.status)}`}>
                            {a.status}
                          </span>
                        </td>
                        <td className="py-2.5 pr-3 font-mono text-xs">{a.rollNumber ?? "â€”"}</td>
                        <td className="py-2.5">
                          {a.status === "PAYMENT_PENDING" ? (
                            <button
                              type="button"
                              onClick={() => void handlePay(a.id)}
                              className="rounded-md bg-emerald-600 px-2.5 py-1 text-xs font-medium text-white hover:bg-emerald-700"
                            >
                              Pay â‚¹500
                            </button>
                          ) : a.admitCardKey ? (
                            <a
                              href={`${API.minio}/${a.admitCardKey}`}
                              target="_blank"
                              rel="noreferrer"
                              className="text-xs font-medium text-indigo-600 underline"
                            >
                              View Admit Card
                            </a>
                          ) : (
                            <span className="text-xs text-slate-400">Processingâ€¦</span>
                          )}
                        </td>
                      </tr>
                    ))}
                    {applications.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="py-6 text-center text-slate-500">
                          No applications yet.
                        </td>
                      </tr>
                    ) : null}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        ) : null}

        {/* TAB 2: EXAMS & SCORING */}
        {tab === "exams" ? (
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="space-y-6">
              <form onSubmit={handleCreateExam} className="space-y-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <h2 className="text-base font-semibold">Create Exam</h2>
                <input
                  required
                  placeholder="Code (e.g. GATE-2026)"
                  value={examForm.code}
                  onChange={(e) => setExamForm({ ...examForm, code: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
                <input
                  required
                  placeholder="Exam Name"
                  value={examForm.name}
                  onChange={(e) => setExamForm({ ...examForm, name: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
                <input
                  type="number"
                  placeholder="Total Seats"
                  value={examForm.totalSeats}
                  onChange={(e) => setExamForm({ ...examForm, totalSeats: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
                <button type="submit" className="w-full rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700">
                  Create Exam
                </button>
              </form>

              <form onSubmit={handleSubmitSheet} className="space-y-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <h2 className="text-base font-semibold">Submit Answer Sheet</h2>
                <select
                  value={selectedExamId}
                  onChange={(e) => setSelectedExamId(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                >
                  {exams.map((ex) => (
                    <option key={ex.id} value={ex.id}>
                      {ex.code} â€” {ex.name}
                    </option>
                  ))}
                </select>
                <div className="flex flex-wrap gap-1.5">
                  {applications
                    .filter((a) => a.rollNumber)
                    .slice(0, 4)
                    .map((a) => (
                      <button
                        key={a.id}
                        type="button"
                        onClick={() => setSheetForm({ applicationId: a.id, rollNumber: a.rollNumber ?? "" })}
                        className="rounded border border-indigo-200 bg-indigo-50 px-2 py-0.5 text-xs text-indigo-700 hover:bg-indigo-100"
                      >
                        Fill {a.rollNumber}
                      </button>
                    ))}
                </div>
                <input
                  required
                  placeholder="Application ID"
                  value={sheetForm.applicationId}
                  onChange={(e) => setSheetForm({ ...sheetForm, applicationId: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-xs"
                />
                <input
                  required
                  placeholder="Roll Number (e.g. PH-9C5BD457)"
                  value={sheetForm.rollNumber}
                  onChange={(e) => setSheetForm({ ...sheetForm, rollNumber: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-xs"
                />
                <button type="submit" className="w-full rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700">
                  Submit & Trigger Scoring
                </button>
              </form>
            </div>

            <section className="space-y-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-2">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-semibold">Answer Sheets ({answerSheets.length})</h2>
                <button
                  type="button"
                  onClick={() => void loadExamDetails(selectedExamId)}
                  className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium hover:bg-slate-50"
                >
                  Refresh
                </button>
              </div>
              <table className="w-full text-left text-sm">
                <thead className="border-b border-slate-200 text-xs uppercase text-slate-500">
                  <tr>
                    <th className="py-2 pr-3">Roll Number</th>
                    <th className="py-2 pr-3">Storage Key</th>
                    <th className="py-2">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {answerSheets.map((s) => (
                    <tr key={s.id}>
                      <td className="py-2.5 pr-3 font-mono text-xs font-medium">{s.rollNumber}</td>
                      <td className="py-2.5 pr-3 font-mono text-xs text-slate-600">{s.storageKey}</td>
                      <td className="py-2.5">
                        <span className={`inline-block rounded-full border px-2.5 py-0.5 text-xs font-medium ${badgeClass(s.status)}`}>
                          {s.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                  {answerSheets.length === 0 ? (
                    <tr>
                      <td colSpan={3} className="py-6 text-center text-slate-500">
                        No answer sheets submitted for this exam yet.
                      </td>
                    </tr>
                  ) : null}
                </tbody>
              </table>
            </section>
          </div>
        ) : null}

        {/* TAB 3: RESULTS & MERIT LIST */}
        {tab === "results" ? (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
              <div className="flex items-center gap-3">
                <span className="text-sm font-medium text-slate-600">Exam:</span>
                <select
                  value={selectedExamId}
                  onChange={(e) => setSelectedExamId(e.target.value)}
                  className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
                >
                  {exams.map((ex) => (
                    <option key={ex.id} value={ex.id}>
                      {ex.code} â€” {ex.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => void loadExamDetails(selectedExamId)}
                  className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium hover:bg-slate-50"
                >
                  Refresh
                </button>
                <button
                  type="button"
                  onClick={() => void handlePublishResults()}
                  className="rounded-lg bg-indigo-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-indigo-700"
                >
                  Publish Merit List
                </button>
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <h2 className="mb-3 text-base font-semibold">Calculated Scores ({scores.length})</h2>
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-slate-200 text-xs uppercase text-slate-500">
                    <tr>
                      <th className="py-2">Roll No</th>
                      <th className="py-2">Score</th>
                      <th className="py-2">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {scores.map((sc) => (
                      <tr key={sc.id}>
                        <td className="py-2 font-mono text-xs">{sc.rollNumber}</td>
                        <td className="py-2 font-semibold">
                          {sc.rawScore} / {sc.maxScore}
                        </td>
                        <td className="py-2">
                          <span className={`inline-block rounded-full border px-2 py-0.5 text-xs ${badgeClass(sc.status)}`}>
                            {sc.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                    {scores.length === 0 ? (
                      <tr>
                        <td colSpan={3} className="py-6 text-center text-slate-500">
                          No scores recorded yet.
                        </td>
                      </tr>
                    ) : null}
                  </tbody>
                </table>
              </section>

              <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <h2 className="mb-3 text-base font-semibold">Published Merit List ({meritList.length})</h2>
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-slate-200 text-xs uppercase text-slate-500">
                    <tr>
                      <th className="py-2">Rank</th>
                      <th className="py-2">Roll No</th>
                      <th className="py-2">Score</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {meritList.map((m) => (
                      <tr key={m.id}>
                        <td className="py-2 font-bold text-indigo-600">#{m.rank}</td>
                        <td className="py-2 font-mono text-xs">{m.rollNumber}</td>
                        <td className="py-2 font-semibold">{m.score}</td>
                      </tr>
                    ))}
                    {meritList.length === 0 ? (
                      <tr>
                        <td colSpan={3} className="py-6 text-center text-slate-500">
                          Not published yet. Click "Publish Merit List".
                        </td>
                      </tr>
                    ) : null}
                  </tbody>
                </table>
              </section>
            </div>
          </div>
        ) : null}

        {/* TAB 4: HEALTH & SIMULATORS */}
        {tab === "system" ? (
          <div className="space-y-6">
            <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {health.map((h) => (
                <article
                  key={h.name}
                  className={`rounded-xl border p-4 shadow-sm ${
                    h.ok ? "border-emerald-200 bg-emerald-50 text-emerald-900" : "border-rose-200 bg-rose-50 text-rose-900"
                  }`}
                >
                  <h3 className="font-semibold">{h.name}</h3>
                  <p className="mt-1 font-mono text-xs opacity-75">{h.detail}</p>
                </article>
              ))}
            </section>

            {simConfig ? (
              <section className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-semibold">Fault Injection Simulators</h2>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => void handleResetSim()}
                      className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium hover:bg-slate-50"
                    >
                      Reset Defaults
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleSaveSimConfig()}
                      className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-indigo-700"
                    >
                      Save Config
                    </button>
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                  {(["payment", "notification", "evaluator"] as const).map((key) => (
                    <div key={key} className="space-y-2 rounded-lg border border-slate-200 p-4">
                      <h3 className="font-semibold capitalize">{key}</h3>
                      <label className="block text-xs text-slate-600">
                        Fail Rate (0â€“1)
                        <input
                          type="number"
                          step="0.1"
                          min="0"
                          max="1"
                          value={simConfig[key].failRate}
                          onChange={(e) =>
                            setSimConfig({
                              ...simConfig,
                              [key]: { ...simConfig[key], failRate: Number(e.target.value) },
                            })
                          }
                          className="mt-1 w-full rounded border border-slate-300 px-2 py-1 text-sm"
                        />
                      </label>
                      <label className="block text-xs text-slate-600">
                        Delay (ms)
                        <input
                          type="number"
                          step="100"
                          min="0"
                          value={simConfig[key].delayMs}
                          onChange={(e) =>
                            setSimConfig({
                              ...simConfig,
                              [key]: { ...simConfig[key], delayMs: Number(e.target.value) },
                            })
                          }
                          className="mt-1 w-full rounded border border-slate-300 px-2 py-1 text-sm"
                        />
                      </label>
                      <label className="flex items-center gap-2 text-xs">
                        <input
                          type="checkbox"
                          checked={simConfig[key].forceNextError}
                          onChange={(e) =>
                            setSimConfig({
                              ...simConfig,
                              [key]: { ...simConfig[key], forceNextError: e.target.checked },
                            })
                          }
                        />
                        Force Next Error
                      </label>
                      {key === "payment" ? (
                        <label className="flex items-center gap-2 text-xs">
                          <input
                            type="checkbox"
                            checked={simConfig.payment.duplicateWebhook}
                            onChange={(e) =>
                              setSimConfig({
                                ...simConfig,
                                payment: { ...simConfig.payment, duplicateWebhook: e.target.checked },
                              })
                            }
                          />
                          Duplicate Webhook
                        </label>
                      ) : null}
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-end gap-3 border-t border-slate-200 pt-4">
                  <label className="flex-1 text-xs text-slate-600">
                    Mock System Time (ISO-8601, leave empty to clear)
                    <input
                      placeholder="2026-12-20T10:00:00.000Z"
                      value={mockTime}
                      onChange={(e) => setMockTime(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-1.5 font-mono text-xs"
                    />
                  </label>
                  <button
                    type="button"
                    onClick={() => void handleSetMockTime()}
                    className="rounded-lg bg-slate-800 px-4 py-2 text-xs font-medium text-white hover:bg-slate-900"
                  >
                    Apply Mock Time
                  </button>
                </div>
              </section>
            ) : null}
          </div>
        ) : null}
      </main>
    </div>
  );
}


