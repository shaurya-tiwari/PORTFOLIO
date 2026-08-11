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
      className="h-full"
    >
      <div className="rounded-2xl border border-black/10 bg-black/[0.03] p-5 sm:p-7 text-foreground shadow-sm transition-all duration-300 flex flex-col justify-between">
        <div>
          <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">Send Me a Message</h3>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Honeypot — hidden from real users, bots fill it */}
            <input
              type="text"
              name="_honeypot"
              tabIndex={-1}
              aria-hidden="true"
              style={{ position: "absolute", opacity: 0, pointerEvents: "none", height: 0 }}
              autoComplete="off"
            />

            <Input
              name="name"
              placeholder="Your Name"
              required
              className="bg-black/5 border border-black/10 text-foreground placeholder:text-black/40 focus:border-black/30"
            />
            <Input
              type="email"
              name="email"
              placeholder="Your Email"
              required
              className="bg-black/5 border border-black/10 text-foreground placeholder:text-black/40 focus:border-black/30"
            />
            <Input
              name="subject"
              placeholder="Subject"
              required
              className="bg-black/5 border border-black/10 text-foreground placeholder:text-black/40 focus:border-black/30"
            />
            <Textarea
              name="message"
              placeholder="Your Message"
              rows={4}
              required
              className="bg-black/5 border border-black/10 text-foreground placeholder:text-black/40 focus:border-black/30"
            />
            <Button
              type="submit"
              className="w-full bg-black hover:bg-black/80 text-white font-medium py-2.5 transition-colors"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>Sending...</>
              ) : (
                <>
                  Send Message <Send className="ml-2 h-4 w-4" />
                </>
              )}
            </Button>
          </form>
        </div>

        {status === "success" && (
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 text-center text-sm text-emerald-600 font-medium"
          >
            ✅ Message sent successfully!
          </motion.p>
        )}
        {status === "error" && (
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 text-center text-sm text-red-500 font-medium"
          >
            ❌ Failed to send. Please try again or email me directly.
          </motion.p>
        )}
      </div>
    </motion.div>
  )
}
