import * as React from "react"
import Image from "next/image"
import { Download, ExternalLink } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative flex min-h-[calc(100vh-5rem)] w-full items-center overflow-hidden border-b border-[#F0A132]/10 px-6 py-16 lg:px-12 lg:py-24">
      {/* Caustic Ambient Glows */}
      <div className="pointer-events-none absolute top-1/4 left-1/4 h-96 w-96 rounded-full bg-[#F0A132]/10 blur-[140px]" />
      <div className="pointer-events-none absolute right-1/4 bottom-10 h-120 w-120 rounded-full bg-[#F0A132]/[0.07] blur-[160px]" />

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Left (~55%): Hero Pitch */}
        <div className="z-10 flex flex-col items-start lg:col-span-7">
          <h1 className="font-heading mb-6 text-4xl font-normal tracking-[-0.02em] text-[#EAF0FA] sm:text-5xl lg:text-[62px] lg:leading-[1.1]">
            Wholesale Optical Lenses. Ordered in Seconds, Delivered to Your Counter.
          </h1>

          <p className="mb-9 max-w-xl text-base leading-relaxed text-[#AAB2C0] sm:text-lg">
            Browse live factory inventory, order prescription and stock uncut lenses straight
            from your counter desktop or mobile phone, and track every dispatch in real time.
          </p>

          {/* CTA Group */}
          <div className="flex flex-wrap items-center gap-4">
            <a
              className="inline-flex items-center gap-2.5 rounded-lg bg-[#F0A132] px-6 py-3.5 text-sm font-semibold text-[#0B0F14] shadow-[0_4px_20px_rgba(240,161,50,0.25)] transition-all hover:bg-[#E8941F] sm:text-base"
              href="#dock"
            >
              <Download className="h-5 w-5" />
              Download Mobile App
            </a>
            <a
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-6 py-3.5 text-sm font-medium text-white/90 transition-all hover:border-[#F0A132]/40 hover:bg-[#0F1620]/50 sm:text-base"
              href="#dual-screens"
            >
              <ExternalLink className="h-4 w-4 text-[#F0A132]" />
              Open Web Portal
              <span className="rounded-full border border-[#F0A132]/30 bg-[#F0A132]/15 px-2 py-0.5 text-[10px] font-medium tracking-wide text-[#F0A132] uppercase">
                Coming Soon
              </span>
            </a>
          </div>
        </div>

        {/* Right (~45%): Cinematic Optical Glass Showcase */}
        <div className="relative flex items-center justify-center lg:col-span-5">
          <div className="optical-reticle shadow-lens-glow relative flex h-120 w-full max-w-110 flex-col items-center justify-between overflow-hidden rounded-3xl border border-[#F0A132]/20 bg-[#0F1620]/90 p-7 backdrop-blur-xl">
            {/* Shimmer Overlay */}
            <div className="lens-shimmer pointer-events-none absolute inset-0 opacity-60" />

            {/* Reticle Calibration Header */}
            <div className="z-10 flex w-full items-center justify-between font-mono text-[11px] text-[#AAB2C0]/70">
              <span className="flex items-center gap-1.5 text-[#F0A132]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F0A132]" />
                REFRACTIVE STAGE
              </span>
              <span className="rounded border border-white/10 bg-[#0B0F14]/60 px-2 py-0.5">
                Ø 75mm · AR: 99.4%
              </span>
            </div>

            {/* Optical Centerpiece */}
            <div className="relative my-auto flex h-64 w-64 items-center justify-center">
              {/* Outer Diopter Ring */}
              <div className="absolute inset-0 flex items-center justify-center rounded-full border border-[#F0A132]/25">
                <div className="h-full w-full animate-[spin_60s_linear_infinite] rounded-full border border-dashed border-[#F0A132]/30" />
              </div>
              <div className="absolute inset-4 rounded-full border border-white/10 bg-[#0B0F14]/40 backdrop-blur-sm" />

              {/* Refractive Highlight Arc */}
              <div className="pointer-events-none absolute top-6 left-10 z-20 h-12 w-24 -rotate-12 rounded-full border-t-2 border-l border-[#F0A132]/70 blur-[0.5px]" />

              {/* Optical Lens Photography */}
              <div className="relative z-10 h-52 w-52 overflow-hidden rounded-full border border-[#F0A132]/40 shadow-[0_0_30px_rgba(240,161,50,0.2)]">
                <Image
                  src="/lenses/glass.jpeg"
                  alt="DrishX precision optical lens"
                  fill
                  sizes="208px"
                  priority
                  className="object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#0B0F14]/80 via-transparent to-transparent" />
              </div>

              {/* Axis indicator */}
              <span className="absolute bottom-3 z-20 rounded-full bg-[#0B0F14]/75 px-2.5 py-0.5 font-mono text-[10px] tracking-widest text-[#F0A132]/90 backdrop-blur-sm">
                AXIS: 180° · SPH: -2.75
              </span>
            </div>

            {/* Bottom Details (Replaced with business/optical credentials) */}
            <div className="z-10 flex w-full items-center justify-between border-t border-white/6 pt-3">
              <span className="font-mono text-[11px] tracking-wider text-[#AAB2C0] uppercase">
                [ FACTORY DIRECT FULFILLMENT ]
              </span>
              <span className="rounded-md border border-[#F0A132]/30 bg-[#F0A132]/15 px-2.5 py-1 font-mono text-[10px] text-[#F0A132]">
                Instant Dispatch Ready
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
