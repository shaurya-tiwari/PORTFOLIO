"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Send } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle")

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    setStatus("idle")

    const form = e.currentTarget
    const formData = new FormData(form)

    // ── Send to our server-side API route.
    // The actual destination email lives in process.env.CONTACT_EMAIL on
    // the server — it's never shipped to the browser bundle.
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          subject: formData.get("subject"),
          message: formData.get("message"),
          // honeypot — intentionally left empty by real users
          _honeypot: formData.get("_honeypot"),
        }),
      })

      if (res.ok) {
        setStatus("success")
        form.reset()
      } else {
        const data = await res.json().catch(() => ({}))
        console.error("[Contact]", data.error)
        setStatus("error")
      }
    } catch (error) {
      console.error("[Contact] Network error:", error)
      setStatus("error")
    }

    setIsSubmitting(false)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="h-full w-full"
    >
      <div className="relative rounded-3xl border border-black/[0.08] bg-white p-6 sm:p-8 md:p-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-all duration-300">
        <h3 className="text-2xl sm:text-3xl font-bold mb-2 tracking-tight">Let's build something.</h3>
        <p className="text-black/50 text-sm mb-8">Drop me a line and I'll get back to you as soon as possible.</p>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Honeypot */}
          <input type="text" name="_honeypot" tabIndex={-1} aria-hidden="true" style={{ position: "absolute", opacity: 0, pointerEvents: "none", height: 0 }} autoComplete="off" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1.5">
              <label className="text-[11px] font-mono uppercase tracking-widest text-black/40 px-1">Name</label>
              <Input
                name="name"
                placeholder="Name"
                required
                className="h-12 bg-black/[0.02] border-transparent hover:bg-black/[0.04] focus:bg-white focus:border-[#FB9C28] focus:ring-4 focus:ring-[#FB9C28]/10 text-foreground transition-all duration-300 rounded-xl px-4"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[11px] font-mono uppercase tracking-widest text-black/40 px-1">Email</label>
              <Input
                type="email"
                name="email"
                placeholder="yourname@gmail.com"
                required
                className="h-12 bg-black/[0.02] border-transparent hover:bg-black/[0.04] focus:bg-white focus:border-[#FB9C28] focus:ring-4 focus:ring-[#FB9C28]/10 text-foreground transition-all duration-300 rounded-xl px-4"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[11px] font-mono uppercase tracking-widest text-black/40 px-1">Subject</label>
            <Input
              name="subject"
              placeholder="What is this regarding?"
              required
              className="h-12 bg-black/[0.02] border-transparent hover:bg-black/[0.04] focus:bg-white focus:border-[#FB9C28] focus:ring-4 focus:ring-[#FB9C28]/10 text-foreground transition-all duration-300 rounded-xl px-4"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[11px] font-mono uppercase tracking-widest text-black/40 px-1">Message</label>
            <Textarea
              name="message"
              placeholder="What's your message?"
              rows={4}
              required
              className="resize-none bg-black/[0.02] border-transparent hover:bg-black/[0.04] focus:bg-white focus:border-[#FB9C28] focus:ring-4 focus:ring-[#FB9C28]/10 text-foreground transition-all duration-300 rounded-xl px-4 py-3"
            />
          </div>

          <Button
            type="submit"
            className="group w-full h-14 rounded-xl bg-[#FB9C28] hover:bg-[#e58a20] text-white font-semibold text-lg transition-all duration-300 hover:shadow-[0_8px_25px_rgba(251,156,40,0.35)] hover:-translate-y-0.5"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <span className="animate-pulse">Sending...</span>
            ) : (
              <span className="flex items-center justify-center gap-2">
                Send Message 
                <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
              </span>
            )}
          </Button>
        </form>

        {status === "success" && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-white/95 backdrop-blur-sm rounded-3xl"
          >
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-4">
              <Send className="w-8 h-8" />
            </div>
            <h4 className="text-xl font-bold text-black mb-2">Message Sent!</h4>
            <p className="text-black/60 text-center max-w-[250px]">I've received your message and will get back to you shortly.</p>
          </motion.div>
        )}
        
        {status === "error" && (
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 text-center text-sm text-red-500 font-medium bg-red-50 py-3 rounded-xl"
          >
            ❌ Failed to send. Please try again or email me directly.
          </motion.p>
        )}
      </div>
    </motion.div>
  )
}
