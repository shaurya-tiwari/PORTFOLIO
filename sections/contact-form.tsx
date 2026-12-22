"use client";

import { useEffect, useRef, useState } from "react";
import { AlertCircle, CheckCircle2 } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { GSAP_EASE, gsap, prefersReducedMotion, registerGsap } from "@/lib/gsap";

const DEFAULT_ERROR_MSG = "Something went wrong. Please try again.";

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState(DEFAULT_ERROR_MSG);
  const formWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    registerGsap();
    const el = formWrapRef.current;
    if (!el || prefersReducedMotion()) return;
    if (window.innerWidth >= 1024 && el.closest("[data-h-panel]")) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll(".cf-line"),
        { y: 16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.06,
          ease: GSAP_EASE.editorial,
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus("idle");
    setErrorMsg(DEFAULT_ERROR_MSG);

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
        setErrorMsg(
          res.status < 500 && typeof data.error === "string" && data.error.trim()
            ? data.error
            : DEFAULT_ERROR_MSG
        );
        setStatus("error");
      }
    } catch {
      setErrorMsg(DEFAULT_ERROR_MSG);
      setStatus("error");
    }

    setIsSubmitting(false);
  };

  return (
    <div ref={formWrapRef} className="relative">
      <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-8 lg:space-y-5">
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

        {/* Reference 3 Swiss underline fields */}
        <div data-panel-item className="cf-line grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-8">
          <div className="space-y-0.5 sm:space-y-1">
            <label
              htmlFor="contact-name"
              className="block font-body text-[11px] sm:text-xs font-medium text-black"
            >
              Name
            </label>
            <Input
              id="contact-name"
              name="name"
              placeholder="Your name"
              autoComplete="name"
              required
              className="h-9 sm:h-11 rounded-none border-0 border-b border-black/25 bg-transparent px-0 text-xs sm:text-base text-black placeholder:text-black/30 focus:border-black focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none transition-colors duration-200"
            />
          </div>

          <div className="space-y-0.5 sm:space-y-1">
            <label
              htmlFor="contact-email"
              className="block font-body text-[11px] sm:text-xs font-medium text-black"
            >
              Email
            </label>
            <Input
              id="contact-email"
              type="email"
              name="email"
              placeholder="you@domain.com"
              autoComplete="email"
              required
              className="h-9 sm:h-11 rounded-none border-0 border-b border-black/25 bg-transparent px-0 text-xs sm:text-base text-black placeholder:text-black/30 focus:border-black focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none transition-colors duration-200"
            />
          </div>
        </div>

        <div data-panel-item className="cf-line space-y-0.5 sm:space-y-1">
          <label
            htmlFor="contact-subject"
            className="block font-body text-[11px] sm:text-xs font-medium text-black"
          >
            Subject
          </label>
          <Input
            id="contact-subject"
            name="subject"
            placeholder="What's this about?"
            required
            className="h-9 sm:h-11 rounded-none border-0 border-b border-black/25 bg-transparent px-0 text-xs sm:text-base text-black placeholder:text-black/30 focus:border-black focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none transition-colors duration-200"
          />
        </div>

        <div data-panel-item className="cf-line space-y-0.5 sm:space-y-1">
          <label
            htmlFor="contact-message"
            className="block font-body text-[11px] sm:text-xs font-medium text-black"
          >
            Message
          </label>
          <Textarea
            id="contact-message"
            name="message"
            placeholder="Brief note on what you have in mind…"
            rows={2}
            required
            className="resize-y min-h-[64px] sm:min-h-[88px] lg:min-h-[64px] rounded-none border-0 border-b border-black/25 bg-transparent px-0 py-2 sm:py-2.5 text-xs sm:text-base text-black placeholder:text-black/30 focus:border-black focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none transition-colors duration-200"
          />
        </div>

        <div data-panel-item className="cf-line pt-1 sm:pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center justify-center rounded-full bg-[#111111] px-6 py-2.5 sm:px-8 sm:py-3 font-body text-xs sm:text-sm font-medium text-white hover:bg-[#FB9C28] hover:text-black active:translate-y-px disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#FB9C28] focus-visible:outline-offset-2 motion-reduce:transition-none"
          >
            {isSubmitting ? "Sending…" : "Submit"}
          </button>
        </div>
      </form>

      {status === "success" && (
        <div
          role="status"
          className="mt-6 rounded-2xl border border-black/[0.1] bg-[#f4f3ef] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2
              className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div>
              <p className="font-editorial text-xl text-black">
                Message received.
              </p>
              <p className="font-body text-xs text-black/60">
                Thank you for writing—expect a reply shortly.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="rounded-full border border-black/20 px-4 py-1.5 font-body text-xs text-black hover:bg-black hover:text-white transition-colors self-start sm:self-center"
          >
            Send another
          </button>
        </div>
      )}

      {status === "error" && (
        <p
          role="alert"
          className="mt-5 flex items-center gap-2 text-sm text-red-700 font-medium border-b border-red-300 pb-2"
        >
          <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{errorMsg}</span>
        </p>
      )}
    </div>
  );
}
