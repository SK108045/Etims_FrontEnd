import type { Metadata } from "next";
import { Plus } from "lucide-react";
import { CTA, PageHero, SectionTitle } from "@/components/ui";
import { PricingCards } from "@/components/Sections";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Start with 10 production invoices free, then pay KES 1.50 per successfully issued invoice with PawaTax.",
};

const faqs = [
  {
    q: "How does Developer pricing work?",
    a: "There is no setup fee and no monthly fee. Your first 10 Cloud production invoices per merchant are free for life. After that, top up your Cloud wallet via M-Pesa and pay KES 1.50 per successfully signed Cloud invoice.",
  },
  {
    q: "What counts as a billable invoice?",
    a: "A successfully issued Cloud production invoice counts toward usage. Sandbox, Local invoices, credit notes, validation errors and safe replays do not debit the wallet.",
  },
  {
    q: "Do I pay just to test the integration?",
    a: "No. You can explore the documentation and browser-based examples without creating fiscal invoices. Your first 10 production invoices are also free when you are ready to go live.",
  },
  {
    q: "Is the Windows Local API included?",
    a: "Windows Local is a separate KES 4,999 purchase that unlocks the runtime download for your merchant. Local issuance does not debit the Cloud wallet, and the paired PC submits directly to KRA.",
  },
  {
    q: "What if I have multiple merchants or higher volume?",
    a: "Talk to us. Business and Enterprise pricing is shaped around invoice volume, merchant and branch count, rollout requirements and support needs rather than forcing every integration into the individual developer rate.",
  },
];

export default function Pricing() {
  return (
    <>
      <PageHero
        eyebrow="SIMPLE FROM INVOICE ONE"
        title={
          <>
            Start free.
            <br />
            <span>Pay as you issue.</span>
          </>
        }
        copy="Cloud: first 10 production invoices free, then KES 1.50 per invoice. Windows Local: KES 4,999 one-time software purchase."
      />
      <section className="pricing-page container">
        <PricingCards />
        <p className="pricing-note">
          Cloud usage is charged on successfully issued Cloud production invoices,
          not failed requests or safe retries. Business and Enterprise pricing
          is quoted separately for larger rollouts and higher volume.
        </p>
      </section>
      <section className="faq-section container">
        <SectionTitle
          eyebrow="STRAIGHT ANSWERS"
          title="No pricing gymnastics."
        />
        {faqs.map((f) => (
          <details className="faq-item" key={f.q}>
            <summary>
              {f.q}
              <Plus />
            </summary>
            <p>{f.a}</p>
          </details>
        ))}
      </section>
      <CTA />
    </>
  );
}
