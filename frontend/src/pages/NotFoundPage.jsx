import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function NotFoundPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f5f7fb] px-5">
      <section className="max-w-md rounded-lg border border-line bg-white p-8 text-center shadow-soft">
        <p className="text-sm font-semibold text-teal">404</p>
        <h1 className="mt-2 text-3xl font-semibold text-ink">Page not found</h1>
        <p className="mt-3 text-sm leading-6 text-muted">The page you opened does not exist in this CommercePulse prototype.</p>
        <Link
          to="/dashboard"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-teal px-4 py-2 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Go to dashboard
        </Link>
      </section>
    </main>
  );
}
