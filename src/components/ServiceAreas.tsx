import { FormEvent, useState } from 'react';
import { ArrowRight, CheckCircle2, MapPin, Search, XCircle } from 'lucide-react';
import { checkServiceAreaCoverage, type CoverageResult } from '../lib/coverage';

interface ServiceAreasProps {
  onAreaSelectedForOrder: (area: string) => void;
}

const QUICK_ZONES = [
  'F-6 / F-7, Islamabad',
  'G-10 / G-11, Islamabad',
  'Blue Area, Islamabad',
  'Chaklala Scheme III, Rawalpindi',
  'Saddar, Rawalpindi',
  'Bahria Town, Rawalpindi',
] as const;

export function ServiceAreas({ onAreaSelectedForOrder }: ServiceAreasProps) {
  const [query, setQuery] = useState('');
  const [result, setResult] = useState<CoverageResult | null>(null);
  const [checking, setChecking] = useState(false);

  const runCheck = async (areaText: string) => {
    const trimmed = areaText.trim();
    if (!trimmed) {
      setResult(checkServiceAreaCoverage(''));
      return;
    }

    setChecking(true);
    try {
      const response = await fetch(
        `/api/coverage?area=${encodeURIComponent(trimmed)}`
      );
      if (response.ok) {
        const data = (await response.json()) as CoverageResult;
        setResult(data);
      } else {
        setResult(checkServiceAreaCoverage(trimmed));
      }
    } catch {
      setResult(checkServiceAreaCoverage(trimmed));
    } finally {
      setChecking(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void runCheck(query);
  };

  return (
    <section
      id="service-areas"
      className="relative bg-gradient-to-b from-[#E8F5ED]/55 to-[#F8FAF9] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Interactive Map-Inspired Twin Cities Visual */}
          <div className="lg:col-span-6">
            <div
              data-anim="media-reveal"
              className="relative overflow-hidden rounded-2xl border border-[#073763]/12 bg-[#073763] p-6 text-white shadow-xl sm:p-8"
            >
              <div className="flex items-center justify-between border-b border-white/15 pb-4">
                <div>
                  <p className="font-display text-xs font-semibold tracking-[0.16em] text-[#C9A84C] uppercase">
                    Confirmed Coverage Zones
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold text-white">
                    Islamabad &amp; Rawalpindi
                  </h3>
                </div>
                <MapPin className="h-6 w-6 text-[#078B45]" aria-hidden="true" />
              </div>

              {/* Clean architectural SVG twin-city corridor diagram */}
              <div className="mt-6 rounded-xl border border-white/10 bg-[#0B2850]/90 p-4">
                <svg
                  viewBox="0 0 520 280"
                  role="img"
                  aria-label="Schematic service map highlighting confirmed delivery areas in Islamabad and Rawalpindi"
                  className="h-auto w-full"
                >
                  <defs>
                    <pattern
                      id="city-grid"
                      width="26"
                      height="26"
                      patternUnits="userSpaceOnUse"
                    >
                      <path
                        d="M 26 0 L 0 0 0 26"
                        fill="none"
                        stroke="rgba(255,255,255,0.06)"
                        strokeWidth="1"
                      />
                    </pattern>
                  </defs>
                  <rect width="520" height="280" rx="12" fill="url(#city-grid)" />

                  {/* Islamabad Sector Grid Zone */}
                  <rect
                    x="36"
                    y="28"
                    width="240"
                    height="108"
                    rx="14"
                    fill="rgba(7,139,69,0.22)"
                    stroke="#078B45"
                    strokeWidth="1.5"
                  />
                  <text
                    x="54"
                    y="56"
                    fill="#FFFFFF"
                    fontSize="14"
                    fontWeight="700"
                    fontFamily="Manrope, sans-serif"
                  >
                    Islamabad
                  </text>
                  <text
                    x="54"
                    y="76"
                    fill="#E8F5ED"
                    fontSize="11"
                    fontFamily="Inter, sans-serif"
                  >
                    F, G, E, I &amp; D Sectors · Blue Area
                  </text>
                  <text
                    x="54"
                    y="94"
                    fill="#E8F5ED"
                    fontSize="11"
                    fontFamily="Inter, sans-serif"
                  >
                    DHA Islamabad · Bahria Enclave
                  </text>

                  {/* Express Highway Corridor */}
                  <path
                    d="M 220 136 C 245 162, 260 165, 295 178"
                    stroke="#C9A84C"
                    strokeWidth="2.5"
                    strokeDasharray="6 5"
                    fill="none"
                  />

                  {/* Rawalpindi Service Zone */}
                  <rect
                    x="220"
                    y="152"
                    width="264"
                    height="104"
                    rx="14"
                    fill="rgba(7,139,69,0.22)"
                    stroke="#078B45"
                    strokeWidth="1.5"
                  />
                  <text
                    x="240"
                    y="180"
                    fill="#FFFFFF"
                    fontSize="14"
                    fontWeight="700"
                    fontFamily="Manrope, sans-serif"
                  >
                    Rawalpindi
                  </text>
                  <text
                    x="240"
                    y="200"
                    fill="#E8F5ED"
                    fontSize="11"
                    fontFamily="Inter, sans-serif"
                  >
                    Saddar · Chaklala Scheme III · Cantt
                  </text>
                  <text
                    x="240"
                    y="218"
                    fill="#E8F5ED"
                    fontSize="11"
                    fontFamily="Inter, sans-serif"
                  >
                    Satellite Town · Bahria Town · Gulraiz
                  </text>

                  {/* Hub Pins */}
                  <circle cx="155" cy="112" r="5" fill="#C9A84C" />
                  <circle cx="330" cy="236" r="5" fill="#C9A84C" />
                </svg>
              </div>

              <p className="mt-4 text-xs leading-relaxed text-white/80">
                Delivery coverage is dedicated strictly to supported sectors and
                neighbourhoods within Rawalpindi and Islamabad.
              </p>
            </div>
          </div>

          {/* Right: Copy + Live Delivery Availability Checker */}
          <div className="lg:col-span-6">
            <div data-anim="section-head">
              <div className="mb-3 flex items-center gap-3">
                <span className="h-[1px] w-7 bg-[#C9A84C]" aria-hidden="true" />
                <span className="font-display text-xs font-semibold tracking-[0.16em] text-[#078B45] uppercase">
                  Service Areas
                </span>
              </div>
              <h2 className="headline-balance font-display text-3xl font-extrabold tracking-tight text-[#073763] sm:text-4xl">
                Bringing Pharmacy Convenience Closer to You.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#354052]">
                Serving customers with medication support and delivery in Rawalpindi and
                Islamabad.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-7 space-y-4">
              <label
                htmlFor="delivery-area-check"
                className="block font-display text-sm font-semibold text-[#073763]"
              >
                Enter your sector or neighbourhood
              </label>

              <div className="flex flex-col gap-3 sm:flex-row">
                <div className="relative flex-1">
                  <Search
                    className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#354052]/55"
                    aria-hidden="true"
                  />
                  <input
                    id="delivery-area-check"
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="e.g. F-8 Islamabad or Chaklala Scheme III"
                    className="min-h-[48px] w-full rounded-lg border border-[#073763]/20 bg-white pr-4 pl-10 text-sm text-[#073763] placeholder:text-[#354052]/55 focus:border-[#078B45] focus:outline-none focus:ring-2 focus:ring-[#078B45]/20"
                  />
                </div>

                <button
                  type="submit"
                  disabled={checking}
                  className="inline-flex min-h-[48px] items-center justify-center rounded-lg bg-[#078B45] px-5 py-3 text-sm font-semibold text-white shadow-xs transition-all duration-200 hover:bg-[#046A38] disabled:opacity-70 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {checking ? 'Checking...' : 'Check Delivery Availability'}
                </button>
              </div>
            </form>

            {/* Quick area presets */}
            <div className="mt-4">
              <p className="text-xs font-medium text-[#354052]/80">
                Common supported areas:
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {QUICK_ZONES.map((zone) => (
                  <button
                    key={zone}
                    type="button"
                    onClick={() => {
                      setQuery(zone);
                      void runCheck(zone);
                    }}
                    className="min-h-[36px] rounded-lg border border-[#073763]/15 bg-white px-3 py-1.5 text-xs font-medium text-[#073763] transition-colors hover:border-[#078B45] hover:bg-[#E8F5ED] cursor-pointer"
                  >
                    {zone}
                  </button>
                ))}
              </div>
            </div>

            {/* Availability Feedback */}
            {result && (
              <div
                role="status"
                aria-live="polite"
                className={`mt-6 rounded-xl border p-4 ${
                  result.status === 'covered'
                    ? 'border-[#078B45]/40 bg-[#E8F5ED]/75 text-[#046A38]'
                    : result.status === 'outside'
                      ? 'border-amber-600/35 bg-amber-50 text-amber-900'
                      : 'border-[#073763]/15 bg-white text-[#354052]'
                }`}
              >
                <div className="flex items-start gap-3">
                  {result.status === 'covered' ? (
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#078B45]"
                      aria-hidden="true"
                    />
                  ) : result.status === 'outside' ? (
                    <XCircle
                      className="mt-0.5 h-5 w-5 shrink-0 text-amber-700"
                      aria-hidden="true"
                    />
                  ) : (
                    <MapPin
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#073763]"
                      aria-hidden="true"
                    />
                  )}

                  <div className="flex-1">
                    <p className="font-display text-sm font-bold">{result.headline}</p>
                    <p className="mt-1 text-xs leading-relaxed sm:text-sm">
                      {result.detail}
                    </p>

                    {result.status === 'covered' && (
                      <button
                        type="button"
                        onClick={() => onAreaSelectedForOrder(query.trim())}
                        className="mt-3 inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#073763] px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#0B2850] cursor-pointer"
                      >
                        <span>Use This Area in Order Form</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
