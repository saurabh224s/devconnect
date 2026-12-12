
const features = [
  {
    number: "01",
    title: "Developer profiles",
    description:
      "Showcase your skills, experience, interests and technical journey in one professional profile.",
  },
  {
    number: "02",
    title: "Smart connections",
    description:
      "Discover developers with complementary skills and shared interests. Matching will be explainable.",
  },
  {
    number: "03",
    title: "Project showcase",
    description:
      "Present your projects, technologies and achievements in a dedicated developer portfolio.",
  },
  {
    number: "04",
    title: "Technical community",
    description:
      "Share ideas, publish technical articles and learn from other developers.",
  },
];

const developers = [
  {
    initials: "AS",
    name: "Alex Sharma",
    role: "Full-stack Developer",
    skills: ["React", "Node.js", "TypeScript"],
    match: "Sample profile",
  },
  {
    initials: "PK",
    name: "Priya Kumar",
    role: "AI & Machine Learning",
    skills: ["Python", "TensorFlow", "SQL"],
    match: "Sample profile",
  },
  {
    initials: "RM",
    name: "Rahul Mehta",
    role: "Frontend Developer",
    skills: ["Next.js", "UI/UX", "CSS"],
    match: "Sample profile",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#080d19] text-white">
      <nav className="sticky top-0 z-10 border-b border-white/10 bg-[#080d19]/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5">
          <a href="#" className="text-2xl font-black tracking-tight">
            Dev<span className="text-cyan-400">Connect</span>
            <span className="text-cyan-400">.</span>
          </a>

          <div className="hidden items-center gap-8 text-sm text-slate-300 md:flex">
            <a href="#features" className="hover:text-cyan-400">Features</a>
            <a href="#discover" className="hover:text-cyan-400">Discover</a>
            <a href="#about" className="hover:text-cyan-400">About</a>
          </div>

          <a
            href="#discover"
            className="rounded-full bg-cyan-400 px-5 py-2.5 text-sm font-bold text-slate-950 hover:bg-cyan-300"
          >
            Explore
          </a>
        </div>
      </nav>

      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -right-32 -top-24 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="pointer-events-none absolute -left-32 top-64 h-80 w-80 rounded-full bg-blue-600/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-24 md:grid-cols-2 md:py-32">
          <div>
            <div className="mb-7 inline-flex rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-xs font-semibold tracking-wide text-cyan-300">
              YOUR DEVELOPER COMMUNITY STARTS HERE
            </div>

            <h1 className="text-5xl font-black leading-tight tracking-tight sm:text-6xl lg:text-7xl">
              Build your
              <span className="block text-cyan-400">network.</span>
              Grow together.
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-400">
              A community where developers showcase their work, share
              knowledge, discover opportunities and connect through
              technology.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#discover"
                className="rounded-xl bg-cyan-400 px-7 py-4 font-bold text-slate-950 transition hover:bg-cyan-300"
              >
                Discover developers →
              </a>
              <a
                href="#features"
                className="rounded-xl border border-white/20 px-7 py-4 font-semibold text-white hover:bg-white/5"
              >
                Explore features
              </a>
            </div>

            <p className="mt-7 text-sm text-slate-500">
              Connect • Collaborate • Create
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 shadow-2xl shadow-cyan-950/30 sm:p-8">
            <div className="flex items-center justify-between border-b border-white/10 pb-5">
              <div>
                <p className="text-sm text-slate-400">Community preview</p>
                <h2 className="mt-1 text-xl font-bold">Meet developers</h2>
              </div>
              <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs text-emerald-300">
                Preview
              </span>
            </div>

            <div className="mt-5 space-y-4">
              {developers.map((developer) => (
                <div
                  key={developer.initials}
                  className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#101a2b] p-4"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-cyan-400/15 font-bold text-cyan-300">
                    {developer.initials}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold">{developer.name}</h3>
                    <p className="text-sm text-slate-400">{developer.role}</p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {developer.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md bg-white/5 px-2 py-1 text-xs text-slate-300"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-5 text-center text-xs text-slate-500">
              Illustrative sample profiles — not real users or AI matches.
            </p>
          </div>
        </div>
      </section>

      <section id="features" className="border-t border-white/10 bg-[#0c1423]">
        <div className="mx-auto max-w-7xl px-5 py-24">
          <p className="text-sm font-bold uppercase tracking-widest text-cyan-400">
            What makes us different
          </p>
          <h2 className="mt-4 max-w-2xl text-3xl font-black sm:text-4xl">
            Everything a developer needs to grow.
          </h2>
          <p className="mt-5 max-w-2xl leading-7 text-slate-400">
            One connected space for your professional identity,
            technical work and developer community.
          </p>

          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {features.map((feature) => (
              <article
                key={feature.number}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-7 transition hover:border-cyan-400/40"
              >
                <span className="text-sm font-bold text-cyan-400">
                  {feature.number}
                </span>
                <h3 className="mt-5 text-xl font-bold">{feature.title}</h3>
                <p className="mt-3 leading-7 text-slate-400">
                  {feature.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="discover" className="mx-auto max-w-7xl px-5 py-24">
        <div className="rounded-3xl border border-cyan-400/20 bg-gradient-to-br from-cyan-400/10 to-blue-500/5 p-8 text-center sm:p-14">
          <p className="text-sm font-bold uppercase tracking-widest text-cyan-300">
            Your journey begins
          </p>
          <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-black sm:text-5xl">
            Great developers grow together.
          </h2>
          <p className="mx-auto mt-5 max-w-xl leading-7 text-slate-400">
            Build your identity, discover collaborators and become part
            of a community that shares your passion for technology.
          </p>
          <a
            href="#features"
            className="mt-8 inline-block rounded-xl bg-cyan-400 px-7 py-4 font-bold text-slate-950 hover:bg-cyan-300"
          >
            Explore DevConnect
          </a>
        </div>
      </section>

      <footer id="about" className="border-t border-white/10 px-5 py-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 text-sm text-slate-500 sm:flex-row">
          <p>© 2026 DevConnect. Built for developers.</p>
          <p>Connect. Collaborate. Create.</p>
        </div>
      </footer>
    </main>
  );
}
