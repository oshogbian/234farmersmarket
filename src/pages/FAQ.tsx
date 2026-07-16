import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { MIN_ITEMS, MAX_WEIGHT_KG } from '../store/useCartStore'

const faqs = [
  {
    q: 'What is the minimum order for a custom box?',
    a: `Each custom box requires a minimum of ${MIN_ITEMS} items. This ensures we can pack efficiently and keep shipping costs reasonable for international delivery.`,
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
    a: 'Our dry goods are naturally preserved and vacuum sealed. Smoked fish and stockfish last 6–12 months unopened. Spices and crayfish last up to 18 months. Store in a cool, dry place after opening.',
  },
  {
    q: 'How long does delivery take?',
    a: 'Domestic (Africa): 2–3 business days. International: 7–14 business days depending on destination. You will receive tracking information once your box ships.',
  },
  {
    q: 'What payment methods do you accept?',
    a: 'Payment integration is coming soon. We plan to support Paystack (Naira) and international card payments via Stripe for our diaspora customers.',
  },
  {
    q: 'Can I customize quantities?',
    a: 'Absolutely. Each product can be added in multiples using the +/− controls. Quantities are tracked in real time with live price and weight calculations.',
  },
  {
    q: 'Are your products customs-friendly?',
    a: 'All our products are dried, shelf-stable goods — the most customs-friendly category for food imports. We include commercial invoices and ingredient lists with every shipment.',
  },
]

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 md:px-6">
      <div className="text-center">
        <h1 className="text-display-lg text-gold">Frequently Asked Questions</h1>
        <p className="mt-4 text-cream/50">
          Everything you need to know about ordering from 234 Farmers Market.
        </p>
      </div>

      <div className="mt-12 space-y-3">
        {faqs.map((faq, index) => (
          <div
            key={faq.q}
            className="overflow-hidden rounded-xl border border-white/10 bg-white/5"
          >
            <button
              type="button"
              className="flex w-full items-center justify-between px-6 py-4 text-left"
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
              aria-expanded={openIndex === index}
            >
              <span className="pr-4 font-medium text-cream">{faq.q}</span>
              <span className="flex-shrink-0 text-gold">
                {openIndex === index ? '−' : '+'}
              </span>
            </button>
            {openIndex === index && (
              <div className="border-t border-white/5 px-6 pb-4 pt-2">
                <p className="text-sm leading-relaxed text-cream/60">{faq.a}</p>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-12 rounded-2xl border border-white/10 bg-white/5 p-8 text-center">
        <h2 className="font-display text-xl font-medium text-gold">Still have questions?</h2>
        <p className="mt-2 text-sm text-cream/50">
          Reach us at hello@234farmersmarket.com — we typically respond within 24 hours.
        </p>
        <Link to="/build" className="mt-6 inline-block">
          <Button variant="secondary">Start Building Your Box</Button>
        </Link>
      </div>
    </div>
  )
}
