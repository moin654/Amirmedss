export interface CoverageResult {
  status: 'empty' | 'covered' | 'outside';
  city: 'Islamabad' | 'Rawalpindi' | null;
  matchedArea: string | null;
  headline: string;
  detail: string;
}

interface AreaEntry {
  city: 'Islamabad' | 'Rawalpindi';
  label: string;
  keywords: string[];
}

export const CONFIRMED_AREAS: AreaEntry[] = [
  {
    city: 'Islamabad',
    label: 'Islamabad Sectors (F, G, E, I, D)',
    keywords: [
      'islamabad',
      'f-6',
      'f6',
      'f-7',
      'f7',
      'f-8',
      'f8',
      'f-10',
      'f10',
      'f-11',
      'f11',
      'g-6',
      'g6',
      'g-7',
      'g7',
      'g-8',
      'g8',
      'g-9',
      'g9',
      'g-10',
      'g10',
      'g-11',
      'g11',
      'g-13',
      'g13',
      'e-7',
      'e7',
      'e-11',
      'e11',
      'i-8',
      'i8',
      'i-9',
      'i9',
      'i-10',
      'i10',
      'd-12',
      'd12',
      'blue area',
      'diplomatic enclave',
      'chak shahzad',
      'bani gala',
      'bahria enclave',
      'dha islamabad',
      'gulberg greens',
    ],
  },
  {
    city: 'Rawalpindi',
    label: 'Rawalpindi Urban & Cantt Areas',
    keywords: [
      'rawalpindi',
      'pindi',
      'saddar',
      'chaklala',
      'scheme 3',
      'scheme iii',
      'satellite town',
      'bahria town',
      'gulraiz',
      'peshawar road',
      'westridge',
      'lalkurti',
      'chandni chowk',
      'shamsabad',
      'murree road',
      'askari',
      'cantt',
      'commercial market',
      'adiala',
    ],
  },
];

export function checkServiceAreaCoverage(rawQuery: string): CoverageResult {
  const query = rawQuery.trim().toLowerCase();

  if (!query) {
    return {
      status: 'empty',
      city: null,
      matchedArea: null,
      headline: 'Enter a sector or neighbourhood',
      detail:
        'Type your sector or neighbourhood in Rawalpindi or Islamabad to check delivery availability.',
    };
  }

  for (const entry of CONFIRMED_AREAS) {
    const matchedKeyword = entry.keywords.find((kw) => query.includes(kw));
    if (matchedKeyword) {
      return {
        status: 'covered',
        city: entry.city,
        matchedArea: entry.label,
        headline: `Delivery supported in ${entry.city}`,
        detail: `Your entered area (${rawQuery.trim()}) falls within our confirmed ${entry.city} service coverage. Share your prescription or submit a request to coordinate delivery.`,
      };
    }
  }

  return {
    status: 'outside',
    city: null,
    matchedArea: null,
    headline: 'Outside confirmed coverage area',
    detail: `We currently serve customers within Rawalpindi and Islamabad. "${rawQuery.trim()}" was not recognized as a confirmed local zone—please contact our team directly to confirm whether delivery can be arranged.`,
  };
}
