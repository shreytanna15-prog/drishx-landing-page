"use client"

import * as React from "react"
import { Loader2, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react"
import { BACKEND_URL } from "@/lib/site-links"

export function ContactSection() {
  const [formData, setFormData] = React.useState({
    name: "",
    email: "",
    shopName: "",
    message: "",
    website: "",
  })
  const [submitting, setSubmitting] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)
  const [submitted, setSubmitted] = React.useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (submitting) return
    setSubmitting(true)
    setError(null)
    try {
      const response = await fetch(`${BACKEND_URL}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, source: "DrishX Wholesale Landing Page" }),
      })
      const result = (await response.json().catch(() => null)) as
        | { ok?: boolean; error?: string }
        | null
      if (!response.ok) {
        setError(result?.error || "Unable to send your message right now. Please try again.")
        return
      }
      setSubmitted(true)
    } catch {
      setError("Network error while sending your message. Please try again.")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section
      className="w-full border-b border-[#F0A132]/10 px-6 py-24 lg:px-12"
      id="wholesale-contact"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <div className="mb-3 font-mono text-xs tracking-widest text-[#F0A132] uppercase">
            [ REACH THE DESK ]
          </div>
          <h2 className="font-heading mb-4 text-4xl font-normal tracking-tight text-[#EAF0FA] sm:text-5xl">
            Talk to the Desk.
          </h2>
          <p className="text-base leading-relaxed text-[#AAB2C0]">
            Bulk onboarding, catalog pricing, or a quick question. Reach us directly or leave a
            short note.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Card 1: Direct details */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#F0A132]/25 bg-[#0F1620] p-8 sm:p-10 lg:col-span-5">
            <div>
              <h3 className="font-heading mb-2 text-2xl font-normal text-[#EAF0FA]">
                Reach us directly
              </h3>
              <p className="mb-10 text-sm leading-relaxed text-[#AAB2C0]">
                Prefer a call or chat? Use the channels below. We typically reply the same
                business day.
              </p>

              <div className="space-y-6">
                <a
                  className="group flex items-start gap-4 transition-colors"
                  href="mailto:naman@drishx.com"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#F0A132]/35 bg-[#0B0F14] text-[#F0A132]">
                    <Mail className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-sm font-medium text-[#AAB2C0]">Email</span>
                    <span className="mt-0.5 block text-base font-semibold text-[#EAF0FA] group-hover:text-[#F0A132]">
                      naman@drishx.com
                    </span>
                  </span>
                </a>

                <a
                  className="group flex items-start gap-4 transition-colors"
                  href="tel:+918130203859"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#F0A132]/35 bg-[#0B0F14] text-[#F0A132]">
                    <Phone className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-sm font-medium text-[#AAB2C0]">Phone</span>
                    <span className="mt-0.5 block text-base font-semibold text-[#EAF0FA] group-hover:text-[#F0A132]">
                      +91 8130203859
                    </span>
                    <span className="mt-1 block text-xs text-[#AAB2C0]">
                      Mon-Sat, 9:00 AM - 9:00 PM
                    </span>
                  </span>
                </a>

                <a
                  className="group flex items-start gap-4 transition-colors"
                  href="https://wa.me/918130203859?text=Hi%2C%20I%20am%20coming%20from%20DrishX%20product%20%2F%20DrishX%20services."
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#F0A132]/35 bg-[#0B0F14] text-[#F0A132]">
                    <MessageCircle className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-sm font-medium text-[#AAB2C0]">WhatsApp</span>
                    <span className="mt-0.5 block text-base font-semibold text-[#EAF0FA] group-hover:text-[#F0A132]">
                      Chat with the desk
                    </span>
                  </span>
                </a>

                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#F0A132]/35 bg-[#0B0F14] text-[#F0A132]">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-sm font-medium text-[#AAB2C0]">Address</span>
                    <span className="mt-0.5 block text-sm leading-relaxed font-medium text-[#EAF0FA]">
                      1/6858 East Rohtash Nagar, Shahdara, Delhi - 110032
                    </span>
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Simple form */}
          <div className="rounded-3xl border border-white/8 bg-[#0F1620] p-8 sm:p-10 lg:col-span-7">
            <h3 className="font-heading mb-2 text-2xl font-normal text-[#EAF0FA]">
              Send a message
            </h3>
            <p className="mb-8 text-sm text-[#AAB2C0]">
              A few details are enough. We&apos;ll follow up by email.
            </p>

            {submitted ? (
              <div className="flex min-h-64 flex-col items-start justify-center">
                <p className="text-lg font-semibold text-[#EAF0FA]">Message sent.</p>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#AAB2C0]">
                  Thanks. We&apos;ll get back to you shortly at the email you provided.
                </p>
                <button
                  className="mt-6 text-sm font-medium text-[#F0A132] transition-colors hover:text-[#E8941F]"
                  type="button"
                  onClick={() => {
                    setSubmitted(false)
                    setError(null)
                    setFormData({
                      name: "",
                      email: "",
                      shopName: "",
                      message: "",
                      website: "",
                    })
                  }}
                >
                  Send another
                </button>
              </div>
            ) : (
              <form className="space-y-5" onSubmit={handleSubmit}>
                <input
                  aria-hidden="true"
                  autoComplete="off"
                  className="hidden"
                  name="website"
                  tabIndex={-1}
                  type="text"
                  value={formData.website}
                  onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                />
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      className="mb-2 block text-sm font-medium text-[#EAF0FA]"
                      htmlFor="contact-name"
                    >
                      Name
                    </label>
                    <input
                      className="w-full rounded-xl border border-white/10 bg-[#0B0F14] px-4 py-3 text-sm text-[#EAF0FA] placeholder:text-[#AAB2C0]/40 outline-none transition-colors focus:border-[#F0A132]"
                      id="contact-name"
                      name="name"
                      placeholder="Your name"
                      required
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                  <div>
                    <label
                      className="mb-2 block text-sm font-medium text-[#EAF0FA]"
                      htmlFor="contact-email"
                    >
                      Email
                    </label>
                    <input
                      className="w-full rounded-xl border border-white/10 bg-[#0B0F14] px-4 py-3 text-sm text-[#EAF0FA] placeholder:text-[#AAB2C0]/40 outline-none transition-colors focus:border-[#F0A132]"
                      id="contact-email"
                      name="email"
                      placeholder="you@shop.com"
                      required
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                </div>

                <div>
                  <label
                    className="mb-2 block text-sm font-medium text-[#EAF0FA]"
                    htmlFor="contact-shop"
                  >
                    Shop name <span className="font-normal text-[#AAB2C0]">(optional)</span>
                  </label>
                  <input
                    className="w-full rounded-xl border border-white/10 bg-[#0B0F14] px-4 py-3 text-sm text-[#EAF0FA] placeholder:text-[#AAB2C0]/40 outline-none transition-colors focus:border-[#F0A132]"
                    id="contact-shop"
                    name="shopName"
                    placeholder="e.g. VisionCraft Optics"
                    type="text"
                    value={formData.shopName}
                    onChange={(e) => setFormData({ ...formData, shopName: e.target.value })}
                  />
                </div>

                <div>
                  <label
                    className="mb-2 block text-sm font-medium text-[#EAF0FA]"
                    htmlFor="contact-message"
                  >
                    Message
                  </label>
                  <textarea
                    className="min-h-32 w-full resize-y rounded-xl border border-white/10 bg-[#0B0F14] px-4 py-3 text-sm text-[#EAF0FA] placeholder:text-[#AAB2C0]/40 outline-none transition-colors focus:border-[#F0A132]"
                    id="contact-message"
                    name="message"
                    placeholder="How can we help?"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  />
                </div>

                {error ? (
                  <p
                    role="alert"
                    className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200"
                  >
                    {error}
                  </p>
                ) : null}

                <button
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#F0A132] py-3.5 text-sm font-semibold text-[#0B0F14] transition-all hover:bg-[#E8941F] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:px-8"
                  disabled={submitting}
                  type="submit"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Send message
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
