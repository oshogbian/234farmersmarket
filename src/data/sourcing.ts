export interface ProductSource {
  id: string
  label: string
  title: string
  partner: string
  partnerHref?: string
  location: string
  intro: string
  highlights: string[]
}

export const otherProductSources: ProductSource[] = [
  {
    id: 'egusi-seeds',
    label: 'Melon seeds',
    title: 'Whole Egusi Seeds',
    partner: 'Enkay Indo Nigerian Industries Ltd.',
    partnerHref: 'https://nepc.gov.ng',
    location: 'Nigeria (multi-state)',
    intro:
      'Premium egusi through NEPC-registered exporters — high oil content, cleaned, sorted, and export-ready for diaspora kitchens.',
    highlights: [
      'HACCP and HALAL certified',
      'NEPC-registered with 20+ years export experience',
      'Backward integration with partner farms for consistent quality',
      'Cleaned, sorted, and food-safe processed',
    ],
  },
  {
    id: 'crayfish',
    label: 'Proteins',
    title: 'Whole Dried Crayfish',
    partner: 'Oyinoluwa Foods Nigeria',
    location: 'Nigeria',
    intro:
      'Premium Nigerian dried crayfish — consistently graded, export-quality, and vacuum sealed for long shelf life.',
    highlights: [
      'Export-quality drying and handling standards',
      'International shipping experience',
      'Consistent grading and premium positioning',
      'Ideal for soups, stews, and traditional seasoning',
    ],
  },
  {
    id: 'dried-peppers',
    label: 'Spices',
    title: 'Whole Dried Peppers',
    partner: 'Renamy Global Resources Ltd',
    location: 'Nigeria (multi-region)',
    intro:
      'Premium-grade sun-dried chilli peppers — naturally processed, chemical-free, and export-ready with full supply chain traceability.',
    highlights: [
      'Scotch Bonnet, Bird\'s Eye, and Cayenne varieties',
      'Direct farmer partnerships across multiple regions',
      'International food safety standards',
      'Naturally sun-dried — no chemical processing',
    ],
  },
  {
    id: 'peeled-beans',
    label: 'Staples',
    title: 'Whole Peeled Beans',
    partner: 'Five Star Export Import Ltd.',
    partnerHref: 'https://nepc.gov.ng',
    location: 'Nigeria (multi-state)',
    intro:
      'Premium Nigerian black-eyed beans — carefully peeled, export-grade, and sourced from dedicated partner farms.',
    highlights: [
      'NEPC-registered with 20+ years experience',
      'Backward integration with premium bean farms',
      'International food safety compliance',
      '100% natural, plant-based, non-GMO',
    ],
  },
]
