import * as React from "react"
import { BellRing, RefreshCw, Zap } from "lucide-react"

const CAPABILITIES = [
  {
    icon: Zap,
    title: "Rapid Diopter Entry",
    copy: "Sphere, cylinder, and axis in a few taps with live inventory checks.",
  },
  {
    icon: BellRing,
    title: "Surfacing & Courier Alerts",
    copy: "Know when a batch clears QC or leaves with the runner.",
  },
  {
    icon: RefreshCw,
    title: "Multi-Screen Sync",
    copy: "Start on mobile while consulting; finish on the counter browser.",
  },
] as const

export function AppDownloadSection() {
  return (
    <section className="w-full border-b border-[#F0A132]/10 px-6 py-24 lg:px-12" id="dock">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <div className="mb-3 font-mono text-xs tracking-widest text-[#F0A132] uppercase">
            [ GET THE APPS ]
          </div>
          <h2 className="font-heading mb-4 text-4xl font-normal tracking-tight text-[#EAF0FA] sm:text-5xl">
            Take Your Counter Anywhere.
          </h2>
          <p className="text-base leading-relaxed text-[#AAB2C0]">
            Instant lens lookup, live batch tracking, and fast ordering on the phone you already
            carry, synced with your desk.
          </p>
        </div>

        {/* 3 capability tiles */}
        <div className="mb-14 grid grid-cols-1 gap-5 md:grid-cols-3">
          {CAPABILITIES.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.title}
                className="flex flex-col rounded-2xl border border-[#F0A132]/25 bg-[#0F1620] p-6 transition-all hover:border-[#F0A132]/45"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-[#F0A132] bg-[#0B0F14] text-[#F0A132] shadow-[0_0_18px_rgba(240,161,50,0.25)]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mb-2 text-base font-semibold text-[#EAF0FA]">{item.title}</h3>
                <p className="text-sm leading-relaxed text-[#AAB2C0]">{item.copy}</p>
              </div>
            )
          })}
        </div>

        {/* Download row: stores + QR */}
        <div className="flex flex-col items-center justify-between gap-10 rounded-3xl border border-white/8 bg-[#0F1620]/50 px-8 py-10 sm:px-10 lg:flex-row lg:items-center">
          <div className="flex flex-col items-center gap-5 lg:items-start">
            <div>
              <h3 className="font-heading mb-2 text-center text-2xl font-normal text-[#EAF0FA] lg:text-left">
                Get the DrishX App
              </h3>
              <p className="max-w-md text-center text-sm text-[#AAB2C0] lg:text-left">
                Download for iOS or Android, then keep the same shop account on web.
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-4 lg:justify-start">
              <a
                className="inline-flex items-center gap-3 rounded-xl border border-white/10 bg-[#0B0F14] px-5 py-3.5 transition-all hover:border-[#F0A132]/40 hover:bg-[#141A24]"
                href="#"
              >
                <svg className="h-6 w-6 fill-[#F0A132]" viewBox="0 0 24 24" aria-hidden>
                  <path d="M3 20.5v-17c0-.59.34-1.11.84-1.35L13.69 12 3.84 21.85c-.5-.25-.84-.76-.84-1.35m13.81-5.38L6.05 21.34l8.49-8.49 2.27 2.27m3.35-4.31c.34.27.59.69.59 1.19s-.22.9-.57 1.18l-2.29 1.32-2.5-2.5 2.5-2.5 2.27 1.31M6.05 2.66l10.76 6.22-2.27 2.27L6.05 2.66z" />
                </svg>
                <div className="text-left">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] leading-tight tracking-wider text-[#AAB2C0] uppercase">
                      Get it on
                    </span>
                    <span className="rounded-full border border-[#F0A132]/30 bg-[#F0A132]/15 px-1.5 py-0.5 text-[9px] font-medium tracking-wide text-[#F0A132] uppercase">
                      Coming Soon
                    </span>
                  </div>
                  <div className="text-sm font-semibold text-[#EAF0FA]">Google Play</div>
                </div>
              </a>

              <a
                className="inline-flex items-center gap-3 rounded-xl border border-white/10 bg-[#0B0F14] px-5 py-3.5 transition-all hover:border-[#F0A132]/40 hover:bg-[#141A24]"
                href="#"
              >
                <svg className="h-6 w-6 fill-[#F0A132]" viewBox="0 0 24 24" aria-hidden>
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.61-.75 1.04-1.8 1.01-2.87-.92.04-2.05.62-2.7 1.39-.57.66-.99 1.72-.94 2.76 1.04.08 2.02-.53 2.63-1.28" />
                </svg>
                <div className="text-left">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] leading-tight tracking-wider text-[#AAB2C0] uppercase">
                      Download on the
                    </span>
                    <span className="rounded-full border border-[#F0A132]/30 bg-[#F0A132]/15 px-1.5 py-0.5 text-[9px] font-medium tracking-wide text-[#F0A132] uppercase">
                      Coming Soon
                    </span>
                  </div>
                  <div className="text-sm font-semibold text-[#EAF0FA]">App Store</div>
                </div>
              </a>
            </div>
          </div>

          <div className="flex flex-col items-center gap-3">
            <div className="relative flex h-44 w-44 items-center justify-center rounded-2xl border border-[#F0A132]/40 bg-[#0B0F14] p-2.5 shadow-[0_0_30px_rgba(240,161,50,0.1)]">
              <div className="absolute top-1.5 left-1.5 h-2.5 w-2.5 border-t-2 border-l-2 border-[#F0A132]" />
              <div className="absolute top-1.5 right-1.5 h-2.5 w-2.5 border-t-2 border-r-2 border-[#F0A132]" />
              <div className="absolute bottom-1.5 left-1.5 h-2.5 w-2.5 border-b-2 border-l-2 border-[#F0A132]" />
              <div className="absolute right-1.5 bottom-1.5 h-2.5 w-2.5 border-r-2 border-b-2 border-[#F0A132]" />

              <div className="flex h-full w-full items-center justify-center rounded-xl bg-white p-2.5">
                <svg className="h-full w-full" viewBox="0 0 100 100" fill="none" aria-hidden>
                  <rect x="5" y="5" width="28" height="28" rx="4" fill="#0B0F14" />
                  <rect x="9" y="9" width="20" height="20" rx="2" fill="white" />
                  <rect x="13" y="13" width="12" height="12" rx="1" fill="#0B0F14" />
                  <rect x="67" y="5" width="28" height="28" rx="4" fill="#0B0F14" />
                  <rect x="71" y="9" width="20" height="20" rx="2" fill="white" />
                  <rect x="75" y="13" width="12" height="12" rx="1" fill="#0B0F14" />
                  <rect x="5" y="67" width="28" height="28" rx="4" fill="#0B0F14" />
                  <rect x="9" y="71" width="20" height="20" rx="2" fill="white" />
                  <rect x="13" y="75" width="12" height="12" rx="1" fill="#0B0F14" />
                  <rect x="39" y="8" width="6" height="6" fill="#0B0F14" />
                  <rect x="49" y="8" width="6" height="6" fill="#0B0F14" />
                  <rect x="39" y="18" width="6" height="6" fill="#0B0F14" />
                  <rect x="55" y="18" width="6" height="6" fill="#0B0F14" />
                  <rect x="8" y="39" width="6" height="6" fill="#0B0F14" />
                  <rect x="18" y="47" width="6" height="6" fill="#0B0F14" />
                  <rect x="28" y="39" width="6" height="6" fill="#0B0F14" />
                  <rect x="39" y="39" width="6" height="6" fill="#0B0F14" />
                  <rect x="49" y="47" width="6" height="6" fill="#0B0F14" />
                  <rect x="59" y="39" width="6" height="6" fill="#0B0F14" />
                  <rect x="69" y="47" width="6" height="6" fill="#0B0F14" />
                  <rect x="79" y="39" width="6" height="6" fill="#0B0F14" />
                  <rect x="89" y="47" width="6" height="6" fill="#0B0F14" />
                  <rect x="39" y="59" width="6" height="6" fill="#0B0F14" />
                  <rect x="49" y="69" width="6" height="6" fill="#0B0F14" />
                  <rect x="59" y="59" width="6" height="6" fill="#0B0F14" />
                  <rect x="69" y="69" width="6" height="6" fill="#0B0F14" />
                  <rect x="79" y="59" width="6" height="6" fill="#0B0F14" />
                  <rect x="89" y="79" width="6" height="6" fill="#0B0F14" />
                  <rect x="39" y="79" width="6" height="6" fill="#0B0F14" />
                  <rect x="49" y="87" width="6" height="6" fill="#0B0F14" />
                  <rect x="59" y="79" width="6" height="6" fill="#0B0F14" />
                  <rect x="69" y="87" width="6" height="6" fill="#0B0F14" />
                  <rect x="41" y="41" width="18" height="18" rx="4" fill="#0B0F14" />
                  <circle cx="50" cy="50" r="4.5" fill="#F0A132" />
                </svg>
              </div>
            </div>
            <p className="text-xs text-[#AAB2C0]">Scan to install</p>
          </div>
        </div>
      </div>
    </section>
  )
}
