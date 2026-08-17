import Link from "next/link";

export function Brand({ theme = "light" }: { theme?: "light" | "dark" }) {
  return <Link className={`inline-flex items-center gap-2.5 text-lg font-bold tracking-tight ${theme === "dark" ? "text-white" : "text-ink"}`} href="/"><span className="relative grid size-8 place-items-center rounded-xl bg-mint text-ink shadow-sm"><span className="h-3.5 w-2.5 rounded-sm border-2 border-current border-t-0" /><span className="absolute top-1.5 h-2 w-3 rounded-t-full border-2 border-b-0 border-current" /></span>LeadGuard</Link>;
}
