import * as React from "react"
import { Link } from "react-router-dom"
import {
  ArrowRight,
  ChevronRight,
  Droplets,
  Gauge,
  TreePine,
  Zap,
  Settings2,
  Layers
} from "lucide-react"
import Navbar from "@/components/Navbar"
import { Footer } from "@/pages/Home"

const FarmSetup = () => {
  return (
    <div className="min-h-screen flex flex-col" style={{ background: "#FAF8F3" }}>
      <Navbar />

      {/* Page header */}
      <section className="pt-28 pb-16 border-b" style={{ background: "#1A2B19", borderColor: "rgba(255,255,255,0.08)" }}>
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: "#C97A2B" }}>Farm Setup</p>
            <h1 className="text-4xl md:text-5xl font-bold mb-5 leading-tight" style={{ color: "#F5F0E8" }}>
              Your farm should know<br />when to water itself.
            </h1>
            <p className="text-lg leading-relaxed" style={{ color: "rgba(245,240,232,0.6)" }}>
              Overwatering wastes money. Underwatering kills yield. FarmV connects soil moisture sensors directly to your irrigation system so water flows when the soil actually needs it, not on a clock.
            </p>
          </div>
        </div>
      </section>

      {/* Main explainer */}
      <section className="py-20" style={{ background: "#FAF8F3" }}>
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

            <div>
              <h2 className="text-2xl font-bold mb-5" style={{ color: "#1F2A1D" }}>
                Irrigation that runs on field data, not habit
              </h2>
              <p className="text-base leading-relaxed mb-5" style={{ color: "#5C6B57" }}>
                Most irrigation in India runs on a fixed schedule — open the valve for two hours every other morning, regardless of whether the soil is dry or already saturated. This wastes water, stresses crops, and drives up input costs.
              </p>
              <p className="text-base leading-relaxed mb-5" style={{ color: "#5C6B57" }}>
                FarmV installs soil moisture sensors at root depth across your field and connects them to your irrigation infrastructure. When soil moisture drops below the threshold your crop needs at its current growth stage, the system opens the valves. When moisture is sufficient, it stays closed.
              </p>
              <p className="text-base leading-relaxed mb-10" style={{ color: "#5C6B57" }}>
                We help you design and install the full setup: sensor placement, drip lines or sprinkler zones, valve control, and the dashboard where you can see everything. After installation, the system runs itself — you check in, you don't manage it manually.
              </p>

              <div className="space-y-4 mb-10">
                {[
                  { icon: Droplets, text: "Soil-moisture-triggered irrigation, not timer-based" },
                  { icon: Gauge,    text: "Water usage tracking so you see exactly what each crop consumes" },
                  { icon: TreePine, text: "Setup designed for the crop you grow, not a generic template" },
                ].map(({ icon: Icon, text }, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5" style={{ background: "rgba(47,93,52,0.08)" }}>
                      <Icon className="w-4 h-4" style={{ color: "#2F5D34" }} />
                    </div>
                    <p className="text-sm leading-relaxed pt-1.5" style={{ color: "#5C6B57" }}>{text}</p>
                  </div>
                ))}
              </div>

              <Link to="/connect">
                <button
                  id="farm-setup-cta"
                  className="inline-flex items-center gap-2 font-semibold px-7 py-3.5 rounded-md transition-all duration-200 hover:opacity-90"
                  style={{ background: "#2F5D34", color: "#fff" }}
                >
                  Ask us about farm setup
                  <ArrowRight className="w-4 h-4" />
                </button>
              </Link>
            </div>

            {/* Feature mini-cards */}
            <div className="grid grid-cols-2 gap-4">
              {[
                {
                  icon: Droplets,
                  title: "Drip irrigation setup",
                  desc: "Designed around your crop rows and soil permeability for zero-waste water delivery at root level."
                },
                {
                  icon: Layers,
                  title: "Soil sensor network",
                  desc: "Sensors placed at root depth across your field for accurate moisture and nutrient data, not just surface readings."
                },
                {
                  icon: Zap,
                  title: "Automated valve control",
                  desc: "Valves open and close based on live soil readings, not a schedule you set and forget every season."
                },
                {
                  icon: Settings2,
                  title: "Crop-stage water profiling",
                  desc: "Water needs change as a crop matures. FarmV adjusts your irrigation targets automatically by growth stage."
                },
              ].map((item, i) => {
                const Icon = item.icon
                return (
                  <div
                    key={i}
                    className="p-5 rounded-xl border"
                    style={{ background: "#fff", borderColor: "#E4DFD3" }}
                  >
                    <div className="w-9 h-9 rounded-lg flex items-center justify-center mb-3" style={{ background: "rgba(47,93,52,0.08)" }}>
                      <Icon className="w-4 h-4" style={{ color: "#2F5D34" }} />
                    </div>
                    <h4 className="text-sm font-semibold mb-1.5" style={{ color: "#1F2A1D" }}>{item.title}</h4>
                    <p className="text-xs leading-relaxed" style={{ color: "#5C6B57" }}>{item.desc}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* What the setup process looks like */}
      <section className="py-20 border-y" style={{ background: "#fff", borderColor: "#E4DFD3" }}>
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-14">
            <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "#C97A2B" }}>The process</p>
            <h2 className="text-2xl md:text-3xl font-bold" style={{ color: "#1F2A1D" }}>
              How a farm setup works with FarmV
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              {
                num: "01",
                title: "Field walk and soil mapping",
                desc: "We visit your farm, understand your crop, soil type, water source, and current irrigation setup before designing anything."
              },
              {
                num: "02",
                title: "Infrastructure design",
                desc: "We design the drip or sprinkler layout, sensor placement positions, and valve zones specific to your field and crop."
              },
              {
                num: "03",
                title: "Installation and calibration",
                desc: "Sensors go in at root depth. Drip lines are laid. Valves are connected. Everything is calibrated to your soil's baseline readings."
              },
              {
                num: "04",
                title: "Dashboard and handover",
                desc: "You get access to your farm dashboard. We walk you through it, and the system takes over the day-to-day decisions."
              },
            ].map((step, i) => (
              <div key={i} className="flex flex-col">
                <span className="text-3xl font-bold mb-4" style={{ color: "#E4DFD3" }}>{step.num}</span>
                <h3 className="text-base font-semibold mb-2" style={{ color: "#1F2A1D" }}>{step.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "#5C6B57" }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20" style={{ background: "#FAF8F3" }}>
        <div className="container mx-auto px-4 max-w-2xl text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4" style={{ color: "#1F2A1D" }}>
            Want to set up your farm with FarmV?
          </h2>
          <p className="text-base leading-relaxed mb-8" style={{ color: "#5C6B57" }}>
            We are currently working with farms in India and Sri Lanka. Reach out and tell us about your farm, crop, and setup. We'll take it from there.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link to="/connect">
              <button
                className="inline-flex items-center gap-2 font-semibold px-7 py-3.5 rounded-md transition-all duration-200 hover:opacity-90"
                style={{ background: "#2F5D34", color: "#fff" }}
              >
                Get in touch
                <ArrowRight className="w-4 h-4" />
              </button>
            </Link>
            <Link to="/get-app">
              <button
                className="inline-flex items-center gap-2 font-medium px-6 py-3.5 rounded-md border transition-all duration-200"
                style={{ borderColor: "#E4DFD3", color: "#5C6B57" }}
              >
                Get early access to the app
                <ChevronRight className="w-4 h-4" />
              </button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default FarmSetup
