"use client";

import { useEffect, useRef, useState } from "react";
import { AlertCircle, CheckCircle2, Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { GSAP_EASE, gsap, prefersReducedMotion, registerGsap } from "@/lib/gsap";

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    registerGsap();
    const card = cardRef.current;
    if (!card || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: card,
          start: "top 88%",
          once: true,
        },
      });

      tl.fromTo(
        card,
        { y: 24, opacity: 0, clipPath: "inset(0% 0% 8% 0%)" },
        {
          y: 0,
          opacity: 1,
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 0.72,
          ease: GSAP_EASE.editorial,
        }
      ).fromTo(
        card.querySelectorAll(".cf-step"),
        { y: 12, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.45,
          stagger: 0.055,
          ease: GSAP_EASE.settle,
        },
        "-=0.4"
      );
    }, card);

    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus("idle");

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          subject: formData.get("subject"),
          message: formData.get("message"),
          _honeypot: formData.get("_honeypot"),
        }),
      });

      if (res.ok) {
        setStatus("success");
        form.reset();
      } else {
        const data = await res.json().catch(() => ({}));
        console.error("[Contact]", data.error);
        setStatus("error");
      }
    } catch (error) {
      console.error("[Contact] Network error:", error);
      setStatus("error");
    }

    setIsSubmitting(false);
  };

  return (
    <div
      ref={cardRef}
      className="relative border border-black/[0.12] bg-white p-6 sm:p-8 md:p-10 transition-[border-color] duration-200 hover:border-black/25"
    >
      <span
        aria-hidden="true"
        className="absolute -top-px -left-px w-4 h-4 border-t-2 border-l-2 border-[#FB9C28]"
      />
      <span
        aria-hidden="true"
        className="absolute -bottom-px -right-px w-4 h-4 border-b-2 border-r-2 border-[#FB9C28]"
      />

      <h3 className="cf-step font-editorial text-2xl sm:text-3xl mb-2 tracking-[-0.02em] text-black">
        Send a note
      </h3>
      <p className="cf-step font-body text-black/55 text-sm mb-8">
        Direct messages land in my inbox. Expect a reply within a day.
      </p>

      <form onSubmit={handleSubmit} className="space-y-5">
        <input
          type="text"
          name="_honeypot"
          tabIndex={-1}
          aria-hidden="true"
          style={{
            position: "absolute",
            opacity: 0,
            pointerEvents: "none",
            height: 0,
          }}
          autoComplete="off"
        />

        <div className="cf-step grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="space-y-1.5">
            <label
              htmlFor="contact-name"
              className="block font-code text-[11px] text-black/55"
            >
              Name
            </label>
            <Input
              id="contact-name"
              name="name"
              placeholder="Your name"
              autoComplete="name"
              required
              className="h-11 bg-[#f7f6f3] border-black/[0.12] hover:border-black/25 focus:bg-white focus:border-[#FB9C28] focus-visible:outline-2 focus-visible:outline-[#FB9C28] focus-visible:outline-offset-0 text-foreground transition-[background-color,border-color] duration-200 rounded-none px-3.5 motion-reduce:transition-none"
            />
          </div>
          <div className="space-y-1.5">
            <label
              htmlFor="contact-email"
              className="block font-code text-[11px] text-black/55"
            >
              Email
            </label>
            <Input
              id="contact-email"
              type="email"
              name="email"
              placeholder="name@example.com"
              autoComplete="email"
              required
              className="h-11 bg-[#f7f6f3] border-black/[0.12] hover:border-black/25 focus:bg-white focus:border-[#FB9C28] focus-visible:outline-2 focus-visible:outline-[#FB9C28] focus-visible:outline-offset-0 text-foreground transition-[background-color,border-color] duration-200 rounded-none px-3.5 motion-reduce:transition-none"
            />
          </div>
        </div>

        <div className="cf-step space-y-1.5">
          <label
            htmlFor="contact-subject"
            className="block font-code text-[11px] text-black/55"
          >
            Subject
          </label>
          <Input
            id="contact-subject"
            name="subject"
            placeholder="Internship, freelance project, or collaboration"
            required
            className="h-11 bg-[#f7f6f3] border-black/[0.12] hover:border-black/25 focus:bg-white focus:border-[#FB9C28] focus-visible:outline-2 focus-visible:outline-[#FB9C28] focus-visible:outline-offset-0 text-foreground transition-[background-color,border-color] duration-200 rounded-none px-3.5 motion-reduce:transition-none"
          />
        </div>

        <div className="cf-step space-y-1.5">
          <label
            htmlFor="contact-message"
            className="block font-code text-[11px] text-black/55"
          >
            Message
          </label>
          <Textarea
            id="contact-message"
            name="message"
            placeholder="Tell me about the role or project…"
            rows={4}
            required
            className="resize-y min-h-[112px] bg-[#f7f6f3] border-black/[0.12] hover:border-black/25 focus:bg-white focus:border-[#FB9C28] focus-visible:outline-2 focus-visible:outline-[#FB9C28] focus-visible:outline-offset-0 text-foreground transition-[background-color,border-color] duration-200 rounded-none px-3.5 py-3 motion-reduce:transition-none"
          />
        </div>

        <div className="cf-step">
          <Button
            type="submit"
            className="group w-full h-12 rounded-none bg-black hover:bg-[#FB9C28] hover:text-black active:translate-y-px disabled:opacity-55 disabled:cursor-not-allowed text-white font-body font-semibold text-sm sm:text-base transition-[background-color,color,transform] duration-200 focus-visible:outline-2 focus-visible:outline-[#FB9C28] focus-visible:outline-offset-2 motion-reduce:transition-none motion-reduce:transform-none"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <span className="motion-safe:animate-pulse">Sending…</span>
            ) : (
              <span className="flex items-center justify-center gap-2">
                Send Message
                <Send className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200 motion-reduce:transform-none" />
              </span>
            )}
          </Button>
        </div>
      </form>

      {status === "success" && (
        <div
          role="status"
          className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-white/95 p-6 text-center"
        >
          <div className="w-12 h-12 bg-emerald-100 text-emerald-700 flex items-center justify-center mb-4">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <h4 className="font-editorial text-2xl text-black mb-2">
            Message received
          </h4>
          <p className="font-body text-black/60 max-w-[260px] mb-6 text-sm">
            Thanks for reaching out. I’ll respond shortly.
          </p>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="border border-black/20 px-4 py-2 text-xs font-medium text-black/80 hover:border-black hover:text-black transition-colors focus-visible:outline-2 focus-visible:outline-[#FB9C28] focus-visible:outline-offset-2"
          >
            Send another message
          </button>
        </div>
      )}

      {status === "error" && (
        <p
          role="alert"
          className="mt-5 flex items-center justify-center gap-2 text-center text-sm text-red-700 font-medium bg-red-50 border border-red-200 py-3 px-4"
        >
          <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Failed to send. Please try again or email me directly.</span>
        </p>
      )}
    </div>
  );
}
