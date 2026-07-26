import * as React from "react"
import { Link } from "react-router-dom"
import {
  ArrowRight,
  ChevronRight,
  PackageCheck,
  Truck,
  ShieldCheck,
  FileCheck,
  Globe,
  Handshake
} from "lucide-react"
import Navbar from "@/components/Navbar"
import { Footer } from "@/pages/Home"

const Exports = () => {
  return (
    <div className="min-h-screen flex flex-col" style={{ background: "#FAF8F3" }}>
      <Navbar />

      {/* Page header */}
      <section className="pt-28 pb-16 border-b" style={{ background: "#1A2B19", borderColor: "rgba(255,255,255,0.08)" }}>
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: "#C97A2B" }}>Exports</p>
            <h1 className="text-4xl md:text-5xl font-bold mb-5 leading-tight" style={{ color: "#F5F0E8" }}>
              We're building something<br />worth exporting.
            </h1>
            <p className="text-lg leading-relaxed" style={{ color: "rgba(245,240,232,0.6)" }}>
              Right now we are working with two products and getting quality and consistency right before we scale. Exports are not an afterthought for us. They're part of why we built the farm management system in the first place.
            </p>
          </div>
        </div>
      </section>

      {/* Main story */}
      <section className="py-20" style={{ background: "#FAF8F3" }}>
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

            {/* Left: story copy */}
            <div>
              <h2 className="text-2xl font-bold mb-5" style={{ color: "#1F2A1D" }}>
                Why traceability comes before scale
              </h2>
              <p className="text-base leading-relaxed mb-5" style={{ color: "#5C6B57" }}>
                A buyer in another country cannot visit your field. They rely on certifications, consistency, and documentation to make purchasing decisions. Most Indian farm produce that tries to go into export markets struggles not because of quality, but because the paper trail doesn't exist.
              </p>
              <p className="text-base leading-relaxed mb-5" style={{ color: "#5C6B57" }}>
                FarmV builds that record automatically. Every batch of produce coming from a farm on our system is linked to field data: soil health logs, input records, irrigation history, pest interventions, and harvest dates. When a buyer asks for due diligence documentation, it already exists.
              </p>
              <p className="text-base leading-relaxed mb-5" style={{ color: "#5C6B57" }}>
                We are currently identifying the right products with our farming partners, doing the slow work of getting quality consistent, and building the supply chain relationships that hold up under pressure. We will not rush this.
              </p>
              <p className="text-base leading-relaxed mb-10" style={{ color: "#5C6B57" }}>
                When we say stable supply chain, we mean it practically: consistent quality batch to batch, reliable volume commitments, and honest communication when something changes. We'd rather lose a deal than overpromise and damage a farmer's relationship with a buyer.
              </p>

              <Link to="/connect">
                <button
                  id="exports-cta"
                  className="inline-flex items-center gap-2 font-semibold px-7 py-3.5 rounded-md transition-all duration-200 hover:opacity-90"
                  style={{ background: "#2F5D34", color: "#fff" }}
                >
                  Talk to us about sourcing
                  <ArrowRight className="w-4 h-4" />
                </button>
              </Link>
            </div>

            {/* Right: status cards */}
            <div className="space-y-5">

              {/* Active now */}
              <div
                className="rounded-xl border p-7"
                style={{ background: "#fff", borderColor: "#E4DFD3" }}
              >
                <div className="flex items-center gap-2.5 mb-6">
                  <span className="w-2 h-2 rounded-full" style={{ background: "#3A7D44" }} />
                  <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: "#3A7D44" }}>Active now</span>
                </div>
                <div className="space-y-5">
                  {[
                    {
                      icon: PackageCheck,
                      title: "2 export products in active development",
                      desc: "Working with farming partners on two products. We are focusing on getting quality and consistency right before anything else."
                    },
                    {
                      icon: FileCheck,
                      title: "Farm-to-batch traceability built in",
                      desc: "Every batch is tied to field data: soil records, input logs, and harvest dates. Ready for buyer documentation requests."
                    },
                  ].map(({ icon: Icon, title, desc }, i) => (
                    <div key={i} className="flex items-start gap-4">
                      <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 mt-0.5" style={{ background: "rgba(47,93,52,0.08)" }}>
                        <Icon className="w-4 h-4" style={{ color: "#2F5D34" }} />
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold mb-1" style={{ color: "#1F2A1D" }}>{title}</h4>
                        <p className="text-xs leading-relaxed" style={{ color: "#5C6B57" }}>{desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Building now */}
              <div
                className="rounded-xl border p-7"
                style={{ background: "#FAF8F3", borderColor: "#E4DFD3" }}
              >
                <div className="flex items-center gap-2.5 mb-6">
                  <span className="w-2 h-2 rounded-full" style={{ background: "#C97A2B" }} />
                  <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: "#C97A2B" }}>Building now</span>
                </div>
                <div className="space-y-5">
                  {[
                    {
                      icon: Truck,
                      title: "Stable supply chain end to end",
                      desc: "Consistent delivery from farm to client with clear communication at every step. No surprises on volume or quality."
                    },
                    {
                      icon: ShieldCheck,
                      title: "Organic and quality certifications",
                      desc: "Working towards certifications that matter to international buyers, built on top of real field data we already collect."
                    },
                    {
                      icon: Globe,
                      title: "Buyer relationships in target markets",
                      desc: "Identifying the right buyers and markets for our products, starting with relationships that make sense for early volume."
                    },
                  ].map(({ icon: Icon, title, desc }, i) => (
                    <div key={i} className="flex items-start gap-4">
                      <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 mt-0.5" style={{ background: "rgba(201,122,43,0.1)" }}>
                        <Icon className="w-4 h-4" style={{ color: "#C97A2B" }} />
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold mb-1" style={{ color: "#1F2A1D" }}>{title}</h4>
                        <p className="text-xs leading-relaxed" style={{ color: "#5C6B57" }}>{desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* For buyers */}
      <section className="py-20 border-y" style={{ background: "#fff", borderColor: "#E4DFD3" }}>
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-1">
              <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "#C97A2B" }}>For buyers</p>
              <h2 className="text-2xl font-bold mb-4" style={{ color: "#1F2A1D" }}>
                What we can offer sourcing partners
              </h2>
              <p className="text-sm leading-relaxed" style={{ color: "#5C6B57" }}>
                If you are a buyer, importer, or sourcing agent looking to work with Indian produce, here's where we are honestly.
              </p>
            </div>
            <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {[
                {
                  icon: PackageCheck,
                  title: "Documented origin",
                  desc: "Every product batch comes with field data linking back to the farm, the soil, and the inputs used."
                },
                {
                  icon: Handshake,
                  title: "Direct farmer relationships",
                  desc: "We work directly with the farmers. No intermediaries between us and the field."
                },
                {
                  icon: ShieldCheck,
                  title: "Organic-aligned practices",
                  desc: "Our farms are working towards reduced chemical use and organic protocols. Certification is in progress."
                },
                {
                  icon: Truck,
                  title: "Honest volume commitments",
                  desc: "We only commit to what our current partner farms can actually produce. We will tell you when we cannot."
                },
              ].map(({ icon: Icon, title, desc }, i) => (
                <div
                  key={i}
                  className="p-5 rounded-xl border"
                  style={{ background: "#FAF8F3", borderColor: "#E4DFD3" }}
                >
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center mb-3" style={{ background: "rgba(47,93,52,0.08)" }}>
                    <Icon className="w-4 h-4" style={{ color: "#2F5D34" }} />
                  </div>
                  <h4 className="text-sm font-semibold mb-1.5" style={{ color: "#1F2A1D" }}>{title}</h4>
                  <p className="text-xs leading-relaxed" style={{ color: "#5C6B57" }}>{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20" style={{ background: "#FAF8F3" }}>
        <div className="container mx-auto px-4 max-w-2xl text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4" style={{ color: "#1F2A1D" }}>
            Interested in sourcing from FarmV farms?
          </h2>
          <p className="text-base leading-relaxed mb-8" style={{ color: "#5C6B57" }}>
            We're open to conversations with buyers, importers, and sourcing partners who want to work with traceable, organically grown produce from India and Sri Lanka. Reach out and let's talk.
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
            <Link to="/">
              <button
                className="inline-flex items-center gap-2 font-medium px-6 py-3.5 rounded-md border transition-all duration-200"
                style={{ borderColor: "#E4DFD3", color: "#5C6B57" }}
              >
                Learn about our farm technology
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

export default Exports
