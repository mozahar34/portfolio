import { useEffect } from 'react';
import { ExternalLink, ShieldCheck, X } from 'lucide-react';
import type { CertificationItem, Locale } from '../data/portfolioData';

interface PreviewProps {
  kind: 'mercor' | 'sovrano';
  idPrefix: string;
}

export function CertificateVectorPreview({ kind, idPrefix }: PreviewProps) {
  if (kind === 'mercor') {
    const g0 = `${idPrefix}-mg0`;
    const g1 = `${idPrefix}-mg1`;
    const g2 = `${idPrefix}-mg2`;
    const g3 = `${idPrefix}-mg3`;

    return (
      <div
        className="relative h-full w-full overflow-hidden bg-white text-left [container-type:inline-size]"
        role="img"
        aria-label="Mercor verified certificate for MD MOZAHARUL ISLAM in Introduction to Agents"
      >
        <div className="flex h-full w-full overflow-hidden">
          <div className="relative w-[30%] shrink-0 overflow-hidden bg-white" aria-hidden="true">
            <div className="flex h-full flex-col">
              {[100, 83.6, 69.6, 53.8, 39.2, 25.8, 39.2, 53.8, 69.6, 83.6, 100].map(
                (widthPct, idx) => (
                  <div
                    key={idx}
                    className="min-h-0 flex-1 bg-gradient-to-r from-[#4f46e5] via-[#6366f1] to-[#818cf8]"
                    style={{ width: `${widthPct}%` }}
                  />
                )
              )}
            </div>
          </div>

          <div className="flex min-h-0 min-w-0 flex-1 flex-col pb-[3.2cqi] pl-[2cqi] pr-[3.5cqi] pt-[3.4cqi]">
            <div className="flex items-center justify-between gap-[2cqi]">
              <div className="font-mono text-[1.4cqi] font-medium uppercase tracking-[0.22em] text-slate-900">
                Certificate of Recognition
              </div>
              <svg
                viewBox="0 0 46.2956 40.5565"
                fill="none"
                className="block h-[4.4cqi] w-auto shrink-0"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M36.3742 18.8107L36.1641 35.797C36.1641 35.797 35.9649 37.3218 37.4626 37.8897C38.9602 38.4575 44.471 40.5529 44.471 40.5529C44.471 40.5529 45.1405 40.6383 45.749 39.9687C46.3549 39.3006 46.2749 38.6703 46.2749 37.8883V11.9676C46.2749 11.9676 47.0488 2.13337 39.0808 0.157296C39.0808 0.157296 34.7316 -0.901216 31.369 2.47355C32.7053 3.16071 33.9916 4.36424 34.8928 6.41079C36.7646 10.6557 36.3729 18.812 36.3729 18.812H36.3742V18.8107ZM31.3121 2.53048C31.2809 2.56301 31.2497 2.59418 31.2185 2.62671C31.2497 2.59418 31.2809 2.56165 31.3121 2.53048Z"
                  fill={`url(#${g0})`}
                />
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M0.0291231 37.4925C0.0291231 37.4925 -0.365278 40.4417 1.82358 40.4837L8.75609 37.5887C8.75609 37.5887 10.1683 37.1306 10.0911 35.694C10.0138 34.256 9.61266 18.6114 9.61266 18.6114C9.61266 18.6114 6.63093 4.57154 1.91303 3.43442C1.03884 4.67183 0.57261 6.01768 0.32323 7.02604C0.0724936 8.03847 0.0277677 8.59687 0.0182804 9.60523C-0.0278008 14.7799 0.0277677 37.4925 0.0277677 37.4925H0.0291231Z"
                  fill={`url(#${g1})`}
                />
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M9.61259 18.6103C9.61259 18.6103 14.508 29.9002 16.8365 31.6079C16.8365 31.6079 22.0274 26.8168 23.1686 21.5717L17.6565 8.0143C17.6565 8.0143 14.466 -0.620507 7.61754 0.145254C4.79304 0.461046 3.02298 1.85975 1.91296 3.43193C6.63086 4.56905 9.61259 18.6089 9.61259 18.6089V18.6103Z"
                  fill={`url(#${g2})`}
                />
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M16.8368 31.6079C19.1666 33.3156 22.086 34.8688 26.0923 33.4715C30.0987 32.0741 31.5272 28.9677 31.9934 28.0054C32.4597 27.0431 36.3725 18.8122 36.3725 18.8122C36.3725 18.8122 36.7642 10.6572 34.8925 6.41095C33.9898 4.36441 32.705 3.16087 31.3686 2.47372C31.1653 2.67838 30.9648 2.89794 30.7682 3.13648C30.7682 3.13648 29.9076 4.15704 29.253 5.92032C28.5983 7.68225 23.1689 21.5717 23.1689 21.5717C22.0277 26.8168 16.8368 31.6079 16.8368 31.6079Z"
                  fill={`url(#${g3})`}
                />
                <defs>
                  <linearGradient id={g0} x1="49.2223" y1="28.1542" x2="27.607" y2="8.9462" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#5A4AFC" />
                    <stop offset="1" stopColor="#8C8FFF" />
                  </linearGradient>
                  <linearGradient id={g1} x1="7.62032" y1="3.44513" x2="2.73016" y2="39.4962" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#5A4AFC" />
                    <stop offset="1" stopColor="#8C8FFF" />
                  </linearGradient>
                  <linearGradient id={g2} x1="21.7387" y1="24.5924" x2="4.09627" y2="3.53439" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#5A4AFC" />
                    <stop offset="1" stopColor="#8C8FFF" />
                  </linearGradient>
                  <linearGradient id={g3} x1="36.7017" y1="9.35256" x2="19.5458" y2="30.3489" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#5A4AFC" />
                    <stop offset="1" stopColor="#8C8FFF" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            <div className="flex min-h-0 flex-1 flex-col justify-center">
              <div className="mt-[2.4cqi] text-[1.6cqi] text-slate-700">
                This certifies that
              </div>
              <div className="mt-[1.4cqi] font-display text-[5.3cqi] font-semibold leading-[1.06] tracking-[-0.03em] text-slate-900">
                MD MOZAHARUL ISLAM
              </div>
              <div className="mt-[2cqi] h-px bg-slate-200" />
              <p className="mt-[1.6cqi] text-[1.45cqi] leading-[1.5] text-slate-800">
                has successfully completed the “Introduction to Agents” course, demonstrating rigor, calibration, and clarity in AI agent evaluation.
              </p>
            </div>

            <div className="mt-[1.6cqi] flex flex-col">
              <svg
                viewBox="0 0 134 34"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.25"
                className="h-[3.8cqi] w-[15cqi] text-slate-400"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  d="M0.625 32.8314C5.71987 27.1303 12.3066 20.4922 20.6233 13.3162C24.8394 9.67759 29.599 6.70789 33.2066 4.47525C36.8142 2.24261 39.2674 1.00754 40.5779 0.701067C41.8891 0.395362 41.9833 1.05657 41.9848 1.72774C41.9863 3.06319 41.413 4.59018 40.4577 6.25585C38.2509 10.1044 27.8675 12.4971 23.0329 13.9919C18.2281 15.4783 34.3976 14.706 37.8292 15.4676C38.8549 15.6951 38.2379 16.2284 37.1854 16.659C34.6142 17.5623 27.2651 19.2762 17.7421 21.3725C14.0028 22.2406 12.4842 22.7126 11.4906 22.911"
                />
                <path
                  strokeLinecap="round"
                  d="M54.4791 20.4907C58.6362 18.0167 66.2923 13.199 67.0057 12.2428C67.4038 11.7088 67.6242 10.9066 67.0111 10.2775C65.334 8.55747 61.0022 9.19953 56.3146 10.5955C46.7594 13.4418 43.2942 19.8632 42.7569 21.6905C42.4446 22.7524 37.7562 19.395 33.6755 17.7922C32.8504 17.4681 35.955 16.4299 46.9179 15.9265C57.8807 15.4224 76.9658 15.0485 87.5521 15.0922C98.1391 15.1351 99.6485 15.6078 100.283 16.2759C100.918 16.944 100.634 17.7937 99.7748 18.7039C97.7556 20.8431 94.791 22.0973 93.864 22.2904C91.1466 22.8574 100.17 18.2657 107.918 16.138C113.417 14.6286 122.419 13.5867 127.346 12.7362C132.272 11.885 132.933 11.5999 133.035 11.4521C133.137 11.3042 132.661 11.3027 132.171 11.3011"
                />
              </svg>
              <div className="mt-[0.8cqi] text-[1.6cqi] font-semibold text-slate-900">
                Brendan Foody
              </div>
              <div className="text-[1.45cqi] text-slate-500">CEO of Mercor</div>
            </div>

            <div className="mt-[2.8cqi] flex items-end justify-between gap-[2.4cqi]">
              <div className="flex min-w-0 flex-1 items-end divide-x divide-slate-200">
                <div className="shrink-0 pr-[2.4cqi]">
                  <div className="font-mono text-[1.35cqi] font-medium text-slate-900">
                    October 10, 2026
                  </div>
                  <div className="mt-[0.3cqi] font-mono text-[1.05cqi] text-slate-400">
                    Date of completion
                  </div>
                </div>
                <div className="shrink-0 px-[2.4cqi]">
                  <div className="font-mono text-[1.35cqi] font-medium text-slate-900">
                    MRC-2026-T2CRV6JD
                  </div>
                  <div className="mt-[0.3cqi] font-mono text-[1.05cqi] text-slate-400">
                    Certification Number
                  </div>
                </div>
                <div className="min-w-0 flex-1 pl-[2.4cqi]">
                  <div className="truncate font-mono text-[1.2cqi] font-medium text-indigo-700">
                    Mercor Verified
                  </div>
                  <div className="mt-[0.3cqi] font-mono text-[1.05cqi] text-slate-400">
                    Authenticity
                  </div>
                </div>
              </div>
              <div className="h-[5.4cqi] w-[5.4cqi] shrink-0 overflow-hidden rounded-[0.4cqi] border border-slate-200 bg-white">
                <svg viewBox="0 0 33 33" className="h-full w-full" aria-hidden="true">
                  <path fill="#FFFFFF" d="M0,0 h33v33H0z" shapeRendering="crispEdges" />
                  <path
                    fill="#000000"
                    shapeRendering="crispEdges"
                    d="M0 0h7v1H0zM8 0h1v1H8zM14 0h1v1H14zM16 0h1v1H16zM18 0h1v1H18zM21 0h2v1H21zM26,0 h7v1H26zM0 1h1v1H0zM6 1h1v1H6zM8 1h3v1H8zM17 1h3v1H17zM21 1h2v1H21zM24 1h1v1H24zM26 1h1v1H26zM32,1 h1v1H32zM0 2h1v1H0zM2 2h3v1H2zM6 2h1v1H6zM8 2h5v1H8zM18 2h1v1H18zM21 2h3v1H21zM26 2h1v1H26zM28 2h3v1H28zM32,2 h1v1H32zM0 3h1v1H0zM2 3h3v1H2zM6 3h1v1H6zM9 3h1v1H9zM12 3h1v1H12zM15 3h1v1H15zM20 3h4v1H20zM26 3h1v1H26zM28 3h3v1H28zM32,3 h1v1H32zM0 4h1v1H0zM2 4h3v1H2zM6 4h1v1H6zM8 4h1v1H8zM11 4h5v1H11zM18 4h1v1H18zM24 4h1v1H24zM26 4h1v1H26zM28 4h3v1H28zM32,4 h1v1H32zM0 5h1v1H0zM6 5h1v1H6zM10 5h1v1H10zM13 5h2v1H13zM23 5h2v1H23zM26 5h1v1H26zM32,5 h1v1H32zM0 6h7v1H0zM8 6h1v1H8zM10 6h1v1H10zM12 6h1v1H12zM14 6h1v1H14zM16 6h1v1H16zM18 6h1v1H18zM20 6h1v1H20zM22 6h1v1H22zM24 6h1v1H24zM26,6 h7v1H26zM9 7h1v1H9zM12 7h2v1H12zM22 7h3v1H22zM0 8h1v1H0zM3 8h6v1H3zM12 8h1v1H12zM14 8h4v1H14zM19 8h1v1H19zM24 8h2v1H24zM28 8h1v1H28zM30,8 h3v1H30zM0 9h1v1H0zM2 9h3v1H2zM8 9h1v1H8zM11 9h1v1H11zM15 9h1v1H15zM18 9h2v1H18zM21 9h4v1H21zM28 9h3v1H28zM0 10h4v1H0zM5 10h2v1H5zM8 10h3v1H8zM14 10h2v1H14zM17 10h1v1H17zM20 10h4v1H20zM26 10h1v1H26zM28,10 h5v1H28zM0 11h1v1H0zM7 11h2v1H7zM12 11h1v1H12zM14 11h7v1H14zM24 11h1v1H24zM26 11h2v1H26zM30 11h1v1H30zM32,11 h1v1H32zM0 12h3v1H0zM4 12h3v1H4zM8 12h1v1H8zM11 12h8v1H11zM21 12h1v1H21zM26 12h1v1H26zM28 12h1v1H28zM31,12 h2v1H31zM3 13h3v1H3zM8 13h2v1H8zM16 13h3v1H16zM20 13h1v1H20zM22 13h6v1H22zM1 14h2v1H1zM4 14h1v1H4zM6 14h1v1H6zM9 14h1v1H9zM11 14h2v1H11zM16 14h1v1H16zM19 14h1v1H19zM21 14h1v1H21zM24 14h1v1H24zM26 14h1v1H26zM28 14h3v1H28zM1 15h1v1H1zM3 15h1v1H3zM5 15h1v1H5zM7 15h2v1H7zM10 15h1v1H10zM12 15h1v1H12zM15 15h1v1H15zM19 15h1v1H19zM24 15h2v1H24zM27 15h1v1H27zM29 15h2v1H29zM32,15 h1v1H32zM3 16h1v1H3zM5 16h3v1H5zM9 16h2v1H9zM12 16h1v1H12zM16 16h1v1H16zM18 16h1v1H18zM20 16h1v1H20zM22 16h8v1H22zM0 17h1v1H0zM3 17h1v1H3zM5 17h1v1H5zM8 17h1v1H8zM12 17h1v1H12zM14 17h2v1H14zM18 17h2v1H18zM25 17h2v1H25zM28 17h1v1H28zM30,17 h3v1H30zM2 18h2v1H2zM6 18h2v1H6zM9 18h1v1H9zM11 18h2v1H11zM14 18h2v1H14zM19 18h3v1H19zM23 18h5v1H23zM29 18h2v1H29zM32,18 h1v1H32zM0 19h2v1H0zM4 19h1v1H4zM7 19h3v1H7zM11 19h1v1H11zM13 19h2v1H13zM17 19h2v1H17zM20 19h1v1H20zM23 19h2v1H23zM28 19h3v1H28zM32,19 h1v1H32zM0 20h1v1H0zM3 20h4v1H3zM8 20h1v1H8zM12 20h2v1H12zM15 20h1v1H15zM19 20h2v1H19zM22 20h1v1H22zM25 20h1v1H25zM27 20h3v1H27zM0 21h1v1H0zM2 21h4v1H2zM7 21h1v1H7zM10 21h3v1H10zM16 21h3v1H16zM23 21h2v1H23zM27 21h4v1H27zM0 22h1v1H0zM2 22h1v1H2zM4 22h3v1H4zM13 22h4v1H13zM20 22h1v1H20zM23 22h4v1H23zM28 22h2v1H28zM31,22 h2v1H31zM0 23h1v1H0zM3 23h1v1H3zM8 23h3v1H8zM12 23h2v1H12zM16 23h2v1H16zM19 23h1v1H19zM22 23h1v1H22zM24 23h4v1H24zM30 23h1v1H30zM32,23 h1v1H32zM0 24h2v1H0zM3 24h1v1H3zM6 24h2v1H6zM10 24h2v1H10zM13 24h4v1H13zM19 24h1v1H19zM23 24h6v1H23zM32,24 h1v1H32zM8 25h3v1H8zM13 25h4v1H13zM18 25h1v1H18zM23 25h2v1H23zM28 25h1v1H28zM30 25h2v1H30zM0 26h7v1H0zM8 26h3v1H8zM12 26h1v1H12zM15 26h1v1H15zM18 26h3v1H18zM22 26h3v1H22zM26 26h1v1H26zM28 26h1v1H28zM30 26h1v1H30zM0 27h1v1H0zM6 27h1v1H6zM8 27h1v1H8zM13 27h2v1H13zM19 27h1v1H19zM22 27h3v1H22zM28 27h3v1H28zM0 28h1v1H0zM2 28h3v1H2zM6 28h1v1H6zM8 28h1v1H8zM10 28h4v1H10zM15 28h1v1H15zM17 28h3v1H17zM21 28h8v1H21zM31,28 h2v1H31zM0 29h1v1H0zM2 29h3v1H2zM6 29h1v1H6zM8 29h1v1H8zM13 29h2v1H13zM20 29h1v1H20zM22 29h1v1H22zM25 29h1v1H25zM27 29h1v1H27zM29 29h1v1H29zM31,29 h2v1H31zM0 30h1v1H0zM2 30h3v1H2zM6 30h1v1H6zM10 30h1v1H10zM13 30h2v1H13zM16 30h2v1H16zM19 30h1v1H19zM22 30h1v1H22zM25 30h1v1H25zM27 30h2v1H27zM30,30 h3v1H30zM0 31h1v1H0zM6 31h1v1H6zM9 31h3v1H9zM13 31h1v1H13zM15 31h2v1H15zM18 31h1v1H18zM20 31h1v1H20zM22 31h2v1H22zM27 31h2v1H27zM30,31 h3v1H30zM0 32h7v1H0zM8 32h1v1H8zM12 32h3v1H12zM16 32h2v1H16zM19 32h1v1H19zM24 32h1v1H24zM27 32h2v1H27z"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Sovrano AI certificate
  const sg0 = `${idPrefix}-sg0`;
  const sg1 = `${idPrefix}-sg1`;

  return (
    <div
      className="relative flex h-full w-full flex-col overflow-hidden bg-white text-center [container-type:inline-size]"
      role="img"
      aria-label="Sovrano AI verified certificate for Md Mozaharul Islam in AI Training and Evaluation: The Basics"
    >
      {/* Top deep blue header bar */}
      <div className="flex items-center justify-between bg-gradient-to-r from-[#042b57] via-[#063f7a] to-[#0a559d] px-[4.2cqi] py-[2.2cqi] text-white">
        <div className="flex items-center gap-[1.8cqi]">
          <svg
            width="88"
            height="112"
            viewBox="0 0 88 112"
            fill="none"
            className="h-[4.6cqi] w-auto"
            aria-hidden="true"
          >
            <path
              d="M0 93.3267L16.0611 76.7496C18.93 79.7032 22.7713 82.5882 27.5728 85.4388C32.3743 88.278 37.9801 89.6976 44.3781 89.6976C46.9109 89.6976 49.3957 89.2511 51.8325 88.3582C54.2572 87.4652 56.2739 86.1486 57.8704 84.4085C59.4669 82.6684 60.2712 80.5962 60.2712 78.1691C60.2712 74.2767 58.2905 71.22 54.3052 69.0105C50.332 66.801 44.042 64.6945 35.4233 62.691C27.0326 60.6876 20.0824 57.1615 14.5606 52.1128C9.03888 47.064 6.27797 40.5271 6.27797 32.5361C6.27797 26.6402 7.76648 21.2481 10.7434 16.3482C13.7204 11.4483 18.1978 7.5101 24.1517 4.49919C30.1176 1.49973 37.62 0 46.6708 0C54.1732 0 60.4992 0.927314 65.6248 2.75905C70.7625 4.60223 74.8678 6.62858 77.9648 8.8381C81.0498 11.0476 83.2104 12.845 84.4228 14.2074L70.0182 29.3649C67.5935 27.579 64.3885 25.5527 60.4152 23.2859C56.4419 21.0191 51.7484 19.8857 46.3467 19.8857C42.8176 19.8857 39.5286 20.8588 36.4916 22.8051C33.4547 24.7513 31.9421 27.0982 31.9421 29.8343C31.9421 33.4177 33.9348 36.3141 37.9081 38.5236C41.8813 40.7331 47.343 42.5763 54.3052 44.0532C59.7069 45.3125 64.9287 47.2129 69.9583 49.743C74.9758 52.273 79.0931 55.7991 82.2981 60.3212C85.5031 64.8433 87.0997 70.7392 87.0997 78.0089C87.0997 84.3283 85.2151 89.9609 81.4699 94.9066C77.7127 99.8523 72.6351 103.745 66.237 106.595C59.839 109.435 52.6607 110.854 44.7142 110.854C37.4279 110.854 30.9698 110.007 25.34 108.324C19.7102 106.641 14.8007 104.455 10.5994 101.776C6.39805 99.0852 2.86891 96.2804 0 93.3267Z"
              fill="white"
            />
            <path
              d="M55.4927 80.4138C54.7606 90.9635 49.6456 98.9734 49.6456 98.9734C46.2219 104.339 41.6704 108.639 39.0002 110.5C41.6978 111.084 45.0402 111.184 49.5002 111C55.3373 110.761 60.69 108.887 63.0434 108.037C67.8076 106.33 71.442 104.063 73.9312 102.226C73.4287 98.511 72.5293 92.9727 70.8931 86.1178C70.6729 85.1979 70.5681 84.7342 70.4057 84.1213C67.0137 71.8378 59.9847 62.1548 59.9847 62.1548C56.3662 57.8007 51.6141 52.8027 45.5267 47.8861C40.9301 44.177 36.4856 41.246 32.5001 38.9335C47.6362 50.2874 56.4785 66.1327 55.4868 80.3942L55.4927 80.4138Z"
              fill={`url(#${sg0})`}
            />
            <path
              d="M46.731 44.7869C46.2891 45.2382 61.7588 56.1218 70.8606 77.2819C74.5366 85.8208 75.7501 94.5789 76.4995 100.23C77.2579 99.5652 78.6745 98.1706 79.4998 97.2298C80.3707 96.2413 81.4191 95.1022 81.9999 94.2299C80.6107 89.0974 77.706 81.9602 73.5747 74.427C62.7936 54.7816 47.1548 44.3323 46.7235 44.7763L46.731 44.7869Z"
              fill={`url(#${sg1})`}
            />
            <defs>
              <linearGradient id={sg0} x1="17.8852" y1="41.6656" x2="17.8852" y2="111.0454" gradientUnits="userSpaceOnUse">
                <stop stopColor="#2E91F1" />
                <stop offset="1" stopColor="#043B72" />
              </linearGradient>
              <linearGradient id={sg1} x1="17.8852" y1="41.6656" x2="17.8852" y2="111.0454" gradientUnits="userSpaceOnUse">
                <stop stopColor="#2E91F1" />
                <stop offset="1" stopColor="#043B72" />
              </linearGradient>
            </defs>
          </svg>
          <div className="text-left">
            <div className="text-[1.4cqi] uppercase tracking-[0.28em] opacity-80">
              Sovrano AI
            </div>
            <div className="text-[1.85cqi] font-semibold tracking-wide">
              Credential Verification
            </div>
          </div>
        </div>
        <div className="font-mono text-[1.45cqi] uppercase tracking-[0.22em] opacity-85">
          SOV-S35HSAAE
        </div>
      </div>

      {/* Body with ornamental corners */}
      <div className="relative flex flex-1 flex-col items-center justify-center px-[7cqi] py-[3.8cqi]">
        <svg viewBox="0 0 32 32" fill="none" className="absolute left-[2.2cqi] top-[2.2cqi] h-[4.5cqi] w-[4.5cqi] text-[#9cb8d9]" aria-hidden="true">
          <path d="M2 2 L2 14 M2 2 L14 2 M2 2 Q2 8 8 8 M2 2 Q8 2 8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        <svg viewBox="0 0 32 32" fill="none" className="absolute right-[2.2cqi] top-[2.2cqi] h-[4.5cqi] w-[4.5cqi] rotate-90 text-[#9cb8d9]" aria-hidden="true">
          <path d="M2 2 L2 14 M2 2 L14 2 M2 2 Q2 8 8 8 M2 2 Q8 2 8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        <svg viewBox="0 0 32 32" fill="none" className="absolute bottom-[2.2cqi] left-[2.2cqi] h-[4.5cqi] w-[4.5cqi] -rotate-90 text-[#9cb8d9]" aria-hidden="true">
          <path d="M2 2 L2 14 M2 2 L14 2 M2 2 Q2 8 8 8 M2 2 Q8 2 8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        <svg viewBox="0 0 32 32" fill="none" className="absolute bottom-[2.2cqi] right-[2.2cqi] h-[4.5cqi] w-[4.5cqi] rotate-180 text-[#9cb8d9]" aria-hidden="true">
          <path d="M2 2 L2 14 M2 2 L14 2 M2 2 Q2 8 8 8 M2 2 Q8 2 8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>

        <div className="flex w-full max-w-[70%] items-center justify-center gap-[2cqi] text-[#0c4a8a]">
          <span className="h-px flex-1 bg-current opacity-40" />
          <span className="text-[1.45cqi] font-semibold uppercase tracking-[0.26em]">
            Certificate of Completion
          </span>
          <span className="h-px flex-1 bg-current opacity-40" />
        </div>

        <p className="mt-[3cqi] text-[1.45cqi] uppercase tracking-[0.24em] text-slate-500">
          This certifies that
        </p>
        <div className="mt-[1.4cqi] font-display text-[4.8cqi] font-bold tracking-tight text-[#072a52]">
          Md Mozaharul Islam
        </div>
        <div className="mx-auto mt-[1.6cqi] h-px w-[18%] bg-[#9cb8d9]" />
        <p className="mt-[2.2cqi] text-[1.4cqi] uppercase tracking-[0.22em] text-slate-500">
          has successfully completed the
        </p>
        <div className="mt-[1.1cqi] font-display text-[3cqi] font-bold text-slate-900">
          AI Training and Evaluation: The Basics
        </div>
        <p className="mt-[1.6cqi] max-w-[82%] text-[1.4cqi] leading-[1.45] text-slate-600">
          Issued on <span className="font-semibold text-slate-900">December 14, 2026</span>
        </p>

        <div className="mt-[2.4cqi] inline-flex items-center gap-[1.5cqi] rounded-full border border-[#a8c5e5] bg-[#e9f1fa] px-[2.4cqi] py-[0.9cqi]">
          <span className="inline-flex h-[3.6cqi] w-[3.6cqi] items-center justify-center rounded-full bg-[#0a4c8d] text-white">
            <ShieldCheck className="h-[2.1cqi] w-[2.1cqi]" aria-hidden="true" />
          </span>
          <div className="text-left leading-tight">
            <div className="text-[1.05cqi] font-semibold uppercase tracking-[0.16em] text-[#0a4c8d]">
              Verified
            </div>
            <div className="text-[1.55cqi] font-bold text-[#072a52]">
              Sovrano AI
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

interface LightboxProps {
  cert: CertificationItem | null;
  lang: Locale;
  verifyLabel: string;
  closeLabel: string;
  onClose: () => void;
}

export function CertificateLightboxModal({
  cert,
  verifyLabel,
  closeLabel,
  onClose,
}: LightboxProps) {
  useEffect(() => {
    if (!cert) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [cert, onClose]);

  if (!cert) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${cert.issuer} — ${cert.title}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-xs sm:p-8"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-[#0c1a2e]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-5 py-4 dark:border-slate-800 sm:px-6">
          <div className="min-w-0">
            <p className="text-[12.5px] font-semibold text-[#1d4ed8] dark:text-blue-400">
              {cert.issuer}
              {cert.issuedDate ? ` · ${cert.issuedDate}` : ''}
              {cert.credentialId ? ` · ID: ${cert.credentialId}` : ''}
            </p>
            <h3 className="mt-0.5 font-display text-[17px] font-bold leading-snug text-[#0b1f3a] dark:text-slate-100 sm:text-[19px]">
              {cert.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            className="inline-flex min-h-[38px] min-w-[38px] shrink-0 cursor-pointer items-center justify-center rounded-md border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 hover:text-[#0b1f3a] dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <X className="h-4.5 w-4.5" aria-hidden="true" />
          </button>
        </div>

        <div className="overflow-auto bg-slate-100 p-4 dark:bg-[#07111f] sm:p-6">
          <div className="mx-auto max-w-3xl overflow-hidden rounded-lg border border-slate-200 bg-white shadow-md dark:border-slate-700">
            {cert.imageSrc ? (
              <img
                src={cert.imageSrc}
                alt={cert.imageAlt ?? `${cert.issuer} — ${cert.title}`}
                className="block h-auto w-full object-contain"
              />
            ) : cert.previewKind ? (
              <div className="aspect-[10/7] w-full">
                <CertificateVectorPreview kind={cert.previewKind} idPrefix="cert-modal" />
              </div>
            ) : null}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-white px-5 py-3.5 dark:border-slate-800 dark:bg-[#0c1a2e] sm:px-6">
          <span className="font-mono text-[12.5px] text-slate-500 dark:text-slate-400">
            {cert.detail ?? ''}
          </span>
          <div className="flex items-center gap-3">
            {cert.certificateUrl && (
              <a
                href={cert.certificateUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md bg-[#1d4ed8] px-4 py-1.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#1e40af] dark:bg-blue-600 dark:hover:bg-blue-500"
              >
                <span>{verifyLabel}</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>
            )}
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[38px] cursor-pointer items-center rounded-md border border-slate-300 px-4 py-1.5 text-[13px] font-semibold text-[#0b1f3a] transition-colors hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              {closeLabel}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
