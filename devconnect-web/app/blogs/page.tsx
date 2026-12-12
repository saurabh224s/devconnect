import SiteHeader from "../components/site-header";

const articles = [
  { category: "Web development", title: "Understanding the App Router in Next.js", summary: "A beginner-friendly introduction to routes, pages and shared layouts.", read: "Learning preview" },
  { category: "Developer growth", title: "How to write a useful project README", summary: "A practical outline for explaining a project's purpose, setup and usage.", read: "Learning preview" },
  { category: "Open source", title: "Your first contribution to an open-source project", summary: "The basic journey from finding an issue to opening a pull request.", read: "Learning preview" },
];

export default function BlogsPage() {
  return (
    <main className="min-h-screen bg-[#080d19] text-white">
      <SiteHeader />
      <section className="mx-auto max-w-5xl px-5 py-16 sm:py-20">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-400">Share what you learn</p>
        <h1 className="mt-3 text-4xl font-black sm:text-5xl">Technical community</h1>
        <p className="mt-4 max-w-2xl leading-7 text-slate-400">A future home for developer articles, tutorials and lessons learned. These example article cards are editorial placeholders, not published user posts.</p>
        <div className="mt-10 space-y-4">
          {articles.map((article) => (
            <article key={article.title} className="rounded-2xl border border-white/10 bg-[#101a2b] p-6 sm:p-8">
              <p className="text-xs font-bold uppercase tracking-wider text-cyan-400">{article.category}</p>
              <h2 className="mt-3 text-xl font-bold sm:text-2xl">{article.title}</h2>
              <p className="mt-3 leading-7 text-slate-400">{article.summary}</p>
              <p className="mt-5 text-xs text-slate-500">{article.read}</p>
            </article>
          ))}
        </div>
        <p className="mt-8 text-sm text-slate-500">Writing, drafts, publishing, comments and likes will be added after authentication and database setup.</p>
      </section>
    </main>
  );
}
