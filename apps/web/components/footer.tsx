import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { SAAS_SITE_URL } from "@/lib/site-links"

export function Footer() {
  return (
    <footer className="w-full border-t border-[#F0A132]/10 bg-[#0B0F14]">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-8 sm:flex-row sm:items-end sm:justify-between lg:px-12">
        <div className="flex flex-col gap-3">
          <Image
            src="/drishx-logo-full.png"
            alt="DrishX"
            width={130}
            height={43}
            className="h-8 w-auto object-contain"
          />
          <p className="text-xs text-[#AAB2C0]/60">© 2026 DrishX. All rights reserved.</p>
        </div>

        <div className="flex flex-col gap-3 sm:items-end">
          <a
            className="text-sm text-[#EAF0FA] transition-colors hover:text-[#F0A132]"
            href="mailto:contact@drishx.com"
          >
            contact@drishx.com
          </a>
          <div className="flex flex-wrap gap-5 text-xs text-[#AAB2C0]">
            <Link className="transition-colors hover:text-[#EAF0FA]" href="/privacy">
              Privacy Policy
            </Link>
            <Link className="transition-colors hover:text-[#EAF0FA]" href="/terms">
              Terms &amp; Conditions
            </Link>
            <a
              className="inline-flex items-center gap-1 text-[#F0A132] transition-colors hover:text-[#E8941F]"
              href={SAAS_SITE_URL}
              rel="noopener noreferrer"
              target="_blank"
            >
              White-Label SaaS
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
