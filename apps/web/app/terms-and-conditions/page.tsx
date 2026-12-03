import type { Metadata } from "next"
import { LegalPageShell, type LegalSection } from "@/components/legal-page-shell"

export const metadata: Metadata = {
  title: "Terms & Conditions | DrishX",
  description: "Terms of use for the DrishX optical wholesale platform, apps, and related services.",
}

const SECTIONS: LegalSection[] = [
  {
    id: "agreement",
    title: "Agreement to terms",
    paragraphs: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. These Terms & Conditions govern access to and use of the DrishX website, mobile application, and wholesale ordering services. Placeholder text will be replaced with counsel-approved language before public launch.",
      "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. By creating a shop account or placing an order through DrishX, you agree to these terms on behalf of your optical business.",
    ],
  },
  {
    id: "eligibility",
    title: "Eligibility and accounts",
    paragraphs: [
      "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. DrishX is intended for verified optical retailers, dispensaries, and related B2B buyers. Consumer retail purchasing is outside the intended use of this platform.",
      "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. You are responsible for keeping login credentials secure and for activity that occurs under your shop account, including staff who order from the counter.",
    ],
  },
  {
    id: "orders",
    title: "Orders, pricing, and fulfillment",
    paragraphs: [
      "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Product availability, power ranges, coatings, and dispatch estimates shown in the catalog are informational and may change based on factory stock and lab capacity.",
      "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium. Prices, taxes, shipping charges, cutoffs, and return rules will be defined in the final commercial terms and any shop-specific wholesale agreement.",
    ],
  },
  {
    id: "acceptable-use",
    title: "Acceptable use",
    paragraphs: [
      "Totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. You agree not to misuse the platform, attempt unauthorized access, interfere with other shops, or submit false account or order information.",
      "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit. Automated scraping, resale of platform access, or using DrishX for non-optical wholesale purposes may result in suspension of the account.",
    ],
  },
  {
    id: "intellectual-property",
    title: "Intellectual property",
    paragraphs: [
      "Sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. The DrishX name, logos, interface, and related materials are owned by DrishX or its licensors. Placeholder language: you receive a limited right to use the service for your shop operations, not ownership of the software or brand assets.",
    ],
  },
  {
    id: "disclaimers",
    title: "Disclaimers and liability",
    paragraphs: [
      "Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit. The service is provided on an as-available basis while this draft is in place. Final terms will describe warranties, limitations of liability, and any caps appropriate for a wholesale ordering product.",
      "Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam. Nothing in this placeholder section should be treated as binding legal advice or a final allocation of risk between DrishX and your shop.",
    ],
  },
  {
    id: "changes",
    title: "Changes to these terms",
    paragraphs: [
      "Nisi ut aliquid ex ea commodi consequatur. We may update these Terms & Conditions as the product, pricing model, or legal requirements evolve. Material updates will be reflected on this page with a revised last-updated date.",
    ],
  },
  {
    id: "contact",
    title: "Contact",
    paragraphs: [
      "Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur. Questions about these terms can be sent to orders@drishx.com or submitted through the contact section on the DrishX landing page.",
    ],
  },
]

export default function TermsAndConditionsPage() {
  return (
    <LegalPageShell
      caption="[ TERMS & CONDITIONS ]"
      title="Terms & Conditions"
      summary="Draft terms for using the DrishX wholesale platform, mobile app, and ordering tools. Structured for readability while final counsel-ready copy is prepared."
      updatedAt="March 3, 2026"
      sections={SECTIONS}
    />
  )
}
