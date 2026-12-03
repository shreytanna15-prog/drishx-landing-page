import type { Metadata } from "next"
import { LegalPageShell, type LegalSection } from "@/components/legal-page-shell"

export const metadata: Metadata = {
  title: "Privacy Policy | DrishX",
  description: "How DrishX collects, uses, and protects information for optical wholesale shops.",
}

const SECTIONS: LegalSection[] = [
  {
    id: "introduction",
    title: "Introduction",
    paragraphs: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. DrishX provides a wholesale optical lens ordering platform for retail shops and dispensaries. This Privacy Policy explains how we handle information when you use our website, mobile app, and related services.",
      "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Placeholder copy will be replaced with final legal language before launch. By using DrishX, you acknowledge this notice as the current draft framework for privacy practices.",
    ],
  },
  {
    id: "information-we-collect",
    title: "Information we collect",
    paragraphs: [
      "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. We may collect account details such as shop name, contact person, email address, phone number, and delivery address when you onboard or place orders.",
      "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Technical data may include device type, app version, browser information, IP address, and usage logs needed to keep ordering and dispatch flows reliable.",
      "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Order history, prescription-related power entries you submit, and support messages may also be stored as part of serving your shop account.",
    ],
  },
  {
    id: "how-we-use",
    title: "How we use information",
    paragraphs: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore. We use collected information to create and manage shop accounts, process lens orders, coordinate lab fulfillment, and provide dispatch updates.",
      "Nisi ut aliquip ex ea commodo consequat. Information may also support customer support, product improvement, security monitoring, and communications about account activity, cutoffs, or service changes.",
    ],
  },
  {
    id: "sharing",
    title: "Sharing and disclosure",
    paragraphs: [
      "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium. We do not sell shop personal data. Placeholder language: limited sharing may occur with logistics partners, payment processors, or infrastructure vendors who help operate DrishX.",
      "Totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Disclosure may also occur when required by law, to protect platform integrity, or with your direction in connection with your wholesale account.",
    ],
  },
  {
    id: "retention",
    title: "Data retention",
    paragraphs: [
      "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit. We retain account and order records for as long as needed to operate the service, meet accounting or legal obligations, and resolve disputes. Exact retention periods will be finalized in the production policy.",
    ],
  },
  {
    id: "security",
    title: "Security",
    paragraphs: [
      "Sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. DrishX applies administrative and technical safeguards appropriate for a B2B ordering platform. No method of transmission or storage is perfectly secure, and placeholder text here will expand into concrete controls in the final document.",
    ],
  },
  {
    id: "your-rights",
    title: "Your rights",
    paragraphs: [
      "Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit. Depending on your location, you may request access, correction, or deletion of certain personal information associated with your shop account.",
      "Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam. To exercise a request, contact the desk using the details in the Contact section below. We may need to verify the requesting account holder before completing the request.",
    ],
  },
  {
    id: "contact",
    title: "Contact",
    paragraphs: [
      "Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur. For privacy questions about DrishX, email orders@drishx.com or use the contact form on the main site. This draft will be updated with a dedicated privacy contact when legal review is complete.",
    ],
  },
]

export default function PrivacyPolicyPage() {
  return (
    <LegalPageShell
      caption="[ PRIVACY POLICY ]"
      title="Privacy Policy"
      summary="A clear draft of how DrishX intends to handle shop and account information across web and mobile. Final legal text will replace this placeholder content."
      updatedAt="March 3, 2026"
      sections={SECTIONS}
    />
  )
}
