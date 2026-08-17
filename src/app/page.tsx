import Link from "next/link";
import { Brand } from "@/components/brand";
import { ButtonLink } from "@/components/button-link";

const benefits = ["Keep every inquiry in one place", "Know which leads need attention", "Build a follow-up habit that converts"];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-ink text-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-6 sm:px-8 lg:px-12">
        <Brand theme="dark" />
        <div className="flex items-center gap-3"><Link className="hidden text-sm font-semibold text-slate-300 hover:text-white sm:block" href="/login">Log in</Link><ButtonLink href="/signup" variant="light">Start free</ButtonLink></div>
      </nav>
      <section className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 pb-20 pt-16 sm:px-8 sm:pt-24 lg:grid-cols-[1.05fr_.95fr] lg:px-12 lg:pb-28">
        <div className="relative z-10 max-w-2xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-mint"><span className="size-1.5 rounded-full bg-mint" />Built for small teams that move fast</div>
          <h1 className="text-balance text-5xl font-semibold leading-[1.02] tracking-[-0.045em] sm:text-6xl lg:text-7xl">Never let a good lead go quiet.</h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300 sm:text-xl">LeadGuard gives your team a clear view of every inquiry, every next step, and every opportunity at risk.</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row"><ButtonLink href="/signup">Create your workspace <span aria-hidden>→</span></ButtonLink><ButtonLink href="/dashboard" variant="ghost">View dashboard</ButtonLink></div>
          <ul className="mt-10 grid gap-3 text-sm text-slate-300 sm:grid-cols-3">{benefits.map((benefit) => <li className="flex items-start gap-2" key={benefit}><span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-mint/15 text-xs text-mint">✓</span>{benefit}</li>)}</ul>
        </div>
        <div className="relative lg:pl-8">
          <div className="absolute -inset-16 bg-[radial-gradient(circle,rgba(103,232,172,.18),transparent_65%)]" />
          <div className="relative rotate-1 rounded-[2rem] border border-white/10 bg-white/8 p-3 shadow-2xl shadow-black/30 backdrop-blur"><div className="overflow-hidden rounded-[1.35rem] bg-[#f5f7f8] p-5 text-ink sm:p-7">
            <div className="flex items-center justify-between"><div><p className="text-xs font-semibold uppercase tracking-[.16em] text-slate-400">Today</p><p className="mt-1 text-xl font-semibold">Lead overview</p></div><span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">Live</span></div>
            <div className="mt-7 grid grid-cols-2 gap-3"><Metric label="Open leads" value="24" note="+4 this week" /><Metric label="At risk" value="6" note="$31.4k value" alert /></div>
            <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-4"><div className="mb-4 flex items-center justify-between"><p className="text-sm font-semibold">Needs your attention</p><span className="text-xs text-slate-400">3 leads</span></div>
              {["Sarah Johnson", "Michael Cruz", "Amanda Lee"].map((name, index) => <div className="flex items-center gap-3 border-t border-slate-100 py-3 first:border-0 first:pt-0 last:pb-0" key={name}><span className="grid size-9 place-items-center rounded-full bg-slate-100 text-xs font-bold text-slate-600">{name.split(" ").map((part) => part[0]).join("")}</span><div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold">{name}</p><p className="text-xs text-slate-400">No reply in {index + 2} days</p></div><span className="text-xs font-semibold text-coral">Follow up</span></div>)}
            </div>
          </div></div>
        </div>
      </section>
    </main>
  );
}

function Metric({ label, value, note, alert = false }: { label: string; value: string; note: string; alert?: boolean }) {
  return <div className="rounded-2xl border border-slate-200 bg-white p-4"><p className="text-xs text-slate-500">{label}</p><p className="mt-2 text-3xl font-semibold">{value}</p><p className={`mt-1 text-xs font-medium ${alert ? "text-coral" : "text-emerald-600"}`}>{note}</p></div>;
}
