"use client";

import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#0F172A]">

      {/* Background Glow */}
      <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-[#6366F1]/20 blur-[140px]" />
      <div className="absolute bottom-0 right-0 h-[420px] w-[420px] rounded-full bg-[#8B5CF6]/20 blur-[160px]" />

      <div className="relative mx-auto flex min-h-screen max-w-7xl items-center px-6">

        <div className="grid items-center gap-14 lg:grid-cols-2">

         {/* LEFT */}
<div className="relative z-10">

  <span className="inline-flex items-center rounded-full border border-[#6366F1]/40 bg-[#1E293B]/60 px-5 py-2 text-sm font-medium text-[#8B5CF6] backdrop-blur-xl">
    ✨ Creative Digital Agency
  </span>

  <h1 className="mt-8 text-5xl font-black leading-[0.95] tracking-tight text-white md:text-7xl xl:text-8xl">
    We Build
    <br />

    <span className="bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-[#06B6D4] bg-clip-text text-transparent">
      Beautiful
    </span>

    <br />

    Digital
    <br />

    Experiences.
  </h1>

  <p className="mt-8 max-w-xl text-xl leading-9 text-[#94A3B8]">
    We create stunning websites, premium UI/UX designs and modern digital
    experiences that help startups and businesses grow faster.
  </p>

  <div className="mt-10 flex flex-wrap gap-5">

    <a
      href="#services"
      className="group flex items-center gap-3 rounded-2xl bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] px-8 py-4 font-semibold text-white shadow-[0_20px_60px_rgba(99,102,241,.45)] transition duration-300 hover:scale-105"
    >
      Get Started

      <ArrowRight
        size={18}
        className="transition group-hover:translate-x-1"
      />
    </a>

    <a
      href="#portfolio"
      className="rounded-2xl border border-[#334155] bg-[#1E293B]/60 px-8 py-4 font-semibold text-white backdrop-blur-xl transition hover:border-[#6366F1] hover:bg-[#1E293B]"
    >
      Our Work
    </a>

  </div>

  <div className="mt-16 grid grid-cols-3 gap-5">

    <div className="rounded-2xl border border-[#334155] bg-[#1E293B]/70 p-6 backdrop-blur-xl">
      <h2 className="text-4xl font-bold text-white">
        120+
      </h2>
      <p className="mt-2 text-[#94A3B8]">
        Projects
      </p>
    </div>

    <div className="rounded-2xl border border-[#334155] bg-[#1E293B]/70 p-6 backdrop-blur-xl">
      <h2 className="text-4xl font-bold text-white">
        80+
      </h2>
      <p className="mt-2 text-[#94A3B8]">
        Clients
      </p>
    </div>

    <div className="rounded-2xl border border-[#334155] bg-[#1E293B]/70 p-6 backdrop-blur-xl">
      <h2 className="text-4xl font-bold text-white">
        5+
      </h2>
      <p className="mt-2 text-[#94A3B8]">
        Years
      </p>
    </div>

  </div>

</div>

{/* RIGHT */}
<div className="relative hidden lg:flex items-center justify-center">

  {/* Purple Glow */}
  <div className="absolute h-[550px] w-[550px] rounded-full bg-[#6366F1]/20 blur-[120px]" />

  {/* Blue Glow */}
  <div className="absolute h-[420px] w-[420px] rounded-full bg-[#06B6D4]/20 blur-[120px]" />

  {/* Glass Background */}
  <div className="absolute h-[600px] w-[600px] rounded-full bg-white/5 backdrop-blur-3xl" />

  {/* Hero Image */}
  <img
    src="/hero.jpg"
    alt="Creative Agency"
    className="relative z-10 w-[650px] xl:w-[720px] object-contain drop-shadow-[0_40px_80px_rgba(99,102,241,0.45)] animate-float"
  />
  </div>

</div>
</div>
    </section>
  );
}