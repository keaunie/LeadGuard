"use client";
import { useState } from "react";
import Link from "next/link";
import { Brand } from "./brand";
import { Icon } from "./icons";

const nav = [{ label: "Overview", icon: "grid" as const }, { label: "Leads", icon: "users" as const }, { label: "Pipeline", icon: "chart" as const }];
export function DashboardShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return <div className="min-h-screen bg-[#f6f7f8] lg:grid lg:grid-cols-[252px_1fr]">
    {open && <button aria-label="Close menu" className="fixed inset-0 z-30 bg-ink/40 lg:hidden" onClick={() => setOpen(false)} />}
    <aside className={`fixed inset-y-0 left-0 z-40 flex w-[252px] flex-col bg-ink px-4 py-6 text-white transition-transform lg:sticky lg:top-0 lg:h-screen ${open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}><div className="px-2"><Brand theme="dark" /></div><nav className="mt-10 space-y-1">{nav.map((item, index) => <Link className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${index === 0 ? "bg-white/10 text-white" : "text-slate-400 hover:bg-white/5 hover:text-white"}`} href="/dashboard" key={item.label}><Icon name={item.icon} />{item.label}</Link>)}</nav><div className="mt-auto"><Link className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-400 hover:bg-white/5 hover:text-white" href="/dashboard"><Icon name="settings" />Settings</Link><div className="mt-4 flex items-center gap-3 border-t border-white/10 px-3 pt-5"><span className="grid size-9 place-items-center rounded-full bg-mint text-xs font-bold text-ink">AM</span><div className="min-w-0"><p className="truncate text-sm font-semibold">Alex Morgan</p><p className="truncate text-xs text-slate-500">Summit Renovations</p></div></div></div></aside>
    <div className="min-w-0"><header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-slate-200 bg-white/90 px-4 backdrop-blur sm:px-8"><div className="flex items-center gap-3"><button aria-label="Open menu" className="grid size-9 place-items-center rounded-lg border border-slate-200 lg:hidden" onClick={() => setOpen(true)}><Icon name="menu" /></button><div className="hidden items-center gap-2 rounded-lg bg-slate-100 px-3 py-2 text-slate-400 sm:flex"><Icon className="size-4" name="search" /><span className="text-xs">Search leads...</span><kbd className="ml-8 text-[10px]">⌘ K</kbd></div></div><button className="rounded-xl bg-ink px-4 py-2.5 text-xs font-bold text-white">+ Add lead</button></header><main className="p-4 sm:p-8 lg:p-10">{children}</main></div>
  </div>;
}
