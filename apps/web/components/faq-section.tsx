"use client"

import * as React from "react"
import { ChevronDown } from "lucide-react"
import { cn } from "@workspace/ui/lib/utils"

const FAQS = [
  {
    id: "who",
    question: "Who is DrishX for?",
    answer:
      "Optical retailers, dispensaries, and eye-care shops that order uncut lenses and Rx work from a wholesale desk. It is built for the counter, not for end consumers.",
  },
  {
    id: "app-web",
    question: "Do I need both the mobile app and the web portal?",
    answer:
      "No. Use whichever fits the moment. Many shops start an order on the phone during a consultation and finish review or invoicing on the desktop browser. One shop account stays in sync.",
  },
  {
    id: "account",
    question: "How do I get a shop account?",
    answer:
      "Reach the desk through the contact form, email, or WhatsApp. We onboard verified optical shops, share catalog access, and help you set up the app and web portal.",
  },
  {
    id: "dispatch",
    question: "How fast can stock and Rx orders ship?",
    answer:
      "Ready stock blanks often move same-day when ordered before cutoff. Custom progressive and high-power Rx jobs follow lab surfacing times, typically within about a day, depending on the job.",
  },
  {
    id: "moq",
    question: "Is there a minimum order quantity?",
    answer:
      "There is no forced minimum commitment to open an account. Order what your counter needs, from a few pairs to bulk restocks, according to your shop volume.",
  },
  {
    id: "tracking",
    question: "Can I track orders after I place them?",
    answer:
      "Yes. Follow batches from lab pick through coating, QC, and courier dispatch in the app or web portal, with updates as the order moves.",
  },
] as const

export function FaqSection() {
  const [openId, setOpenId] = React.useState<string | null>(FAQS[0].id)

  return (
    <section className="w-full border-b border-[#F0A132]/10 px-6 py-24 lg:px-12" id="faq">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <div className="mb-3 font-mono text-xs tracking-widest text-[#F0A132] uppercase">
            [ FAQ ]
          </div>
          <h2 className="font-heading mb-4 text-4xl font-normal tracking-tight text-[#EAF0FA] sm:text-5xl">
            Questions Shops Ask First.
          </h2>
          <p className="text-base leading-relaxed text-[#AAB2C0]">
            Straight answers on accounts, apps, dispatch, and how DrishX fits your counter.
          </p>
        </div>

        <div className="mx-auto max-w-3xl divide-y divide-white/8 border-y border-white/8">
          {FAQS.map((item) => {
            const isOpen = openId === item.id
            return (
              <div key={item.id}>
                <button
                  aria-controls={`faq-panel-${item.id}`}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-[#F0A132]"
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                >
                  <span
                    className={cn(
                      "text-base font-semibold sm:text-lg",
                      isOpen ? "text-[#F0A132]" : "text-[#EAF0FA]"
                    )}
                  >
                    {item.question}
                  </span>
                  <ChevronDown
                    className={cn(
                      "h-5 w-5 shrink-0 text-[#AAB2C0] transition-transform duration-200",
                      isOpen && "rotate-180 text-[#F0A132]"
                    )}
                  />
                </button>
                <div
                  className={cn(
                    "grid transition-[grid-template-rows] duration-200 ease-out",
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  )}
                  id={`faq-panel-${item.id}`}
                >
                  <div className="overflow-hidden">
                    <p className="pb-5 pr-8 text-sm leading-relaxed text-[#AAB2C0] sm:text-base">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <p className="mx-auto mt-10 max-w-3xl text-center text-sm text-[#AAB2C0]">
          Still need something specific?{" "}
          <a
            className="font-medium text-[#F0A132] transition-colors hover:text-[#E8941F]"
            href="#wholesale-contact"
          >
            Talk to the desk
          </a>
          .
        </p>
      </div>
    </section>
  )
}
