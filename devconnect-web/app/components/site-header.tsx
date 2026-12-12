import Link from "next/link";

const links = [
  { href: "/", label: "Home" },
  { href: "/discover", label: "Discover" },
  { href: "/developers", label: "Developers" },
  { href: "/projects", label: "Projects" },
  { href: "/blogs", label: "Blogs" },
];

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-[#080d19]/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-4">
        <Link href="/" className="text-xl font-black tracking-tight text-white">
          Dev<span className="text-cyan-400">Connect</span><span className="text-cyan-400">.</span>
        </Link>
        <nav aria-label="Main navigation" className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-300 sm:gap-6">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="transition hover:text-cyan-300">
              {link.label}
            </Link>
          ))}
          <Link href="/login" className="rounded-full bg-cyan-400 px-4 py-2 font-bold text-slate-950 transition hover:bg-cyan-300">
            Sign in
          </Link>
        </nav>
      </div>
    </header>
  );
}
