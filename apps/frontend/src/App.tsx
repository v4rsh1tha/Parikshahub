import { useEffect, useState } from "react";

interface ServiceProbe {
  name: string;
  url: string;
}

interface HealthBody {
  status: string;
  service: string;
  timestamp: string;
}

type ProbeState =
  | { phase: "loading" }
  | { phase: "ok"; body: HealthBody }
  | { phase: "down"; detail: string };

const services: readonly ServiceProbe[] = [
  { name: "application-service", url: "http://localhost:3001/health" },
  { name: "exam-service", url: "http://localhost:3002/health" },
  { name: "result-service", url: "http://localhost:3003/health" },
  { name: "simulators", url: "http://localhost:3004/health" },
];

function ServiceCard({ probe }: { probe: ServiceProbe }) {
  const [state, setState] = useState<ProbeState>({ phase: "loading" });

  useEffect(() => {
    const controller = new AbortController();

    async function load(): Promise<void> {
      try {
        const response = await fetch(probe.url, { signal: controller.signal });
        const text = await response.text();
        if (!response.ok) {
          setState({ phase: "down", detail: `HTTP ${response.status}` });
          return;
        }
        const body = JSON.parse(text) as HealthBody;
        setState({ phase: "ok", body });
      } catch (error) {
        if (controller.signal.aborted) {
          return;
        }
        const detail = error instanceof Error ? error.message : "request failed";
        setState({ phase: "down", detail });
      }
    }

    void load();
    return () => {
      controller.abort();
    };
  }, [probe.url]);

  const tone =
    state.phase === "ok"
      ? "border-emerald-200 bg-emerald-50 text-emerald-900"
      : state.phase === "down"
        ? "border-rose-200 bg-rose-50 text-rose-900"
        : "border-slate-200 bg-white text-slate-700";

  return (
    <article className={`rounded-xl border p-4 shadow-sm ${tone}`}>
      <h2 className="text-base font-semibold">{probe.name}</h2>
      <p className="mt-1 font-mono text-xs opacity-70">{probe.url}</p>
      {state.phase === "loading" ? <p className="mt-3 text-sm">Checking…</p> : null}
      {state.phase === "ok" ? (
        <dl className="mt-3 space-y-1 text-sm">
          <div className="flex justify-between gap-4">
            <dt>status</dt>
            <dd className="font-medium">{state.body.status}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt>service</dt>
            <dd className="font-medium">{state.body.service}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt>timestamp</dt>
            <dd className="font-mono text-xs">{state.body.timestamp}</dd>
          </div>
        </dl>
      ) : null}
      {state.phase === "down" ? <p className="mt-3 text-sm">Unreachable ({state.detail})</p> : null}
    </article>
  );
}

export function App() {
  return (
    <main className="min-h-screen bg-slate-100 text-slate-900">
      <div className="mx-auto max-w-3xl px-6 py-12">
        <p className="text-sm font-medium uppercase tracking-wide text-slate-500">ParikshaHub</p>
        <h1 className="mt-2 text-3xl font-semibold">Platform health</h1>
        <p className="mt-2 max-w-xl text-slate-600">
          Infrastructure skeleton. Each card calls the service health endpoint published on localhost.
        </p>
        <section className="mt-8 grid gap-4 sm:grid-cols-2">
          {services.map((probe) => (
            <ServiceCard key={probe.name} probe={probe} />
          ))}
        </section>
      </div>
    </main>
  );
}
