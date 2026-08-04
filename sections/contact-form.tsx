"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Send } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [successMsg, setSuccessMsg] = useState("")

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSuccessMsg("")

    const form = e.currentTarget
    const formData = new FormData(form)

    try {
      const res = await fetch("https://formsubmit.co/ajax/shauryatiwari120@gmail.com", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: formData,
      })

      if (res.ok) {
        setSuccessMsg("✅ Message sent successfully!")
        form.reset()
      } else {
        setSuccessMsg("❌ Failed to send message. Please try again.")
      }
    } catch (error) {
      console.error(error)
      setSuccessMsg("❌ Something went wrong. Please try again.")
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

        {successMsg && (
          <p className="mt-4 text-center text-sm text-emerald-600 font-medium">{successMsg}</p>
        )}
      </div>
    </motion.div>
  )
}
