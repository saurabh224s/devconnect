import Link from "next/link";
import SiteHeader from "../components/site-header";

const people = [
  { initials: "AS", name: "Alex Sharma", role: "Full-stack developer", skills: ["React", "Node.js", "TypeScript"], note: "Illustrative sample profile" },
  { initials: "PK", name: "Priya Kumar", role: "AI & machine learning", skills: ["Python", "TensorFlow", "SQL"], note: "Illustrative sample profile" },
  { initials: "RM", name: "Rahul Mehta", role: "Frontend developer", skills: ["Next.js", "UI/UX", "CSS"], note: "Illustrative sample profile" },
];

export default function DiscoverPage() {
  return (
    <main className="min-h-screen bg-[#080d19] text-white">
      <SiteHeader />
      <section className="mx-auto max-w-7xl px-5 py-16 sm:py-20">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-400">Explore the community</p>
        <h1 className="mt-3 text-4xl font-black sm:text-5xl">Discover developers</h1>
        <p className="mt-4 max-w-2xl leading-7 text-slate-400">Find people to learn with, build with and exchange ideas. These sample cards demonstrate the planned experience; they are not registered users or real recommendations.</p>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {people.map((person) => (
            <article key={person.initials} className="rounded-2xl border border-white/10 bg-[#101a2b] p-6">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-cyan-400/15 font-bold text-cyan-300">{person.initials}</div>
                <div><h2 className="font-bold">{person.name}</h2><p className="text-sm text-slate-400">{person.role}</p></div>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">{person.skills.map((skill) => <span key={skill} className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-300">{skill}</span>)}</div>
              <p className="mt-5 text-xs text-slate-500">{person.note}</p>
            </article>
          ))}
        </div>
        <p className="mt-8 text-sm text-slate-500">Developer search, filters and explainable match scores will be connected after profiles and the database are implemented.</p>
      </section>
    </main>
  );
}
