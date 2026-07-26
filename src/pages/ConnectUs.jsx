import * as React from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import emailjs from "emailjs-com"
import { toast } from "sonner"
import { Mail, Phone, MapPin, Clock, Loader2, CheckCircle2 } from "lucide-react"

import Navbar from "@/components/Navbar"
import { Footer } from "@/pages/Home"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Enter a valid email address"),
  phone: z.string().optional(),
  message: z.string().min(10, "Message must be at least 10 characters")
})

const ConnectUs = () => {
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [showThankYou, setShowThankYou] = React.useState(false)
  const [submittedName, setSubmittedName] = React.useState("")

  const form = useForm({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", phone: "", message: "" }
  })

  const onSubmit = async (data) => {
    setIsSubmitting(true)
    try {
      const templateParams = {
        from_name: data.name,
        from_email: data.email,
        phone: data.phone || "Not provided",
        message: data.message,
        to_email: "info@farmv.in"
      }

      const response = await emailjs.send(
        "service_suyjxrc",
        "template_x8s6cnq",
        templateParams,
        "hZF-EGXxuUcI7zxeH"
      )

      if (response.status === 200) {
        setSubmittedName(data.name)
        setShowThankYou(true)
        form.reset()
        toast.success("Message sent!", { description: "We'll reply within 24 hours." })
      } else {
        toast.error("Couldn't send message", { description: `Status: ${response.status}` })
      }
    } catch (err) {
      toast.error("Couldn't send message", {
        description: err.text || "An unexpected error occurred. Please try again."
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F3]">
      <Navbar />

      {/* Page header */}
      <section className="pt-28 pb-14 bg-white border-b border-[#E4DFD3]">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#C97A2B] mb-3">Get in Touch</p>
            <h1 className="text-4xl md:text-5xl font-bold text-[#1F2A1D] mb-4">Talk to us</h1>
            <p className="text-[#5C6B57] text-lg leading-relaxed">
              Whether you're a farmer wanting to join the pilot, a cooperative looking to partner,
              or an investor curious about what we're building. We respond within 24 hours.
            </p>
          </div>
        </div>
      </section>

      {/* Main content */}
      <section className="py-16 flex-1">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 max-w-5xl mx-auto">

            {/* Form — wider column */}
            <div className="lg:col-span-3 bg-white border border-[#E4DFD3] rounded-lg p-8">
              <h2 className="text-xl font-semibold text-[#1F2A1D] mb-6">Send us a message</h2>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5" noValidate>
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm font-medium text-[#1F2A1D]">Full name</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Your name"
                            className="border-[#E4DFD3] focus-visible:ring-[#2F5D34] bg-[#FAF8F3]"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm font-medium text-[#1F2A1D]">Email address</FormLabel>
                        <FormControl>
                          <Input
                            type="email"
                            placeholder="your@email.com"
                            className="border-[#E4DFD3] focus-visible:ring-[#2F5D34] bg-[#FAF8F3]"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm font-medium text-[#1F2A1D]">
                          Phone number <span className="text-[#5C6B57] font-normal">(optional)</span>
                        </FormLabel>
                        <FormControl>
                          <Input
                            type="tel"
                            placeholder="+91 xxxxx xxxxx"
                            className="border-[#E4DFD3] focus-visible:ring-[#2F5D34] bg-[#FAF8F3]"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm font-medium text-[#1F2A1D]">Message</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Tell us what you're looking for..."
                            className="min-h-[128px] border-[#E4DFD3] focus-visible:ring-[#2F5D34] bg-[#FAF8F3] resize-none"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button
                    id="contact-submit"
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[#2F5D34] hover:bg-[#244A29] text-white rounded-[6px] font-medium focus-visible:ring-[#2F5D34]"
                    size="lg"
                  >
                    {isSubmitting ? (
                      <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Sending…</>
                    ) : (
                      "Send message"
                    )}
                  </Button>
                </form>
              </Form>
            </div>

            {/* Contact info sidebar */}
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="text-lg font-semibold text-[#1F2A1D] mb-5">Contact details</h2>
                <ul className="space-y-5">
                  {[
                    { icon: Mail,   label: "Email",    value: "info@farmv.in",   href: "mailto:info@farmv.in" },
                    { icon: Phone,  label: "Phone",    value: "+91 87540 55442", href: "tel:+918754055442" },
                    { icon: MapPin, label: "Location", value: "India & Sri Lanka" }
                  ].map(({ icon: Icon, label, value, href }) => (
                    <li key={label} className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-[#2F5D34]/8 flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4 text-[#2F5D34]" />
                      </div>
                      <div>
                        <p className="text-xs font-medium text-[#5C6B57] uppercase tracking-wider mb-1">{label}</p>
                        {href
                          ? <a href={href} className="text-[#1F2A1D] font-medium hover:text-[#2F5D34] transition-colors">{value}</a>
                          : <p className="text-[#1F2A1D] font-medium">{value}</p>
                        }
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Response time */}
              <div className="bg-white border border-[#E4DFD3] rounded-lg p-5">
                <div className="flex items-center gap-3 mb-3">
                  <Clock className="w-4 h-4 text-[#C97A2B]" />
                  <span className="text-sm font-semibold text-[#1F2A1D]">Response time</span>
                </div>
                <p className="text-sm text-[#5C6B57]">
                  We reply to all messages within 24 hours on working days. For urgent matters, call us directly.
                </p>
              </div>

              {/* Who to reach out */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#5C6B57] mb-4">Who reaches out</p>
                <ul className="space-y-3 text-sm text-[#5C6B57]">
                  {[
                    "Farmers wanting to join the pilot",
                    "Cooperatives and agri-businesses",
                    "Investors and press enquiries",
                    "Anyone with questions about FarmV"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#3A7D44] shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Thank you dialog */}
      <Dialog open={showThankYou} onOpenChange={setShowThankYou}>
        <DialogContent className="sm:max-w-md border-[#E4DFD3]">
          <DialogHeader>
            <div className="flex items-center justify-center mb-4">
              <div className="w-14 h-14 bg-[#2F5D34]/10 rounded-full flex items-center justify-center">
                <CheckCircle2 className="w-7 h-7 text-[#3A7D44]" />
              </div>
            </div>
            <DialogTitle className="text-center text-xl font-bold text-[#1F2A1D]">
              Thanks, {submittedName}
            </DialogTitle>
          </DialogHeader>
          <div className="text-center space-y-4">
            <p className="text-[#5C6B57] text-sm">Your message has been sent to our team at info@farmv.in.</p>
            <div className="bg-[#FAF8F3] border border-[#E4DFD3] p-4 rounded-lg text-sm text-[#5C6B57] flex items-center gap-2 justify-center">
              <Clock className="w-4 h-4 text-[#C97A2B]" />
              We'll get back to you within 24 hours.
            </div>
            <Button
              onClick={() => setShowThankYou(false)}
              className="w-full bg-[#2F5D34] hover:bg-[#244A29] text-white rounded-[6px]"
            >
              Back to the site
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  )
}

export default ConnectUs
export { ConnectUs }
