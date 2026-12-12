import Link from "next/link";
import SiteHeader from "../components/site-header";

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-[#080d19] text-white">
      <SiteHeader />
      <section className="mx-auto flex max-w-3xl px-5 py-20 sm:py-28">
        <div className="w-full rounded-3xl border border-white/10 bg-[#101a2b] p-7 text-center sm:p-12">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-400/10 text-2xl font-black text-cyan-300">D.</div>
          <p className="mt-7 text-xs font-bold uppercase tracking-[0.2em] text-cyan-400">Your developer identity</p>
          <h1 className="mt-3 text-3xl font-black sm:text-4xl">Sign-in is coming in a later milestone</h1>
          <p className="mx-auto mt-5 max-w-xl leading-7 text-slate-400">This page is currently an honest placeholder. We have not connected an authentication provider yet, so there is no working account creation or sign-in form. Next we will configure secure authentication before collecting passwords or personal information.</p>
          <Link href="/discover" className="mt-8 inline-flex rounded-xl bg-cyan-400 px-6 py-3 font-bold text-slate-950 hover:bg-cyan-300">Explore the preview →</Link>
        </div>
      </section>
    </main>
  );
}
