import Link from "next/link";
import SiteHeader from "../components/site-header";

const skills = ["Frontend development", "Backend development", "AI & machine learning", "Mobile development", "Cloud & DevOps", "Cybersecurity"];

export default function DevelopersPage() {
  return (
    <main className="min-h-screen bg-[#080d19] text-white">
      <SiteHeader />
      <section className="mx-auto max-w-5xl px-5 py-16 sm:py-20">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-400">People and skills</p>
        <h1 className="mt-3 text-4xl font-black sm:text-5xl">Developer directory</h1>
        <p className="mt-4 max-w-2xl leading-7 text-slate-400">A future searchable directory for developers in the DevConnect community. Choose an area to preview the kinds of profiles this section will help organize.</p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {skills.map((skill, index) => (
            <div key={skill} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
              <span className="text-sm font-bold text-cyan-400">0{index + 1}</span>
              <h2 className="mt-3 text-lg font-bold">{skill}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-400">Profiles, skills and collaboration interests will appear here when account and profile features are connected.</p>
            </div>
          ))}
        </div>
        <Link href="/discover" className="mt-8 inline-flex rounded-xl bg-cyan-400 px-5 py-3 font-bold text-slate-950 hover:bg-cyan-300">Explore sample profiles →</Link>
      </section>
    </main>
  );
}
