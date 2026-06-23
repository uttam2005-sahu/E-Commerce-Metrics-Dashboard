import WireframeCard from "../components/WireframeCard";

function Block({ className = "" }) {
  return <div className={`rounded-md bg-slate-200 ${className}`} />;
}

function TinyBar({ width }) {
  return <div className="h-2 rounded-full bg-slate-300" style={{ width }} />;
}

export default function WireframesPage() {
  return (
    <div className="page-shell space-y-6">
      <div>
        <p className="text-sm font-semibold text-teal">Wireframes</p>
        <h1 className="mt-1 text-3xl font-semibold text-ink">Low-fidelity dashboard screens</h1>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-muted">
          Structural wireframes showing how the main CommercePulse screens are organized before visual styling.
        </p>
      </div>

      <section className="grid gap-5 xl:grid-cols-2">
        <WireframeCard title="Main Dashboard">
          <div className="grid gap-3">
            <Block className="h-8 w-2/3" />
            <div className="grid grid-cols-4 gap-2">
              <Block className="h-16" />
              <Block className="h-16" />
              <Block className="h-16" />
              <Block className="h-16" />
            </div>
            <div className="grid grid-cols-[1.4fr_0.8fr] gap-3">
              <Block className="h-44" />
              <Block className="h-44" />
            </div>
            <div className="grid grid-cols-3 gap-2">
              <Block className="h-20" />
              <Block className="h-20" />
              <Block className="h-20" />
            </div>
          </div>
        </WireframeCard>

        <WireframeCard title="Sales Analytics">
          <div className="grid gap-3">
            <Block className="h-8 w-1/2" />
            <div className="grid grid-cols-4 gap-2">
              <Block className="h-14" />
              <Block className="h-14" />
              <Block className="h-14" />
              <Block className="h-14" />
            </div>
            <Block className="h-52" />
            <div className="grid grid-cols-2 gap-3">
              <Block className="h-36" />
              <Block className="h-36" />
            </div>
          </div>
        </WireframeCard>

        <WireframeCard title="Product Analytics">
          <div className="grid gap-3">
            <Block className="h-8 w-3/5" />
            <div className="grid grid-cols-3 gap-3">
              <Block className="h-28" />
              <Block className="h-28" />
              <Block className="h-28" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Block className="h-44" />
              <div className="space-y-2 rounded-md bg-white p-3">
                <TinyBar width="90%" />
                <TinyBar width="72%" />
                <TinyBar width="64%" />
                <TinyBar width="48%" />
                <TinyBar width="40%" />
              </div>
            </div>
          </div>
        </WireframeCard>

        <WireframeCard title="Funnel Analytics">
          <div className="grid gap-3">
            <Block className="h-8 w-1/2" />
            <div className="space-y-3 rounded-md bg-white p-3">
              <TinyBar width="100%" />
              <TinyBar width="78%" />
              <TinyBar width="48%" />
              <TinyBar width="32%" />
              <TinyBar width="18%" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Block className="h-36" />
              <Block className="h-36" />
            </div>
          </div>
        </WireframeCard>

        <WireframeCard title="Marketing Analytics">
          <div className="grid gap-3">
            <Block className="h-8 w-3/5" />
            <div className="grid grid-cols-4 gap-2">
              <Block className="h-14" />
              <Block className="h-14" />
              <Block className="h-14" />
              <Block className="h-14" />
            </div>
            <Block className="h-44" />
            <div className="space-y-2 rounded-md bg-white p-3">
              <TinyBar width="92%" />
              <TinyBar width="84%" />
              <TinyBar width="69%" />
              <TinyBar width="55%" />
            </div>
          </div>
        </WireframeCard>

        <WireframeCard title="Orders Table">
          <div className="grid gap-3">
            <Block className="h-8 w-1/2" />
            <div className="flex gap-2">
              <Block className="h-9 flex-1" />
              <Block className="h-9 w-20" />
              <Block className="h-9 w-20" />
            </div>
            <div className="space-y-2 rounded-md bg-white p-3">
              {Array.from({ length: 7 }).map((_, index) => (
                <div key={index} className="grid grid-cols-5 gap-2">
                  <TinyBar width="90%" />
                  <TinyBar width="80%" />
                  <TinyBar width="70%" />
                  <TinyBar width="75%" />
                  <TinyBar width="55%" />
                </div>
              ))}
            </div>
          </div>
        </WireframeCard>
      </section>
    </div>
  );
}
