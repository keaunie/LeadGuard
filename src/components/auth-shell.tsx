import Link from "next/link";
import { Brand } from "./brand";

export function AuthShell({ mode }: { mode: "login" | "signup" }) {
  const signup = mode === "signup";
  return (
    <main className="grid min-h-screen bg-white lg:grid-cols-[.8fr_1.2fr]">
      <section className="flex flex-col px-5 py-6 sm:px-10 lg:px-14">
        <Brand />
        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-14">
          <p className="mb-3 text-xs font-bold uppercase tracking-[.18em] text-emerald-600">{signup ? "Create your workspace" : "Welcome back"}</p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{signup ? "Start protecting your leads" : "Log in to LeadGuard"}</h1>
          <p className="mt-3 text-sm leading-6 text-slate-500">{signup ? "Get a clear view of every opportunity. No credit card required." : "Pick up where you left off and keep every opportunity moving."}</p>
          <form className="mt-8 space-y-5">
            {signup && <Field label="Full name" name="name" placeholder="Alex Morgan" type="text" />}
            <Field label="Email address" name="email" placeholder="you@company.com" type="email" />
            <div><div className="mb-2 flex items-center justify-between"><label className="text-sm font-semibold" htmlFor="password">Password</label>{!signup && <span className="text-xs font-semibold text-emerald-700">Forgot password?</span>}</div><input className="h-12 w-full rounded-xl border border-slate-200 px-4 text-sm placeholder:text-slate-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100" id="password" name="password" placeholder="At least 8 characters" type="password" /></div>
            <button className="h-12 w-full rounded-xl bg-ink px-5 text-sm font-bold text-white transition hover:bg-[#21332e]" type="button">{signup ? "Create account" : "Log in"}</button>
          </form>
          <p className="mt-7 text-center text-sm text-slate-500">{signup ? "Already have an account?" : "New to LeadGuard?"} <Link className="font-bold text-ink hover:underline" href={signup ? "/login" : "/signup"}>{signup ? "Log in" : "Create an account"}</Link></p>
        </div>
      </section>
      <aside className="relative hidden overflow-hidden bg-ink p-12 text-white lg:flex lg:flex-col lg:justify-end">
        <div className="absolute right-[-15%] top-[-10%] size-[32rem] rounded-full border border-mint/15" /><div className="absolute right-[-4%] top-[3%] size-[22rem] rounded-full border border-mint/20" />
        <div className="relative max-w-lg"><span className="text-6xl leading-none text-mint">“</span><blockquote className="mt-1 text-3xl font-medium leading-tight tracking-tight">The best lead system is the one your whole team actually checks.</blockquote><p className="mt-6 text-sm text-slate-400">LeadGuard keeps the next action obvious.</p></div>
      </aside>
    </main>
  );
}

function Field({ label, ...props }: { label: string; name: string; placeholder: string; type: string }) {
  return <div><label className="mb-2 block text-sm font-semibold" htmlFor={props.name}>{label}</label><input className="h-12 w-full rounded-xl border border-slate-200 px-4 text-sm placeholder:text-slate-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100" id={props.name} {...props} /></div>;
}
