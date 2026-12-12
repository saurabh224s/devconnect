import SiteHeader from "../components/site-header";

const projects = [
  { name: "Campus Connect", category: "Community platform", stack: ["Next.js", "TypeScript"], description: "A sample concept for helping students find teammates for academic and personal projects." },
  { name: "Study Buddy AI", category: "Learning assistant", stack: ["Python", "Machine learning"], description: "A sample concept for organizing study goals and learning resources." },
  { name: "Open Source Tracker", category: "Developer productivity", stack: ["React", "Node.js"], description: "A sample concept for keeping track of contributions to open-source projects." },
];

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-[#080d19] text-white">
      <SiteHeader />
      <section className="mx-auto max-w-7xl px-5 py-16 sm:py-20">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-400">Build in public</p>
        <h1 className="mt-3 text-4xl font-black sm:text-5xl">Project showcase</h1>
        <p className="mt-4 max-w-2xl leading-7 text-slate-400">A place to present what you build, the technologies you use and the problems you solve. The cards below are fictional examples for layout demonstration only.</p>
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {projects.map((project, index) => (
            <article key={project.name} className="rounded-2xl border border-white/10 bg-[#101a2b] p-6">
              <div className="flex items-center justify-between"><span className="text-xs font-bold text-cyan-400">SAMPLE PROJECT 0{index + 1}</span><span className="text-xs text-slate-500">{project.category}</span></div>
              <h2 className="mt-6 text-2xl font-bold">{project.name}</h2>
              <p className="mt-3 min-h-20 leading-7 text-slate-400">{project.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">{project.stack.map((item) => <span key={item} className="rounded-full bg-white/5 px-3 py-1 text-xs text-slate-300">{item}</span>)}</div>
            </article>
          ))}
        </div>
        <p className="mt-8 text-sm text-slate-500">Project submission, editing, ownership and GitHub repository linking are planned for a later milestone.</p>
      </section>
    </main>
  );
}
