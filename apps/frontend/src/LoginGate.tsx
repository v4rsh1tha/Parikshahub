import { useEffect, useState, type ReactNode } from "react";

const isLocal = ["localhost","127.0.0.1"].includes(window.location.hostname);
const AUTH_API = isLocal ? "http://localhost:3001" : "https://parikshahub-application.onrender.com";

interface AuthUser {
  id?: string;
  sub?: string;
  email: string;
  name: string;
  role: "ADMIN" | "CANDIDATE";
}

export function LoginGate({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [checking, setChecking] = useState(true);
  const [mode, setMode] = useState<"login" | "register">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("admin@parikshahub.local");
  const [password, setPassword] = useState("admin123");
  const [error, setError] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("ph_token");
    if (!token) {
      setChecking(false);
      return;
    }
    fetch(`${AUTH_API}/auth/me`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((data: { user: AuthUser }) => setUser(data.user))
      .catch(() => localStorage.removeItem("ph_token"))
      .finally(() => setChecking(false));
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    try {
      const endpoint = mode === "login" ? "/auth/login" : "/auth/register";
      const body = mode === "login" ? { email, password } : { name, email, password };
      const res = await fetch(`${AUTH_API}${endpoint}`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = (await res.json()) as { token?: string; user?: AuthUser; error?: string };
      if (!res.ok || !data.token || !data.user) {
        throw new Error(data.error || "Authentication failed");
      }
      localStorage.setItem("ph_token", data.token);
      setUser(data.user);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Authentication failed");
    }
  }

  function handleLogout() {
    localStorage.removeItem("ph_token");
    setUser(null);
  }

  if (checking) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-100 text-sm text-slate-600">
        Checking sessionï¿½
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4">
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-md space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">ParikshaHub</p>
            <h1 className="mt-1 text-2xl font-bold text-slate-900">
              {mode === "login" ? "Sign in to Console" : "Create Candidate Account"}
            </h1>
          </div>

          {error ? (
            <div className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-800">
              {error}
            </div>
          ) : null}

          {mode === "register" ? (
            <div>
              <label className="block text-xs font-medium text-slate-600">Full Name</label>
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Varshitha Chanda"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
          ) : null}

          <div>
            <label className="block text-xs font-medium text-slate-600">Email</label>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600">Password</label>
            <input
              required
              type="password"
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-indigo-700"
          >
            {mode === "login" ? "Sign In" : "Register"}
          </button>

          <div className="flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500">
            <span>Demo admin: admin@parikshahub.local / admin123</span>
            <button
              type="button"
              onClick={() => {
                setMode(mode === "login" ? "register" : "login");
                setError("");
              }}
              className="font-medium text-indigo-600 hover:underline"
            >
              {mode === "login" ? "Register" : "Back to Login"}
            </button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div>
      <div className="bg-slate-900 px-6 py-2 text-xs text-slate-200">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <span>
            Signed in as <strong>{user.name}</strong> ({user.email}) ï¿½{" "}
            <span className="rounded bg-indigo-500/30 px-1.5 py-0.5 font-mono text-[11px] text-indigo-200">
              {user.role}
            </span>
          </span>
          <button
            type="button"
            onClick={handleLogout}
            className="rounded border border-slate-600 px-2.5 py-0.5 hover:bg-slate-800"
          >
            Sign Out
          </button>
        </div>
      </div>
      {children}
    </div>
  );
}

