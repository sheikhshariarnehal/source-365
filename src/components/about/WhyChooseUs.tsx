import type { AboutWhyChooseContent } from '@/lib/data/types';
import RevealAnimation from '../animation/RevealAnimation';

const defaultFeatureList = [
  { id: 1, icon: 'ns-shape-8', label: 'Precision Server-Side Tracking' },
  { id: 2, icon: 'ns-shape-9', label: 'Dedicated Key Account Manager' },
  { id: 3, icon: 'ns-shape-12', label: 'Custom Next.js, MERN & WooCommerce' },
  { id: 4, icon: 'ns-shape-21', label: '7, 15 & 30-Day Performance Reports' },
];

const WhyChooseUs = ({ data }: { data?: AboutWhyChooseContent | null }) => {
  const badge = data?.badge || 'Why Choose Source 365';
  const heading = data?.heading || 'One accountable partner from engineering to scale.';
  const description =
    data?.description ||
    'Instead of managing disconnected freelance developers, designers, and media buyers, get a unified engineering and growth squad focused on revenue metrics.';
  const featureList =
    data?.features && data.features.length > 0
      ? data.features.map((f, idx) => ({ id: idx + 1, ...f }))
      : defaultFeatureList;

  return (
    <section className="overflow-hidden pt-14 pb-14 md:pt-16 md:pb-16 lg:pt-[88px] lg:pb-[88px] xl:pt-[100px] xl:pb-[100px]">
      <div className="main-container">
        <div className="flex flex-col items-center justify-between gap-10 lg:flex-row lg:gap-12">
          <div className="w-full lg:w-1/2">
            <RevealAnimation delay={0.1}>
              <span className="badge badge-cyan mb-5">{badge}</span>
            </RevealAnimation>
            <RevealAnimation delay={0.3}>
              <h2 className="mb-3">{heading}</h2>
            </RevealAnimation>
            <RevealAnimation delay={0.4}>
              <p className="lg:max-w-[536px]">{description}</p>
            </RevealAnimation>
            <ul className="mt-8 space-y-2 md:mt-12">
              {featureList.map((item, idx) => (
                <RevealAnimation key={item.id} delay={0.5 + idx * 0.1}>
                  <li className="flex list-none items-center gap-4 py-2">
                    <span className={`${item.icon} text-primary-600 dark:text-primary-400 shrink-0 text-3xl`} />
                    <strong className="text-tagline-1 text-secondary dark:text-accent font-medium">{item.label}</strong>
                  </li>
                </RevealAnimation>
              ))}
            </ul>
          </div>

          <RevealAnimation delay={0.4}>
            <div className="w-full lg:w-1/2">
              <svg
                viewBox="0 0 520 440"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="text-secondary dark:text-accent block h-auto w-full"
                role="img"
                aria-label="Source 365 unified engineering, server-side attribution, and growth reporting architecture diagram">
                <defs>
                  <linearGradient id="s365-flow-red" x1="260" y1="90" x2="260" y2="350" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#E11D48" stopOpacity="0.85" />
                    <stop offset="1" stopColor="#E11D48" stopOpacity="0.15" />
                  </linearGradient>
                  <linearGradient id="s365-area-fill" x1="260" y1="278" x2="260" y2="392" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#E11D48" stopOpacity="0.22" />
                    <stop offset="1" stopColor="#E11D48" stopOpacity="0.0" />
                  </linearGradient>
                </defs>

                  {/* Connecting Vector Pipelines: Top Nodes -> Center Hub */}
                  <path
                    d="M100 94 V126 C100 138 108 146 120 146 H224 C236 146 244 154 244 166 V174"
                    stroke="currentColor"
                    strokeOpacity="0.18"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                  />
                  <path
                    d="M260 94 V174"
                    stroke="#E11D48"
                    strokeWidth="2"
                    strokeDasharray="4 4"
                    strokeLinecap="round"
                  />
                  <path
                    d="M420 94 V126 C420 138 412 146 400 146 H296 C284 146 276 154 276 166 V174"
                    stroke="currentColor"
                    strokeOpacity="0.18"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                  />

                  {/* Connecting Vector Pipelines: Center Hub -> Bottom Performance Deck */}
                  <path
                    d="M260 250 V272"
                    stroke="url(#s365-flow-red)"
                    strokeWidth="2.25"
                    strokeLinecap="round"
                  />
                  <circle cx="260" cy="272" r="4" fill="#E11D48" />

                  {/* Top Node 1: Engineering */}
                  <g>
                    <rect
                      x="24"
                      y="26"
                      width="152"
                      height="68"
                      rx="12"
                      fill="currentColor"
                      fillOpacity="0.03"
                      stroke="currentColor"
                      strokeOpacity="0.14"
                      strokeWidth="1.25"
                    />
                    <rect x="34" y="42" width="32" height="32" rx="8" fill="#E11D48" fillOpacity="0.12" />
                    <path
                      d="M45 54 L40 58 L45 62 M55 54 L60 58 L55 62 M52 52 L48 64"
                      stroke="#E11D48"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <text x="74" y="54" fill="currentColor" fontSize="12" fontWeight="600" fontFamily="inherit">
                      Web &amp; Apps
                    </text>
                    <text x="74" y="70" fill="currentColor" fillOpacity="0.6" fontSize="9.5" fontFamily="inherit">
                      Next.js · MERN · WP
                    </text>
                  </g>

                  {/* Top Node 2: Server-Side Tracking */}
                  <g>
                    <rect
                      x="184"
                      y="26"
                      width="152"
                      height="68"
                      rx="12"
                      fill="currentColor"
                      fillOpacity="0.03"
                      stroke="#E11D48"
                      strokeOpacity="0.45"
                      strokeWidth="1.5"
                    />
                    <rect x="194" y="42" width="32" height="32" rx="8" fill="#E11D48" fillOpacity="0.12" />
                    <path
                      d="M201 58 H206 L209 51 L212 64 L215 56 L219 58"
                      stroke="#E11D48"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <text x="234" y="54" fill="currentColor" fontSize="12" fontWeight="600" fontFamily="inherit">
                      Server Tracking
                    </text>
                    <text x="234" y="70" fill="currentColor" fillOpacity="0.6" fontSize="9.5" fontFamily="inherit">
                      Meta CAPI · GA4
                    </text>
                  </g>

                  {/* Top Node 3: SQA & Design */}
                  <g>
                    <rect
                      x="344"
                      y="26"
                      width="152"
                      height="68"
                      rx="12"
                      fill="currentColor"
                      fillOpacity="0.03"
                      stroke="currentColor"
                      strokeOpacity="0.14"
                      strokeWidth="1.25"
                    />
                    <rect x="354" y="42" width="32" height="32" rx="8" fill="#E11D48" fillOpacity="0.12" />
                    <path
                      d="M370 48 L379 52 V58 C379 63.5 375 67.5 370 69 C365 67.5 361 63.5 361 58 V52 L370 48 Z"
                      stroke="#E11D48"
                      strokeWidth="1.75"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M366.5 58 L369 60.5 L374 55.5"
                      stroke="#E11D48"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <text x="394" y="54" fill="currentColor" fontSize="12" fontWeight="600" fontFamily="inherit">
                      SQA &amp; Creative
                    </text>
                    <text x="394" y="70" fill="currentColor" fillOpacity="0.6" fontSize="9.5" fontFamily="inherit">
                      QA · Brand Assets
                    </text>
                  </g>

                  {/* Center Hub: Source 365 Key Account Desk */}
                  <g>
                    <rect
                      x="76"
                      y="174"
                      width="368"
                      height="76"
                      rx="16"
                      fill="#E11D48"
                      fillOpacity="0.08"
                      stroke="#E11D48"
                      strokeOpacity="0.35"
                      strokeWidth="1.5"
                    />
                    <circle cx="118" cy="212" r="22" fill="#E11D48" />
                    <circle cx="118" cy="212" r="28" stroke="#E11D48" strokeOpacity="0.25" strokeWidth="1.5" />
                    {/* Geometric 3-ring / infinity-inspired emblem */}
                    <path
                      d="M110 212 C110 207.5 113.5 204 118 204 C122.5 204 126 207.5 126 212 C126 216.5 122.5 220 118 220"
                      stroke="#FFFFFF"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                    <circle cx="118" cy="212" r="3" fill="#FFFFFF" />
                    <text x="158" y="206" fill="currentColor" fontSize="14.5" fontWeight="700" fontFamily="inherit">
                      Source 365 Unified Squad
                    </text>
                    <text x="158" y="226" fill="currentColor" fillOpacity="0.68" fontSize="11.5" fontFamily="inherit">
                      Dedicated Key Account Manager · Daily Sync
                    </text>
                  </g>

                  {/* Bottom Deck: Measurable Revenue & 7/15/30-Day Reporting */}
                  <g>
                    <rect
                      x="24"
                      y="272"
                      width="472"
                      height="142"
                      rx="16"
                      fill="currentColor"
                      fillOpacity="0.025"
                      stroke="currentColor"
                      strokeOpacity="0.14"
                      strokeWidth="1.25"
                    />
                    <text x="44" y="300" fill="currentColor" fontSize="13" fontWeight="600" fontFamily="inherit">
                      Verified Attribution &amp; Scale Cadence
                    </text>

                    {/* 7 / 15 / 30d Pill Badges */}
                    <rect x="332" y="284" width="44" height="22" rx="11" fill="#E11D48" fillOpacity="0.12" />
                    <text x="354" y="299" textAnchor="middle" fill="#E11D48" fontSize="10.5" fontWeight="600" fontFamily="inherit">
                      7d
                    </text>
                    <rect x="382" y="284" width="46" height="22" rx="11" fill="#E11D48" fillOpacity="0.12" />
                    <text x="405" y="299" textAnchor="middle" fill="#E11D48" fontSize="10.5" fontWeight="600" fontFamily="inherit">
                      15d
                    </text>
                    <rect x="434" y="284" width="46" height="22" rx="11" fill="#E11D48" />
                    <text x="457" y="299" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="600" fontFamily="inherit">
                      30d
                    </text>

                    {/* Subtle Horizontal Chart Guidelines */}
                    <line x1="44" y1="330" x2="476" y2="330" stroke="currentColor" strokeOpacity="0.08" strokeDasharray="3 3" />
                    <line x1="44" y1="362" x2="476" y2="362" stroke="currentColor" strokeOpacity="0.08" strokeDasharray="3 3" />
                    <line x1="44" y1="394" x2="476" y2="394" stroke="currentColor" strokeOpacity="0.14" />

                    {/* Area + Smooth Growth Curve (clear below pills at y=306) */}
                    <path
                      d="M44 390 C100 386 140 374 190 368 C240 362 275 348 335 340 C390 332 430 328 476 324 V394 H44 Z"
                      fill="url(#s365-area-fill)"
                    />
                    <path
                      d="M44 390 C100 386 140 374 190 368 C240 362 275 348 335 340 C390 332 430 328 476 324"
                      stroke="#E11D48"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />

                    {/* Milestone Data Points */}
                    <circle cx="190" cy="368" r="4.5" fill="#FFFFFF" stroke="#E11D48" strokeWidth="2.2" />
                    <circle cx="335" cy="340" r="4.5" fill="#FFFFFF" stroke="#E11D48" strokeWidth="2.2" />
                    <circle cx="476" cy="324" r="5" fill="#E11D48" stroke="#FFFFFF" strokeWidth="2" />
                  </g>
                </svg>
            </div>
          </RevealAnimation>
        </div>
      </div>
    </section>
  );
};

WhyChooseUs.displayName = 'WhyChooseUs';
export default WhyChooseUs;
