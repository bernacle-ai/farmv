import * as React from "react"
import { Link } from "react-router-dom"
import {
  ArrowRight,
  Leaf,
  Cpu,
  CloudSun,
  FlaskConical,
  Sprout,
  BarChart2,
  CheckCircle2,
  Mail,
  Phone,
  MapPin,
  ChevronRight
} from "lucide-react"
import Navbar from "@/components/Navbar"

/* ─── Shared Footer ──────────────────────────────────────── */
export const Footer = () => (
  <footer style={{ background: "#1A2B19" }} className="text-white/80 pt-14 pb-8">
    <div className="container mx-auto px-4 max-w-6xl">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">

        <div className="md:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-[#2F5D34] flex items-center justify-center">
              <Leaf className="w-4 h-4 text-white" />
            </div>
            <span className="text-white font-bold text-xl tracking-tight">FarmV</span>
          </div>
          <p className="text-sm leading-relaxed text-white/55 max-w-xs">
            Technology-driven farm management for modern and organic farming in India and Sri Lanka. Currently in active pilot.
          </p>
          <div className="flex items-center gap-4 mt-5">
            <a href="https://www.instagram.com/farmv_offl" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-white/40 hover:text-white/80 transition-colors">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter/X" className="text-white/40 hover:text-white/80 transition-colors">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            </a>
            <a href="https://www.linkedin.com/company/farmv" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-white/40 hover:text-white/80 transition-colors">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-white text-xs font-semibold mb-4 uppercase tracking-widest">Navigation</h4>
          <ul className="space-y-2.5 text-sm">
            <li><Link to="/" className="text-white/55 hover:text-white transition-colors">Home</Link></li>
            <li><Link to="/farm-setup" className="text-white/55 hover:text-white transition-colors">Farm Setup</Link></li>
            <li><Link to="/exports" className="text-white/55 hover:text-white transition-colors">Exports</Link></li>
            <li><Link to="/get-app" className="text-white/55 hover:text-white transition-colors">Get App</Link></li>
            <li><Link to="/connect" className="text-white/55 hover:text-white transition-colors">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white text-xs font-semibold mb-4 uppercase tracking-widest">Contact</h4>
          <ul className="space-y-2.5 text-sm">
            <li>
              <a href="mailto:info@farmv.in" className="text-white/55 hover:text-white transition-colors flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 shrink-0" /> info@farmv.in
              </a>
            </li>
            <li>
              <a href="tel:+918754055442" className="text-white/55 hover:text-white transition-colors flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 shrink-0" /> +91 87540 55442
              </a>
            </li>
            <li className="flex items-start gap-2 text-white/55">
              <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5" /> India &amp; Sri Lanka
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/30">
        <span>© {new Date().getFullYear()} FarmV. All rights reserved.</span>
        <div className="flex items-center gap-5">
          <a href="#" className="hover:text-white/60 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white/60 transition-colors">Terms of Service</a>
        </div>
      </div>
    </div>
  </footer>
)

