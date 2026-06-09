import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Globe2,
  Leaf,
  Mail,
  MapPin,
  Phone,
  Sprout,
} from "lucide-react";

export default function AgriculturalDMRVLandingPage() {
  return (
    <main className="min-h-screen bg-[#fafaf8] text-slate-900">
      <nav className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-purple-100 text-purple-700 shadow-sm">
              <Globe2 className="h-5 w-5" />
            </div>
            <div>
              <div className="text-base font-semibold tracking-tight text-slate-950">
                Emertech Innovations
              </div>
              <div className="text-xs font-medium uppercase tracking-[0.18em] text-slate-500">
                Agricultural dMRV
              </div>
            </div>
          </div>

          <div className="hidden items-center gap-8 md:flex">
            <a
              href="#overview"
              className="text-sm font-medium text-slate-600 transition-colors hover:text-purple-700"
            >
              Overview
            </a>
            <a
              href="#features"
              className="text-sm font-medium text-slate-600 transition-colors hover:text-purple-700"
            >
              Features
            </a>
            <a
              href="#use-cases"
              className="text-sm font-medium text-slate-600 transition-colors hover:text-purple-700"
            >
              Use Cases
            </a>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-full bg-purple-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-600/25 transition-all hover:-translate-y-0.5 hover:bg-purple-700"
          >
            Get in Touch
          </a>
        </div>
      </nav>

      <section id="overview" className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,_rgba(168,85,247,0.12),_transparent_36%),radial-gradient(circle_at_bottom_right,_rgba(216,180,254,0.18),_transparent_34%)]" />
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-20">
          <div className="flex flex-col justify-center">
            <span className="mb-5 inline-flex w-fit items-center rounded-full border border-purple-200 bg-purple-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-purple-700">
              Sector: Agriculture
            </span>

            <h1 className="max-w-2xl text-4xl font-semibold tracking-tight text-purple-900 sm:text-5xl lg:text-6xl">
              Verify Agricultural Impact with Precision Data.
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              Emertech&apos;s dMRV platform brings end-to-end transparency to
              farm-level data, carbon sequestration, and farmer livelihoods,
              helping CSR teams, NGOs, and agricultural project owners report
              outcomes with confidence and clarity.
            </p>

            <div className="mt-8 space-y-4">
              {[
                "Soil Carbon Tracking",
                "Supply Chain Traceability",
                "Verified Impact Claims",
                "Farmer Livelihood Monitoring",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-purple-600" />
                  <span className="text-sm font-medium text-slate-700 sm:text-base">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full bg-purple-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-600/25 transition-all hover:-translate-y-0.5 hover:bg-purple-700"
              >
                Request Demo <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#features"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition-all hover:-translate-y-0.5 hover:border-purple-300 hover:text-purple-700"
              >
                Explore Features
              </a>
            </div>
          </div>

          <div id="contact" className="flex items-center justify-center">
            <div className="w-full max-w-xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_24px_70px_-30px_rgba(15,23,42,0.28)]">
              <div className="bg-purple-900 px-6 py-6 text-white">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-purple-200">
                  Contact Form
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight">
                  Get in touch with our Agri-Team
                </h2>
                <p className="mt-2 max-w-lg text-sm leading-6 text-purple-100">
                  Share your project scope and we&apos;ll tailor a demonstration
                  for your agricultural monitoring and verification goals.
                </p>
              </div>

              <form className="space-y-5 p-6 sm:p-8">
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-2 block text-sm font-medium text-slate-700">
                      Full Name
                    </span>
                    <input
                      type="text"
                      placeholder="Your name"
                      className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-purple-400 focus:bg-white focus:ring-4 focus:ring-purple-100"
                    />
                  </label>

                  <label className="block">
                    <span className="mb-2 block text-sm font-medium text-slate-700">
                      Company
                    </span>
                    <input
                      type="text"
                      placeholder="Organization name"
                      className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-purple-400 focus:bg-white focus:ring-4 focus:ring-purple-100"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-slate-700">
                    Work Email
                  </span>
                  <input
                    type="email"
                    placeholder="name@company.com"
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-purple-400 focus:bg-white focus:ring-4 focus:ring-purple-100"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-slate-700">
                    Tell us about your project scale (hectares/farmers)
                  </span>
                  <textarea
                    rows="5"
                    placeholder="Example: 12,000 hectares across 4 districts and 8,500 farmers"
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-purple-400 focus:bg-white focus:ring-4 focus:ring-purple-100"
                  />
                </label>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center rounded-2xl bg-purple-600 px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-purple-600/25 transition-all hover:-translate-y-0.5 hover:bg-purple-700"
                >
                  Request Demo
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-purple-900/10 bg-purple-900 text-white">
        <div className="mx-auto grid max-w-7xl gap-4 px-4 py-8 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
          {[
            { icon: Leaf, value: "10,000+", label: "Hectares Monitored" },
            { icon: Sprout, value: "Verified", label: "Soil Carbon Outcomes" },
            { icon: BarChart3, value: "Live", label: "Farmer Income Tracking" },
            { icon: MapPin, value: "Multi-site", label: "Project Coverage" },
          ].map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className="flex items-center gap-4 rounded-3xl border border-white/10 bg-white/5 px-5 py-5 shadow-[0_20px_50px_-30px_rgba(0,0,0,0.55)] backdrop-blur-sm transition-transform hover:-translate-y-1"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-purple-200">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-2xl font-semibold tracking-tight">
                    {stat.value}
                  </div>
                  <div className="text-sm text-purple-100">{stat.label}</div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section id="features" className="bg-[#fafaf8] px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-purple-700">
              How it Works
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-purple-900 sm:text-4xl">
              A complete dMRV workflow for Agriculture
            </h2>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, index) => (
              <div
                key={index}
                className="group min-h-[240px] rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-purple-200 hover:shadow-[0_24px_70px_-30px_rgba(124,58,237,0.25)]"
              >
                {/* Section content to be filled later */}
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer id="use-cases" className="bg-slate-950 text-slate-200">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <h3 className="text-2xl font-semibold tracking-tight text-white">
                Explore our broader ecosystem
              </h3>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300">
                Emertech connects agricultural monitoring, carbon accounting,
                and ecosystem restoration into one verification-ready stack for
                programs that need measurable outcomes and stakeholder trust.
              </p>

              <a
                href="https://emertech.io"
                className="mt-6 inline-flex items-center justify-center rounded-full border border-purple-400/60 px-5 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:border-purple-300 hover:bg-purple-500/10"
              >
                Visit Emertech.io
              </a>

              <div className="mt-10 space-y-4">
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-purple-300" />
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                      Phone
                    </div>
                    <div className="text-sm text-slate-200">
                      +91 [Placeholder Number]
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-purple-300" />
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                      Email
                    </div>
                    <div className="text-sm text-slate-200">
                      contact@emertech.io
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-purple-300" />
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                      Office Address
                    </div>
                    <div className="text-sm text-slate-200">
                      [Placeholder Mumbai Address], Maharashtra, India.
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
              {[
                {
                  title: "Agroforestry",
                  text: "Trace tree survival, canopy growth, and carbon outcomes across landscape restoration programs.",
                },
                {
                  title: "Biochar",
                  text: "Support durable carbon removal projects with audit-friendly monitoring and reporting.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="group rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_20px_50px_-30px_rgba(0,0,0,0.6)] transition-all hover:-translate-y-1 hover:border-purple-400/40 hover:bg-white/10"
                >
                  <div className="flex items-center justify-between gap-4">
                    <h4 className="text-lg font-semibold text-white">
                      {item.title}
                    </h4>
                    <ArrowRight className="h-5 w-5 text-purple-300 transition-transform group-hover:translate-x-1" />
                  </div>
                  <p className="mt-3 text-sm leading-7 text-slate-300">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-14 border-t border-white/10 pt-6 text-center text-sm text-slate-400">
            © 2026 Emertech. All rights reserved.
          </div>
        </div>
      </footer>
    </main>
  );
}
