import Link from "next/link";
const styles = { primary: "bg-mint text-ink hover:bg-[#83efbc]", light: "bg-white text-ink hover:bg-slate-100", ghost: "border border-white/15 bg-white/5 text-white hover:bg-white/10" };
export function ButtonLink({ href, children, variant = "primary" }: { href: string; children: React.ReactNode; variant?: keyof typeof styles }) {
  return <Link className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold transition ${styles[variant]}`} href={href}>{children}</Link>;
}
