import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, BarChart3, LogIn } from "lucide-react";
import { authApi } from "../api/api";
import LoadingSpinner from "../components/LoadingSpinner";

export default function LoginPage() {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [email, setEmail] = useState("analyst@commercepulse.com");
  const [password, setPassword] = useState("demo123");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    authApi
      .demoUsers()
      .then((response) => setUsers(response.data.users))
      .catch(() => setError("Start the backend server, then refresh this page."))
      .finally(() => setLoading(false));
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      const response = await authApi.login({ email, password });
      localStorage.setItem("commercepulse-user", JSON.stringify(response.data.user));
      navigate("/dashboard");
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to log in.");
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) {
    return <LoadingSpinner label="Loading demo accounts" />;
  }

  return (
    <main className="min-h-screen bg-[#f5f7fb] px-5 py-8">
      <div className="mx-auto max-w-5xl">
        <Link to="/" className="inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-ink">
          <ArrowLeft className="h-4 w-4" />
          Back
        </Link>
        <div className="mt-8 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <section>
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-teal text-white">
              <BarChart3 className="h-6 w-6" />
            </div>
            <h1 className="mt-6 text-3xl font-semibold text-ink">Demo login</h1>
            <p className="mt-3 max-w-md leading-7 text-muted">
              Choose any role to explore the same analytics system from a business analyst, product manager, or admin perspective.
            </p>
            <div className="mt-6 grid gap-3">
              {users.map((user) => (
                <button
                  key={user.id}
                  type="button"
                  onClick={() => {
                    setEmail(user.email);
                    setPassword("demo123");
                  }}
                  className={`rounded-lg border p-4 text-left transition ${
                    email === user.email ? "border-teal bg-teal/10" : "border-line bg-white hover:bg-slate-50"
                  }`}
                >
                  <p className="font-semibold text-ink">{user.name}</p>
                  <p className="text-sm text-muted">{user.role}</p>
                  <p className="mt-1 text-xs text-muted">{user.email}</p>
                </button>
              ))}
            </div>
          </section>

          <form onSubmit={handleSubmit} className="rounded-lg border border-line bg-white p-6 shadow-soft">
            <h2 className="text-xl font-semibold text-ink">Sign in to CommercePulse</h2>
            <div className="mt-6 space-y-4">
              <label className="block">
                <span className="text-sm font-medium text-ink">Email</span>
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="mt-2 w-full rounded-lg border border-line px-3 py-3 text-sm outline-none focus:border-teal"
                />
              </label>
              <label className="block">
                <span className="text-sm font-medium text-ink">Password</span>
                <input
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className="mt-2 w-full rounded-lg border border-line px-3 py-3 text-sm outline-none focus:border-teal"
                />
              </label>
            </div>
            {error ? <p className="mt-4 rounded-lg bg-rose/10 px-3 py-2 text-sm font-medium text-rose">{error}</p> : null}
            <button
              type="submit"
              disabled={submitting}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-teal px-4 py-3 text-sm font-semibold text-white hover:bg-teal/90 disabled:cursor-not-allowed disabled:opacity-70"
            >
              <LogIn className="h-4 w-4" />
              {submitting ? "Signing in" : "Sign in"}
            </button>
            <p className="mt-4 text-sm text-muted">All demo accounts use password: demo123</p>
          </form>
        </div>
      </div>
    </main>
  );
}
