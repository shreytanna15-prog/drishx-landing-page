import * as React from "react"
import { ArrowUpRight, Globe, LayoutDashboard, Smartphone } from "lucide-react"
import { SAAS_SITE_URL } from "@/lib/site-links"

const DELIVERABLES = [
  {
    icon: LayoutDashboard,
    title: "Admin Panel & Lens ERP",
    description: "Power-wise inventory, purchase orders, GST invoices, and party billing ledgers.",
  },
  {
    icon: Globe,
    title: "Customer & Staff Web Portal",
    description: "Retail catalog, wholesale power matrix, RX ordering, and fulfillment views.",
  },
  {
    icon: Smartphone,
    title: "Branded Mobile App",
    description: "iOS and Android apps for counter buyers and warehouse staff with offline support.",
  },
] as const

export function ServicesSection() {
  return (
    <section
      className="w-full border-b border-[#F0A132]/10 px-6 py-16 lg:px-12 lg:py-20"
      id="services"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left: Pitch + CTA */}
        <div className="flex flex-col items-start lg:col-span-7">
          <div className="mb-3 font-mono text-xs tracking-widest text-[#F0A132] uppercase">
            [ DRISHX SERVICES ]
          </div>
          <h2 className="font-heading mb-4 text-3xl font-normal tracking-tight text-[#EAF0FA] sm:text-4xl">
            Want This Entire Platform Under Your Own Brand?
          </h2>
          <p className="mb-7 max-w-xl text-sm leading-relaxed text-[#AAB2C0] sm:text-base">
            The same B2B ordering engine, power-wise stock matrix, and dispatch workflow powering
            DrishX is available as a white-label SaaS for optical wholesalers and lens labs.
          </p>
          <a
            className="inline-flex items-center gap-2 rounded-lg bg-[#F0A132] px-5 py-3 text-sm font-semibold text-[#0B0F14] shadow-[0_4px_20px_rgba(240,161,50,0.22)] transition-colors hover:bg-[#E8941F]"
            href={SAAS_SITE_URL}
            rel="noopener noreferrer"
            target="_blank"
          >
            Explore White-Label SaaS
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        {/* Right: Elevated Deliverables Card */}
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-2xl border border-white/8 bg-[#0F1620]">
            {DELIVERABLES.map((item, index) => {
              const Icon = item.icon
              return (
                <div
                  key={item.title}
                  className={
                    index > 0
                      ? "flex items-start gap-4 border-t border-white/8 p-5"
                      : "flex items-start gap-4 p-5"
                  }
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#F0A132]/25 bg-[#F0A132]/10 text-[#F0A132]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-[#EAF0FA]">{item.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#AAB2C0]">
                      {item.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
