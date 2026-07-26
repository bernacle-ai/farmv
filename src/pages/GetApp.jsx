import * as React from "react"
import { toast } from "sonner"
import { Bell, CheckCircle2, Smartphone, Zap, Users, Globe, WifiOff, SproutIcon } from "lucide-react"

import Navbar from "@/components/Navbar"
import { Footer } from "@/pages/Home"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const GetApp = () => {
  const [email, setEmail] = React.useState("")
  const [phone, setPhone] = React.useState("")
  const [submitting, setSubmitting] = React.useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email) return
    setSubmitting(true)
    // Simulate async submission
    setTimeout(() => {
      toast.success("You're on the list!", {
        description: `We'll notify ${email} when FarmV launches.`
      })
      setEmail("")
      setPhone("")
      setSubmitting(false)
    }, 600)
  }

  const features = [
    {
      icon: Zap,
      title: "Real-time crop monitoring",
      desc: "Track crop health, soil moisture, and local weather in one place. Receive alerts when conditions need attention."
    },
    {
      icon: SproutIcon,
      title: "Daily advisory by crop stage",
      desc: "Irrigation, fertilization, and spray recommendations tailored to your crop and soil type. Delivered every morning."
    },
    {
      icon: Globe,
      title: "Live mandi prices",
      desc: "Prices from mandis near you, updated throughout the day. Set a target rate and get an SMS when it's hit."
    },
    {
      icon: Users,
      title: "Direct buyer connections",
      desc: "List your produce before harvest. Verified buyers contact you directly, with transparent offers and no middlemen."
    },
    {
      icon: WifiOff,
      title: "Works offline",
      desc: "Designed for rural connectivity. Core features work without internet and sync automatically when you're back online."
    },
    {
      icon: Bell,
      title: "Actionable alerts only",
      desc: "Weather warnings, pest risk signals, and price opportunities sent when it matters, not as noise."
    }
  ]

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F3]">
      <Navbar />

      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="pt-16 bg-[#2F5D34] text-white relative overflow-hidden">
        {/* Subtle texture — fine dot grid */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
            backgroundSize: "24px 24px"
          }}
        />
        <div className="container mx-auto px-4 pt-20 pb-0 relative z-10">
          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Left: copy */}
            <div>
              <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 text-white/80 text-sm mb-8">
                <span className="w-2 h-2 rounded-full bg-[#C97A2B] inline-block" />
                Coming soon: join early access
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-5 leading-tight">
                FarmV Mobile App
              </h1>
              <p className="text-white/70 text-lg leading-relaxed mb-6">
                Your field data and direct buyer connections in your pocket. Built for farmers in India and Sri Lanka.
              </p>
              <p className="text-white/50 text-sm">
                Early access is free during the pilot. We'll notify you when the app launches in your region.
              </p>
            </div>

            {/* Right: waitlist form */}
            <div className="bg-white rounded-t-xl p-7 shadow-xl">
              <h2 className="text-lg font-semibold text-[#1F2A1D] mb-1">Join the waitlist</h2>
              <p className="text-sm text-[#5C6B57] mb-5">Be among the first to access FarmV when we launch.</p>

              <form onSubmit={handleSubmit} className="space-y-3" noValidate>
                <div>
                  <label htmlFor="waitlist-email" className="block text-sm font-medium text-[#1F2A1D] mb-1.5">
                    Email address <span className="text-[#B3413A]">*</span>
                  </label>
                  <Input
                    id="waitlist-email"
                    type="email"
                    placeholder="your@email.com"
                    className="border-[#E4DFD3] focus-visible:ring-[#2F5D34] bg-[#FAF8F3]"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div>
                  <label htmlFor="waitlist-phone" className="block text-sm font-medium text-[#1F2A1D] mb-1.5">
                    Phone number <span className="text-[#5C6B57] font-normal">(optional)</span>
                  </label>
                  <Input
                    id="waitlist-phone"
                    type="tel"
                    placeholder="+91 xxxxx xxxxx"
                    className="border-[#E4DFD3] focus-visible:ring-[#2F5D34] bg-[#FAF8F3]"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
                <Button
                  id="waitlist-submit"
                  type="submit"
                  disabled={submitting || !email}
                  className="w-full bg-[#C97A2B] hover:bg-[#b06822] disabled:opacity-60 text-white rounded-[6px] font-medium mt-1"
                  size="lg"
                >
                  <Bell className="w-4 h-4 mr-2" />
                  {submitting ? "Adding you…" : "Notify me at launch"}
                </Button>
              </form>

              <p className="text-xs text-[#5C6B57] mt-4 flex items-start gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#3A7D44] shrink-0 mt-0.5" />
                Early access users get free access during the full pilot period.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Features ─────────────────────────────────────── */}
      <section className="py-20 bg-[#FAF8F3]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#C97A2B] mb-3">Inside the App</p>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1F2A1D]">
              What the app gives you
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
            {features.map((f, i) => {
              const Icon = f.icon
              return (
                <div
                  key={i}
                  className="bg-white border border-[#E4DFD3] rounded-lg p-6 hover:shadow-[0_2px_12px_rgba(31,42,29,0.08)] transition-shadow duration-200"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#2F5D34]/8 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-[#2F5D34]" />
                  </div>
                  <h3 className="text-base font-semibold text-[#1F2A1D] mb-2">{f.title}</h3>
                  <p className="text-sm text-[#5C6B57] leading-relaxed">{f.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── Region ───────────────────────────────────────── */}
      <section className="py-14 bg-white border-t border-[#E4DFD3]">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#C97A2B] mb-4">Where We Operate</p>
            <h2 className="text-2xl md:text-3xl font-bold text-[#1F2A1D] mb-4">
              Built for smallholder farmers, at any scale
            </h2>
            <p className="text-[#5C6B57] mb-8 leading-relaxed">
              Whether you farm 1 acre or 500, FarmV is designed to work in the field conditions across India and Sri Lanka: variable internet, local languages, diverse crops.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <div className="px-5 py-2 bg-[#2F5D34]/8 rounded-full text-sm font-medium text-[#2F5D34]">
                🇮🇳 India, active pilot
              </div>
              <div className="px-5 py-2 bg-[#2F5D34]/8 rounded-full text-sm font-medium text-[#2F5D34]">
                🇱🇰 Sri Lanka, active pilot
              </div>
              <div className="px-5 py-2 bg-[#FAF8F3] border border-[#E4DFD3] rounded-full text-sm font-medium text-[#5C6B57]">
                🌱 Expanding
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default GetApp
export { GetApp }