/* ─── Home ────────────────────────────────────────────────── */
const Home = () => {
  return (
    <div className="min-h-screen flex flex-col" style={{ background: "#FAF8F3" }}>
      <Navbar />

      {/* ══════════════════════════════════════════════════
          HERO: split panel, text always on dark bg
          ══════════════════════════════════════════════════ */}
      <section className="min-h-screen grid grid-cols-1 lg:grid-cols-2 pt-[72px]">

        {/* Left: dark panel */}
        <div
          className="flex flex-col justify-center px-8 md:px-16 py-20 lg:py-28"
          style={{ background: "#1A2B19" }}
        >
          <div className="inline-flex items-center gap-2 mb-10 w-fit">
            <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: "#C97A2B" }} />
            <span className="text-xs font-medium uppercase tracking-widest" style={{ color: "#C97A2B" }}>
              Active pilot in India
            </span>
          </div>

          <h1
            className="text-4xl md:text-5xl lg:text-[52px] font-bold leading-[1.12] mb-6"
            style={{ color: "#F5F0E8" }}
          >
            Modern farming,
            <br />
            <span style={{ color: "#7CB87F" }}>managed by technology.</span>
          </h1>

          <p
            className="text-lg leading-relaxed mb-10 max-w-md"
            style={{ color: "rgba(245,240,232,0.65)" }}
          >
            From the first seed to the final harvest, FarmV puts the power of smart farming in every farmer's hands across India. Know your soil, track your crops, and sprays at the right time, so nothing goes to waste and every harvest counts.
          </p>

          <div className="flex flex-col sm:flex-row items-start gap-3">
            <Link to="/get-app">
              <button
                id="hero-cta"
                className="inline-flex items-center gap-2 font-semibold px-7 py-3.5 rounded-md transition-all duration-200 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
                style={{ background: "#C97A2B", color: "#fff" }}
              >
                Book a farm visit
                <ArrowRight className="w-4 h-4" />
              </button>
            </Link>
            <Link to="/connect">
              <button
                className="inline-flex items-center gap-2 font-medium px-6 py-3.5 rounded-md border transition-all duration-200 hover:border-white/40 focus-visible:outline-none"
                style={{ borderColor: "rgba(245,240,232,0.2)", color: "rgba(245,240,232,0.75)" }}
              >
                Talk to us
                <ChevronRight className="w-4 h-4" />
              </button>
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-5 mt-12 pt-10" style={{ borderTop: "1px solid rgba(245,240,232,0.1)" }}>
            {[
              { val: "100+", lbl: "Acres managed" },
              { val: "41",  lbl: "Farm partners" },
              { val: "1",    lbl: "Countries" },
            ].map(({ val, lbl }) => (
              <div key={lbl}>
                <div className="text-2xl font-bold" style={{ color: "#7CB87F" }}>{val}</div>
                <div className="text-xs mt-0.5" style={{ color: "rgba(245,240,232,0.45)" }}>{lbl}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: farm photo, no text on image */}
        <div className="relative hidden lg:block">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: "url(/assets/hero-agriculture-DXB7Fjsp.jpg)" }}
          />
          <div
            className="absolute inset-0"
            style={{ background: "linear-gradient(135deg, rgba(26,43,25,0.35) 0%, transparent 60%)" }}
          />
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          WHAT WE DO: 3 core pillars
          ══════════════════════════════════════════════════ */}
      <section className="py-24" style={{ background: "#FAF8F3" }}>
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="mb-14">
            <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "#C97A2B" }}>Farming shouldn't depend on guesswork</p>
            <h2 className="text-3xl md:text-4xl font-bold" style={{ color: "#1F2A1D" }}>
              Farm management powered by technology
            </h2>
            <p className="mt-2 text-base font-medium" style={{ color: "#5C6B57" }}>
              Understand your irrigation patterns and spot areas that need water before your crops feel the stress.
            </p>
            <p className="mt-3 text-lg max-w-2xl leading-relaxed" style={{ color: "#5C6B57" }}>
              Most farms in India still rely on guesswork for when to water, what to spray, and how to grow sustainably. FarmV replaces guesswork with data.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Cpu,
                label: "Precision Technology",
                title: "Sensor-driven farm monitoring",
                desc: "IoT soil sensors and satellite data feed your farm's real-time dashboard. Moisture levels, nutrient density, temperature, and crop stress indicators all in one place."
              },
              {
                icon: Leaf,
                label: "Organic and Sustainable",
                title: "Reduce chemicals, improve quality",
                desc: "FarmV maps your soil chemistry and recommends natural amendments and organic protocols that improve soil health season over season."
              },
              {
                icon: CloudSun,
                label: "AI Crop Advisory",
                title: "Daily schedules based on your field",
                desc: "Each morning you get a clear action plan: irrigation timing, fertilisation schedule, pest watch. Generated from your actual soil readings, local weather, and crop stage."
              }
            ].map((card, i) => {
              const Icon = card.icon
              return (
                <div
                  key={i}
                  className="rounded-xl p-7 border transition-shadow duration-200 hover:shadow-lg"
                  style={{ background: "#fff", borderColor: "#E4DFD3" }}
                >
                  <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: "#C97A2B" }}>{card.label}</span>
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center mt-4 mb-4" style={{ background: "rgba(47,93,52,0.08)" }}>
                    <Icon className="w-5 h-5" style={{ color: "#2F5D34" }} />
                  </div>
                  <h3 className="text-lg font-semibold mb-2" style={{ color: "#1F2A1D" }}>{card.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: "#5C6B57" }}>{card.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}

      <section className="py-24" style={{ background: "#FAF8F3" }}>
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "#C97A2B" }}>How It Works</p>
            <h2 className="text-3xl md:text-4xl font-bold" style={{ color: "#1F2A1D" }}>
              From field to smart farm in four steps
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            <div className="hidden md:block absolute top-10 left-[12.5%] right-[12.5%] h-px" style={{ background: "#E4DFD3", zIndex: 0 }} />

            {[
              { num: "01", icon: FlaskConical, title: "Soil and field assessment", desc: "We analyse your soil type, pH, nutrients, and crop history." },
              { num: "02", icon: Sprout,       title: "Set up your farm profile",  desc: "Enter your crops, farm size, and connect sensors if available." },
              { num: "03", icon: BarChart2,    title: "Receive your daily advisory", desc: "Each morning: what to do, when, and why, based on real field data." },
              { num: "04", icon: Leaf,         title: "Track soil health over time", desc: "Watch your soil recover, chemical use fall, and yield quality rise." }
            ].map((step, i) => {
              const Icon = step.icon
              return (
                <div key={i} className="relative flex flex-col items-center text-center z-10">
                  <div
                    className="w-20 h-20 rounded-full flex items-center justify-center mb-5 border-2"
                    style={{ background: "#FAF8F3", borderColor: "#E4DFD3" }}
                  >
                    <Icon className="w-8 h-8" style={{ color: "#2F5D34" }} />
                  </div>
                  <span className="text-xs font-bold tracking-widest mb-2" style={{ color: "#C97A2B" }}>{step.num}</span>
                  <h3 className="text-base font-semibold mb-2 leading-snug" style={{ color: "#1F2A1D" }}>{step.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: "#5C6B57" }}>{step.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          THE DIFFERENCE: traditional vs FarmV
          ══════════════════════════════════════════════════ */}
      <section className="py-24 border-y" style={{ background: "#fff", borderColor: "#E4DFD3" }}>
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center mb-14">
            <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "#C97A2B" }}>The Difference</p>
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: "#1F2A1D" }}>
              What changes when you farm with FarmV
            </h2>
            <p className="text-lg max-w-xl mx-auto" style={{ color: "#5C6B57" }}>
              Replacing guesswork with real data, and chemical dependency with soil science.
            </p>
          </div>

          <div className="overflow-hidden rounded-xl border" style={{ borderColor: "#E4DFD3" }}>
            <div className="grid grid-cols-2 text-sm font-semibold" style={{ background: "#1A2B19", color: "#fff" }}>
              <div className="px-7 py-4 border-r" style={{ borderColor: "rgba(255,255,255,0.1)" }}>Traditional farming</div>
              <div className="px-7 py-4" style={{ color: "#7CB87F" }}>With FarmV</div>
            </div>

            {[
              {
                before: "Watering schedule based on habit or guesswork, not soil moisture",
                after:  "Irrigation triggered by real soil moisture readings from your field"
              },
              {
                before: "Chemicals sprayed on a fixed calendar, whether or not crops need it",
                after:  "Targeted spray advisory based on pest risk data and crop stage"
              },
              {
                before: "No visibility into soil health, same inputs, declining yields each year",
                after:  "Soil health dashboard showing improvement season over season"
              },
              {
                before: "Input decisions based on what the local shop recommends",
                after:  "Organic amendment recommendations matched to your soil chemistry"
              },
              {
                before: "Manual field inspection, problems found only after visible damage",
                after:  "Drone and satellite monitoring catches stress before damage appears"
              }
            ].map((row, i) => (
              <div
                key={i}
                className="grid grid-cols-2 text-sm border-t"
                style={{ borderColor: "#E4DFD3", background: i % 2 === 0 ? "#fff" : "#FAF8F3" }}
              >
                <div className="px-7 py-4 flex items-start gap-3 border-r" style={{ borderColor: "#E4DFD3", color: "#5C6B57" }}>
                  <svg className="w-4 h-4 mt-0.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="#B3413A" strokeWidth="2.5" strokeLinecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
                  {row.before}
                </div>
                <div className="px-7 py-4 flex items-start gap-3" style={{ color: "#1F2A1D" }}>
                  <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" style={{ color: "#3A7D44" }} />
                  {row.after}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          PILOT NUMBERS
          ══════════════════════════════════════════════════ */}
      <section className="py-20" style={{ background: "#2F5D34" }}>
        <div className="container mx-auto px-4 max-w-5xl">
          <p className="text-center text-xs font-semibold uppercase tracking-widest mb-12" style={{ color: "rgba(255,255,255,0.4)" }}>
            Active pilot — numbers as of today
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-3xl mx-auto">
            {[
              { val: "800+", lbl: "Acres under technology management" },
              { val: "123",  lbl: "Farmers and cooperative partners" },
              { val: "2",    lbl: "Countries: India and Sri Lanka" }
            ].map((s, i) => (
              <div
                key={i}
                className="text-center py-10 px-6 rounded-xl border"
                style={{ background: "rgba(255,255,255,0.05)", borderColor: "rgba(255,255,255,0.08)" }}
              >
                <div className="text-5xl font-bold mb-2" style={{ color: "#C97A2B" }}>{s.val}</div>
                <div className="text-sm" style={{ color: "rgba(255,255,255,0.6)" }}>{s.lbl}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          FINAL CTA
          ══════════════════════════════════════════════════ */}
      <section className="py-24" style={{ background: "#FAF8F3" }}>
        <div className="container mx-auto px-4 max-w-2xl text-center">
          <div
            className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium mb-8"
            style={{ background: "rgba(47,93,52,0.08)", color: "#2F5D34" }}
          >
            <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: "#3A7D44" }} />
            Onboarding now in Tamil Nadu and Karnataka
          </div>

          <h2 className="text-3xl md:text-4xl font-bold mb-5" style={{ color: "#1F2A1D" }}>
            We're running pilots now.<br />Join the next phase.
          </h2>

          <p className="text-lg mb-10 leading-relaxed" style={{ color: "#5C6B57" }}>
            FarmV is onboarding farms across India and Sri Lanka. Early access is free during the pilot period.
          </p>

          <Link to="/get-app">
            <button
              id="pilot-cta"
              className="inline-flex items-center gap-2 font-semibold px-8 py-4 rounded-md transition-all duration-200 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2"
              style={{ background: "#2F5D34", color: "#fff" }}
            >
              Apply for Early Access
              <ArrowRight className="w-4 h-4" />
            </button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default Home
export { Home }
