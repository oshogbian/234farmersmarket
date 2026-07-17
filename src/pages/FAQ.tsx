import { useState } from 'react'
import { PageHeader } from '../components/ui/PageHeader'
import { PremiumCard } from '../components/ui/PremiumCard'
import { PageCta } from '../components/ui/PageCta'
import { MIN_BOX_WEIGHT_KG, MAX_WEIGHT_KG } from '../store/useCartStore'

const faqs = [
  {
    q: 'What is the minimum order for a custom box?',
    a: `Each custom box requires a minimum of ${MIN_BOX_WEIGHT_KG} kg total. This ensures we can pack efficiently and keep shipping costs reasonable for international delivery.`,
  },
  {
    q: 'Is there a weight limit for each box?',
    a: `Yes, each box has a maximum capacity of ${MAX_WEIGHT_KG} kg. Our builder shows your current weight and warns you as you approach the limit.`,
  },
  {
    q: 'Do you ship internationally?',
    a: 'Yes! We ship to the UK, USA, Canada, UAE, and most of Europe. All goods are shelf-stable and vacuum sealed for safe international transit. Customs documentation is included with every order.',
  },
  {
    q: 'How long do the products last?',
    a: 'Our dry goods are naturally preserved and vacuum sealed. Smoked catfish and dried crayfish last 6–12 months unopened. Peppers, egusi seeds, and peeled beans last up to 18 months. Store in a cool, dry place after opening.',
  },
  {
    q: 'How long does delivery take?',
    a: 'Domestic (Africa): 2–3 business days. International: 7–14 business days depending on destination. You will receive tracking information once your box ships.',
  },
  {
    q: 'What payment methods do you accept?',
    a: 'Payment integration is coming soon. We plan to support Stripe and international card payments in USD for our diaspora customers.',
  },
  {
    q: 'Can I customize quantities?',
    a: 'Absolutely. Adjust weight in 0.5 kg steps using +/− or type a value — the price updates live before you tap Add to box. You can edit weights anytime in the summary.',
  },
  {
    q: 'Are your products customs-friendly?',
    a: 'All our products are dried, shelf-stable goods — the most customs-friendly category for food imports. We include commercial invoices and ingredient lists with every shipment.',
  },
]

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <div className="relative bg-[#071510]">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

      <div className="mx-auto max-w-3xl px-5 py-14 sm:px-6 md:py-20">
        <PageHeader
          label="Support"
          title="Frequently Asked Questions"
          lead="Everything you need to know about ordering, shipping, and building your custom box."
        />

        <div className="mt-12 space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index
            return (
              <PremiumCard key={faq.q} className="overflow-hidden">
                <button
                  type="button"
                  className="flex w-full items-start gap-4 px-6 py-5 text-left transition hover:bg-white/[0.02]"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                >
                  <span
                    className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-sm font-medium transition ${
                      isOpen
                        ? 'border-gold bg-gold text-evergreen'
                        : 'border-gold/30 text-gold'
                    }`}
                  >
                    {isOpen ? '−' : '+'}
                  </span>
                  <span className="flex-1 font-medium text-cream">{faq.q}</span>
                </button>
                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="border-t border-white/[0.06] px-6 pb-5 pt-1 pl-[4.25rem]">
                      <p className="text-body-sm leading-relaxed text-cream/60">{faq.a}</p>
                    </div>
                  </div>
                </div>
              </PremiumCard>
            )
          })}
        </div>

        <PremiumCard className="mt-12 p-8 text-center md:p-10">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-gold/30 bg-black/25">
            <svg className="h-5 w-5 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
            </svg>
          </div>
          <h2 className="mt-5 font-display text-2xl text-gold">Still have questions?</h2>
          <p className="mt-3 text-body-sm text-cream/50">
            Reach us at{' '}
            <a href="mailto:hello@234farmersmarket.com" className="text-gold transition hover:underline">
              hello@234farmersmarket.com
            </a>{' '}
            — we typically respond within 24 hours.
          </p>
        </PremiumCard>

        <PageCta
          title="Ready to get started?"
          buttonLabel="Start building your box"
          buttonTo="/build"
          secondaryLabel="Browse products"
          secondaryTo="/shop"
        />
      </div>
    </div>
  )
}
