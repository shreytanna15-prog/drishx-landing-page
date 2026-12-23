import type { Metadata } from "next"
import { LegalPageShell, type LegalSection } from "@/components/legal-page-shell"

export const metadata: Metadata = {
  title: "Privacy Policy | DrishX",
  description:
    "How DrishX collects, uses, retains, and protects personal and business data across the DrishX mobile app, website, and B2B optical wholesale services.",
  alternates: {
    canonical: "/privacy",
  },
  openGraph: {
    title: "Privacy Policy | DrishX",
    description:
      "How DrishX collects, uses, retains, and protects personal and business data across the DrishX mobile app, website, and B2B optical wholesale services.",
    url: "https://www.drishx.com/privacy",
    type: "website",
  },
}

const SECTIONS: LegalSection[] = [
  {
    id: "introduction",
    title: "1. Introduction",
    paragraphs: [
      'This Privacy Policy explains how Manisha Gupta, a sole proprietor carrying on business under the trade name DrishX ("DrishX", "we", "us", or "our"), handles personal data when you use the DrishX mobile application, website at https://drishx.com, ordering portals, customer support channels, and related services (together, the "Services").',
      "DrishX provides business-to-business (B2B) wholesale optical-lens services for optical shops and authorised trade buyers. This Policy applies to business owners, employees, authorised users, business contacts, and individuals whose personal data may appear in order, return, or prescription specifications submitted by a customer.",
    ],
  },
  {
    id: "data-we-collect",
    title: "2. Personal data we collect",
    paragraphs: [
      "The information we process depends on the features used and the details provided by a customer or its authorised users:",
    ],
    bullets: [
      "Account and business information: Name, business or shop name, role, email address, telephone number, business and delivery addresses, GSTIN/tax details, account ID, and approval status.",
      "Login and security information: Login identifiers, OTP verification records, session tokens, access history, and security audit logs.",
      "Orders and commercial records: Product selections, lens family, material, coating, sphere/cylinder/axis/addition values, quantities, prices, invoices, delivery instructions, shipment status, returns, credit notes, and support history.",
      "Prescription specifications and return attachments: Manually entered lens specifications and, where applicable for returns or support, uploaded product or defect images. Users should not include unnecessary patient names or identifiers.",
      "Device and technical information: Device model, operating system and app version, IP address, notification tokens (where enabled), crash diagnostics, timestamps, and request logs.",
      "Communications and support: Messages, queries, attachments, and contact details shared with DrishX through support or business channels.",
    ],
  },
  {
    id: "how-we-use",
    title: "3. How we use personal data",
    paragraphs: ["We use personal data strictly to operate and support our B2B wholesale services:"],
    bullets: [
      "Create, verify, approve, and administer business accounts and authorised staff users.",
      "Display optical catalogs and process lens specifications, stock reservations, and wholesale or retail orders.",
      "Confirm, fulfil, dispatch, and track orders, and manage returns, replacements, and credit notes.",
      "Send OTPs, order status updates, billing notices, and customer support responses.",
      "Maintain accounting and tax records, resolve disputes, prevent misuse, and keep the Services reliable and secure.",
      "Comply with applicable Indian laws, lawful requests, and statutory record-keeping obligations.",
    ],
  },
  {
    id: "prescription-responsibility",
    title: "4. Optical specifications and customer responsibilities",
    paragraphs: [
      "DrishX is a wholesale lens supplier, not a medical practitioner. We do not diagnose eye conditions, prescribe lenses, or independently certify the clinical accuracy of any lens specification.",
      "Any customer or authorised user submitting lens specifications or return/support attachments must ensure they are authorised to provide that information and that any required notice or consent has been obtained. Submit only information reasonably necessary to fulfil the optical order or support request.",
    ],
  },
  {
    id: "legal-basis",
    title: "5. Legal basis, notice, and consent",
    paragraphs: [
      "DrishX processes personal data in accordance with applicable Indian law, including the Digital Personal Data Protection Act, 2023 and the Digital Personal Data Protection Rules, 2025, to the extent and from the dates those provisions apply. Processing is based on consent, permitted legitimate uses, performance of a requested B2B service, or compliance with legal obligations.",
      "Where processing relies on consent, you may withdraw consent at any time using the contact details below, subject to legal and contractual retention requirements.",
    ],
  },
  {
    id: "sharing",
    title: "6. Service providers and data sharing",
    paragraphs: [
      "DrishX does not sell personal data. We share information only on a need-to-know basis with trusted service-provider categories required to run the Services, under appropriate confidentiality and security obligations:",
    ],
    bullets: [
      "Cloud hosting, database, and file-storage providers used to operate the application and store order records securely.",
      "Authentication, SMS OTP, email delivery, and GST verification providers used for account security and business verification.",
      "Courier, logistics, and fulfilment partners where delivery details are required to ship an order.",
      "Professional advisers, auditors, regulators, courts, or law-enforcement authorities where disclosure is required by law.",
      "A lawful successor in connection with a business reorganisation or transfer, subject to appropriate safeguards.",
    ],
  },
  {
    id: "international-processing",
    title: "7. Data storage and cross-border processing",
    paragraphs: [
      "Personal data is stored and processed using managed cloud infrastructure configured for DrishX. Depending on the service providers engaged, certain technical or messaging operations may involve processing outside India in accordance with applicable Indian data-protection law and contractual safeguards.",
    ],
  },
  {
    id: "retention",
    title: "8. Data retention and deletion",
    paragraphs: [
      "We retain personal data only for as long as reasonably necessary to provide the Services, satisfy statutory tax and accounting laws, resolve disputes, and maintain system security:",
    ],
    bullets: [
      "Account and profile information: Retained while your business account is active and deleted or anonymised upon verified account deletion, unless retention is required for open orders, disputes, or legal compliance.",
      "Orders, invoices, and tax records: Retained for at least 8 years (or such longer period as required under Indian GST, accounting, and corporate laws).",
      "Technical logs, security events, and diagnostics: Retained for up to 90 days on a rolling basis unless needed longer to investigate a security incident or dispute.",
      "Automated backups: Rotated and permanently purged on standard backup cycles.",
    ],
  },
  {
    id: "rights-and-deletion",
    title: "9. Your rights and account deletion",
    paragraphs: [
      "Subject to applicable Indian law, individuals have the right to request information about personal data processed, request correction or completion of inaccurate data, request erasure where permitted, withdraw consent, raise a grievance, and nominate another person to exercise rights in specified circumstances.",
      "You can request account deletion from within the DrishX mobile app or by submitting a request at https://drishx.com/account-deletion (or emailing naman@drishx.com). We may verify your identity before acting on a request and will explain any records that must be retained for statutory tax or legal reasons.",
    ],
  },
  {
    id: "security",
    title: "10. Security safeguards",
    paragraphs: [
      "DrishX maintains reasonable technical and organisational safeguards appropriate to the nature of the data processed, including role-based access controls, encrypted transport (HTTPS), hashed credentials, token-based authentication, audit logging, and controlled backups. No online system can guarantee absolute security, and we will assess and notify personal data breaches as required by applicable law.",
    ],
  },
  {
    id: "children",
    title: "11. Children's information",
    paragraphs: [
      "The Services are built strictly for B2B optical trade users and are not intended for use by children as account holders. Where a business customer submits lens specifications relating to a minor, the customer must ensure all legally required permissions and safeguards are in place and omit unnecessary personal identifiers.",
    ],
  },
  {
    id: "changes-and-contact",
    title: "12. Changes and grievance redressal",
    paragraphs: [
      "We may update this Privacy Policy to reflect changes in our Services or applicable law. The revised version will be published at https://drishx.com/privacy with an updated date.",
      "For privacy requests or grievances, please contact our Grievance Officer:",
    ],
    bullets: [
      "Service provider: Manisha Gupta, sole proprietor trading as DrishX",
      "Grievance contact: Naman Gupta, Co-Founder",
      "Privacy email: naman@drishx.com",
      "Telephone: +91 8130203859",
      "Address: 1/6858 East Rohtash Nagar, Shahdara, Delhi - 110032, India",
    ],
  },
]

export default function PrivacyPolicyPage() {
  return (
    <LegalPageShell
      caption="[ PRIVACY POLICY ]"
      title="Privacy Policy"
      summary="How DrishX collects, uses, retains, and protects business and personal data across our mobile app, website, and B2B optical wholesale services."
      updatedAt="December 23, 2026"
      sections={SECTIONS}
    />
  )
}
