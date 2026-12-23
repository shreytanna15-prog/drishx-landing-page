import type { Metadata } from "next"
import { LegalPageShell, type LegalSection } from "@/components/legal-page-shell"

export const metadata: Metadata = {
  title: "Terms & Conditions | DrishX",
  description:
    "Terms and conditions governing B2B wholesale optical-lens accounts, ordering, pricing, fulfillment, returns, and liability on DrishX.",
  alternates: {
    canonical: "/terms",
  },
  openGraph: {
    title: "Terms & Conditions | DrishX",
    description:
      "Terms and conditions governing B2B wholesale optical-lens accounts, ordering, pricing, fulfillment, returns, and liability on DrishX.",
    url: "https://www.drishx.com/terms",
    type: "website",
  },
}

const SECTIONS: LegalSection[] = [
  {
    id: "agreement",
    title: "1. Agreement to terms",
    paragraphs: [
      'These Terms & Conditions ("Terms") govern access to and use of the DrishX website (https://drishx.com), mobile application, ordering portals, and related B2B optical wholesale services (together, the "Services") operated by Manisha Gupta, a sole proprietor carrying on business under the trade name DrishX ("DrishX", "we", "us", or "our").',
      "By creating an account, accessing the Services, or placing an order, you accept these Terms on behalf of the optical business you represent and confirm that you are authorised to bind that business.",
    ],
  },
  {
    id: "eligibility",
    title: "2. B2B scope, eligibility, and accounts",
    paragraphs: [
      "DrishX is a business-to-business (B2B) wholesale platform built for verified optical shops, retailers, clinics, and trade buyers. It is not intended for direct consumer retail purchases or use by minors.",
    ],
    bullets: [
      "Account approval: Registration requires accurate business, contact, delivery, and tax details (including GSTIN where applicable). Ordering access is enabled only after administrative verification and approval.",
      "Account security: You are responsible for safeguarding login credentials and OTPs, and for all orders and actions performed by your authorised staff or representatives.",
      "Representative data: Where you submit personal or contact details of staff or end-customers, you confirm that you have obtained all permissions and notices required under applicable Indian law, including the Digital Personal Data Protection Act, 2023.",
    ],
  },
  {
    id: "orders-and-specs",
    title: "3. Product catalog, optical specifications, and orders",
    paragraphs: [
      "Catalog availability, lens families, coatings, power ranges (SPH, CYL, AXIS, ADD), and dispatch estimates are subject to live inventory and procurement or lab capacity.",
      "DrishX is a wholesale lens supplier, not a medical practitioner. We do not examine patients, diagnose eye conditions, or independently certify the clinical accuracy of any prescription or lens power entered by a buyer. You are solely responsible for verifying all lens specifications, quantities, eye selections, and delivery addresses before placing an order.",
    ],
  },
  {
    id: "pricing-and-billing",
    title: "4. Pricing, GST, invoices, and payment terms",
    paragraphs: [
      "Catalog prices are quoted per pair unless stated otherwise and exclude applicable Goods and Services Tax (GST) and shipping charges unless explicitly shown on the order summary.",
    ],
    bullets: [
      "Pricing and adjustments: Applicable customer pricing tiers, administrator-approved per-order adjustments, and GST breakdowns are recorded on the order summary and generated tax invoice.",
      "Settlement: No online payment gateway is currently integrated into the Services. Payments are settled offline or through approved B2B invoicing arrangements and recorded against your account ledger.",
      "Account holds: DrishX reserves the right to pause new orders or dispatch if an account has overdue balances, unverified tax details, or unresolved billing disputes.",
    ],
  },
  {
    id: "fulfillment-and-returns",
    title: "5. Fulfillment, dispatch, returns, and credit notes",
    paragraphs: [
      "Dispatch timelines depend on whether items are fulfilled from ready stock or require procurement. Risk of loss passes upon handover to the designated carrier or delivery representative, subject to agreed trade terms.",
    ],
    bullets: [
      "Return requests: Return or replacement requests must be submitted within the applicable return window with accurate reason codes, power details, and supporting photos where requested.",
      "Credit notes: Approved returns are inspected and settled via credit notes or replacements in accordance with our return policy. Custom-procured or altered lenses may not be eligible for return unless defective or incorrectly supplied.",
    ],
  },
  {
    id: "acceptable-use",
    title: "6. Acceptable use and suspension",
    paragraphs: ["When using DrishX, you agree not to:"],
    bullets: [
      "Submit false business, GSTIN, or identity details during onboarding or verification.",
      "Attempt unauthorised access to any account, API, pricing data, or administrative system.",
      "Scrape, copy, resell, or redistribute catalog data, pricing, or platform access without written consent.",
      "Use the Services in any manner that violates Indian law or disrupts other buyers or platform operations.",
    ],
  },
  {
    id: "intellectual-property",
    title: "7. Intellectual property",
    paragraphs: [
      "All trademarks, trade names (including DrishX), logos, software, interfaces, and catalog materials in the Services are owned by DrishX or its licensors. You receive a limited, non-exclusive, revocable right to use the Services solely for your legitimate B2B optical purchasing operations.",
    ],
  },
  {
    id: "liability",
    title: "8. Disclaimers and limitation of liability",
    paragraphs: [
      'The Services are provided on an "as is" and "as available" basis. While we strive for accurate stock levels and reliable uptime, uninterrupted or error-free operation is not guaranteed.',
      "To the maximum extent permitted by applicable law, DrishX shall not be liable for indirect, incidental, consequential, or lost-profit damages arising from use of the Services, carrier delays, or network outages. DrishX's aggregate liability for any claim relating to a specific order shall not exceed the invoice amount actually paid to DrishX for that order.",
    ],
  },
  {
    id: "governing-law",
    title: "9. Governing law and jurisdiction",
    paragraphs: [
      "These Terms are governed by the laws of India. Any disputes arising out of or relating to these Terms or the Services shall be subject to the exclusive jurisdiction of the competent courts at Delhi, India.",
    ],
  },
  {
    id: "changes-and-contact",
    title: "10. Changes and contact",
    paragraphs: [
      "We may update these Terms from time to time to reflect operational, commercial, or legal changes. The updated version will be published at https://drishx.com/terms with a revised date, and continued use of the Services constitutes acceptance of the updated Terms.",
      "For questions, billing inquiries, or grievances regarding these Terms:",
    ],
    bullets: [
      "Service provider: Manisha Gupta, sole proprietor trading as DrishX",
      "Grievance / Contact person: Naman Gupta, Co-Founder",
      "Contact email: naman@drishx.com",
      "Telephone: +91 8130203859",
      "Address: 1/6858 East Rohtash Nagar, Shahdara, Delhi - 110032, India",
    ],
  },
]

export default function TermsAndConditionsPage() {
  return (
    <LegalPageShell
      caption="[ TERMS & CONDITIONS ]"
      title="Terms & Conditions"
      summary="Terms governing B2B wholesale optical-lens accounts, ordering, pricing, fulfillment, returns, and liability on DrishX."
      updatedAt="December 23, 2026"
      sections={SECTIONS}
    />
  )
}
