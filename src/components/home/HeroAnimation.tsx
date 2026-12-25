'use client';

import React from 'react';

const HeroAnimation = () => {
  return (
    <div className="relative w-full max-w-[620px] lg:max-w-[580px] xl:max-w-[680px] 2xl:max-w-[740px] flex flex-col items-center justify-center">
      {/* Source 365 Digital Ecosystem Animated Diagram */}
      <div
        className="relative w-full flex items-center justify-center select-none overflow-visible min-h-[260px] sm:min-h-[320px] lg:min-h-[340px] xl:min-h-[380px]"
        aria-label="Source 365 Digital Ecosystem Animated Diagram"
      >
        <svg
          id="s365-ecosystem-hero"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 920 680"
          width="100%"
          height="100%"
          fill="none"
          style={{ fill: 'none', background: 'transparent' }}
          role="img"
          aria-label="Source 365 Digital Ecosystem Animated Diagram"
        >
          <title>Source 365 — Digital Ecosystem</title>
          <defs>
            <filter id="s365-eco-cardShadow" x="-16%" y="-18%" width="132%" height="142%">
              <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#0F172A" floodOpacity="0.05" />
            </filter>
            <filter id="s365-eco-hubShadow" x="-26%" y="-26%" width="152%" height="152%">
              <feDropShadow dx="0" dy="10" stdDeviation="14" floodColor="#0F172A" floodOpacity="0.16" />
            </filter>

            <filter id="s365-eco-neonGlow" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="2.2" result="blur1" />
              <feMerge>
                <feMergeNode in="blur1" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="s365-eco-neonStrong" x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="2.5" result="b1" />
              <feMerge>
                <feMergeNode in="b1" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            <linearGradient id="s365-eco-hubBg" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#12141A" />
              <stop offset="100%" stopColor="#1A1A1C" />
            </linearGradient>
            <radialGradient id="s365-eco-neonAura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#E11D48" stopOpacity="0.22" />
              <stop offset="55%" stopColor="#E11D48" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#E11D48" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="s365-eco-neonStroke" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FB7185" />
              <stop offset="50%" stopColor="#E11D48" />
              <stop offset="100%" stopColor="#BE123C" />
            </linearGradient>

            <path id="s365-eco-p1" d="M 460 250 L 460 110" />
            <path id="s365-eco-p2" d="M 522 278 C 572 230, 566 171, 642 171" />
            <path id="s365-eco-p3" d="M 550 340 L 686 340" />
            <path id="s365-eco-p4" d="M 522 402 C 572 450, 566 509, 642 509" />
            <path id="s365-eco-p5" d="M 460 430 L 460 570" />
            <path id="s365-eco-p6" d="M 398 402 C 348 450, 354 509, 278 509" />
            <path id="s365-eco-p7" d="M 370 340 L 234 340" />
            <path id="s365-eco-p8" d="M 398 278 C 348 230, 354 171, 278 171" />

            <style>{`
              #s365-ecosystem-hero {
                fill: none !important;
                background: transparent !important;
              }
              #s365-ecosystem-hero .s365-eco-nofill {
                fill: none !important;
              }
              #s365-ecosystem-hero .s365-eco-font {
                font-family: var(--font-inter-tight), 'Inter Tight', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
              }
              #s365-ecosystem-hero .s365-eco-card-bg {
                fill: #FFFFFF;
              }
              #s365-ecosystem-hero .s365-eco-card-icon-bg {
                fill: #FFF1F2;
              }
              #s365-ecosystem-hero .s365-eco-card-label {
                fill: #1A1A1C;
              }
              .dark #s365-ecosystem-hero .s365-eco-card-bg {
                fill: #181D26;
              }
              .dark #s365-ecosystem-hero .s365-eco-card-icon-bg {
                fill: rgba(225, 29, 72, 0.14);
              }
              .dark #s365-ecosystem-hero .s365-eco-card-label {
                fill: #FCFCFC;
              }
              .dark #s365-ecosystem-hero .s365-eco-border-pulse,
              .dark #s365-ecosystem-hero .s365-eco-border-pulse-alt {
                stroke: #202731;
              }

              /* Rotating faint orbital rings */
              #s365-ecosystem-hero .s365-eco-orbit-cw {
                transform-origin: 460px 340px;
                animation: s365EcoSpinCW 48s linear infinite;
              }
              #s365-ecosystem-hero .s365-eco-orbit-ccw {
                transform-origin: 460px 340px;
                animation: s365EcoSpinCCW 64s linear infinite;
              }

              /* Realistic Heartbeat (Lub-Dub) on Center Source 365 Hub */
              #s365-ecosystem-hero .s365-eco-heartbeat {
                transform-origin: 460px 340px;
                animation: s365EcoHeartbeat 1.8s cubic-bezier(0.25, 0.1, 0.25, 1) infinite;
              }
              #s365-ecosystem-hero .s365-eco-aura-pulse {
                transform-origin: 460px 340px;
                animation: s365EcoAura 1.8s ease-out infinite;
              }

              /* Expanding Neon Heartbeat Shockwave Rings */
              #s365-ecosystem-hero .s365-eco-shock-1 {
                transform-origin: 460px 340px;
                animation: s365EcoShock 1.8s cubic-bezier(0.15, 0.75, 0.35, 1) 0.1s infinite;
              }
              #s365-ecosystem-hero .s365-eco-shock-2 {
                transform-origin: 460px 340px;
                animation: s365EcoShock 1.8s cubic-bezier(0.15, 0.75, 0.35, 1) 0.42s infinite;
              }

              /* Outward Neon Laser Rays (Repeatedly Shooting from Center -> Arrows) */
              #s365-ecosystem-hero .s365-eco-ray {
                stroke-dasharray: 52 210;
                stroke-dashoffset: 262;
                animation: s365EcoRayShoot 1.8s cubic-bezier(0.35, 0, 0.25, 1) infinite;
              }
              #s365-ecosystem-hero .s365-eco-ray-alt {
                stroke-dasharray: 52 210;
                stroke-dashoffset: 262;
                animation: s365EcoRayShoot 1.8s cubic-bezier(0.35, 0, 0.25, 1) 0.32s infinite;
              }

              /* Neon Arrowhead Glow Pulse synced with arriving rays */
              #s365-ecosystem-hero .s365-eco-arrow {
                animation: s365EcoArrowFlare 1.8s ease-in-out infinite;
              }
              #s365-ecosystem-hero .s365-eco-arrow-alt {
                animation: s365EcoArrowFlare 1.8s ease-in-out 0.32s infinite;
              }

              /* Subtle floating service cards */
              #s365-ecosystem-hero .s365-eco-card-a { animation: s365EcoFloat 4.2s ease-in-out infinite; }
              #s365-ecosystem-hero .s365-eco-card-b { animation: s365EcoFloat 4.6s ease-in-out -1.1s infinite; }
              #s365-ecosystem-hero .s365-eco-card-c { animation: s365EcoFloat 4.4s ease-in-out -2.2s infinite; }
              #s365-ecosystem-hero .s365-eco-card-d { animation: s365EcoFloat 4.8s ease-in-out -3.1s infinite; }

              /* Card neon border pulse */
              #s365-ecosystem-hero .s365-eco-border-pulse {
                animation: s365EcoBorderGlow 1.8s ease-in-out infinite;
              }
              #s365-ecosystem-hero .s365-eco-border-pulse-alt {
                animation: s365EcoBorderGlow 1.8s ease-in-out 0.32s infinite;
              }

              @keyframes s365EcoSpinCW {
                from { transform: rotate(0deg); }
                to   { transform: rotate(360deg); }
              }
              @keyframes s365EcoSpinCCW {
                from { transform: rotate(360deg); }
                to   { transform: rotate(0deg); }
              }
              @keyframes s365EcoHeartbeat {
                0%   { transform: scale(1); }
                10%  { transform: scale(1.07); }
                20%  { transform: scale(0.99); }
                32%  { transform: scale(1.11); }
                46%  { transform: scale(1); }
                100% { transform: scale(1); }
              }
              @keyframes s365EcoAura {
                0%   { transform: scale(0.95); opacity: 0.45; }
                12%  { transform: scale(1.12); opacity: 0.85; }
                24%  { transform: scale(1.00); opacity: 0.55; }
                34%  { transform: scale(1.22); opacity: 1.00; }
                60%  { transform: scale(0.98); opacity: 0.45; }
                100% { transform: scale(0.95); opacity: 0.45; }
              }
              @keyframes s365EcoShock {
                0%   { transform: scale(0.92); opacity: 0.90; stroke-width: 3px; }
                70%  { opacity: 0.15; }
                100% { transform: scale(1.75); opacity: 0; stroke-width: 0.6px; }
              }
              @keyframes s365EcoRayShoot {
                0%   { stroke-dashoffset: 262; opacity: 0; }
                12%  { opacity: 1; }
                82%  { opacity: 1; }
                100% { stroke-dashoffset: 0; opacity: 0; }
              }
              @keyframes s365EcoArrowFlare {
                0%, 42%, 100% { opacity: 0.55; }
                68%, 80%      { opacity: 1; }
              }
              @keyframes s365EcoBorderGlow {
                0%, 50%, 100% { stroke: #E3E7ED; stroke-width: 1.25px; }
                72%, 82%      { stroke: #E11D48; stroke-width: 1.6px; }
              }
              @keyframes s365EcoFloat {
                0%, 100% { transform: translateY(0px); }
                50%      { transform: translateY(-3px); }
              }

              @media (prefers-reduced-motion: reduce) {
                #s365-ecosystem-hero * { animation: none !important; }
              }
            `}</style>
          </defs>

          <g className="s365-eco-orbit-cw">
            <circle className="s365-eco-nofill" cx="460" cy="340" r="196" fill="none" stroke="#FDA4AF" strokeOpacity="0.45" strokeWidth="1.3" strokeDasharray="4 8" />
            <circle cx="460" cy="144" r="3.5" fill="#FF1744" opacity="0.75" />
            <circle cx="460" cy="536" r="3.5" fill="#FF1744" opacity="0.75" />
          </g>
          <g className="s365-eco-orbit-ccw">
            <circle className="s365-eco-nofill" cx="460" cy="340" r="292" fill="none" stroke="#FCA5A5" strokeOpacity="0.32" strokeWidth="1.2" strokeDasharray="5 10" />
            <circle cx="168" cy="340" r="3" fill="#FF4D6D" opacity="0.55" />
            <circle cx="752" cy="340" r="3" fill="#FF4D6D" opacity="0.55" />
          </g>

          <g stroke="#FF1744" strokeOpacity="0.24" strokeWidth="2.2" strokeLinecap="round" fill="none">
            <use href="#s365-eco-p1" className="s365-eco-nofill" />
            <use href="#s365-eco-p2" className="s365-eco-nofill" />
            <use href="#s365-eco-p3" className="s365-eco-nofill" />
            <use href="#s365-eco-p4" className="s365-eco-nofill" />
            <use href="#s365-eco-p5" className="s365-eco-nofill" />
            <use href="#s365-eco-p6" className="s365-eco-nofill" />
            <use href="#s365-eco-p7" className="s365-eco-nofill" />
            <use href="#s365-eco-p8" className="s365-eco-nofill" />
          </g>

          <g filter="url(#s365-eco-neonGlow)" stroke="#FF003C" strokeWidth="3.2" strokeLinecap="round" fill="none">
            <use href="#s365-eco-p1" className="s365-eco-ray s365-eco-nofill" />
            <use href="#s365-eco-p3" className="s365-eco-ray s365-eco-nofill" />
            <use href="#s365-eco-p5" className="s365-eco-ray s365-eco-nofill" />
            <use href="#s365-eco-p7" className="s365-eco-ray s365-eco-nofill" />

            <use href="#s365-eco-p2" className="s365-eco-ray-alt s365-eco-nofill" />
            <use href="#s365-eco-p4" className="s365-eco-ray-alt s365-eco-nofill" />
            <use href="#s365-eco-p6" className="s365-eco-ray-alt s365-eco-nofill" />
            <use href="#s365-eco-p8" className="s365-eco-ray-alt s365-eco-nofill" />
          </g>

          <g filter="url(#s365-eco-neonStrong)">
            <circle r="4" fill="#FFFFFF" stroke="#FF003C" strokeWidth="2" opacity="0">
              <animateMotion dur="1.8s" begin="0.1s" repeatCount="indefinite" calcMode="spline" keyTimes="0;1" keySplines="0.25 0.1 0.25 1"><mpath href="#s365-eco-p1" /></animateMotion>
              <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.12;0.82;1" dur="1.8s" begin="0.1s" repeatCount="indefinite" />
            </circle>
            <circle r="4" fill="#FFFFFF" stroke="#FF003C" strokeWidth="2" opacity="0">
              <animateMotion dur="1.8s" begin="0.42s" repeatCount="indefinite" calcMode="spline" keyTimes="0;1" keySplines="0.25 0.1 0.25 1"><mpath href="#s365-eco-p2" /></animateMotion>
              <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.12;0.82;1" dur="1.8s" begin="0.42s" repeatCount="indefinite" />
            </circle>
            <circle r="4" fill="#FFFFFF" stroke="#FF003C" strokeWidth="2" opacity="0">
              <animateMotion dur="1.8s" begin="0.1s" repeatCount="indefinite" calcMode="spline" keyTimes="0;1" keySplines="0.25 0.1 0.25 1"><mpath href="#s365-eco-p3" /></animateMotion>
              <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.12;0.82;1" dur="1.8s" begin="0.1s" repeatCount="indefinite" />
            </circle>
            <circle r="4" fill="#FFFFFF" stroke="#FF003C" strokeWidth="2" opacity="0">
              <animateMotion dur="1.8s" begin="0.42s" repeatCount="indefinite" calcMode="spline" keyTimes="0;1" keySplines="0.25 0.1 0.25 1"><mpath href="#s365-eco-p4" /></animateMotion>
              <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.12;0.82;1" dur="1.8s" begin="0.42s" repeatCount="indefinite" />
            </circle>
            <circle r="4" fill="#FFFFFF" stroke="#FF003C" strokeWidth="2" opacity="0">
              <animateMotion dur="1.8s" begin="0.1s" repeatCount="indefinite" calcMode="spline" keyTimes="0;1" keySplines="0.25 0.1 0.25 1"><mpath href="#s365-eco-p5" /></animateMotion>
              <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.12;0.82;1" dur="1.8s" begin="0.1s" repeatCount="indefinite" />
            </circle>
            <circle r="4" fill="#FFFFFF" stroke="#FF003C" strokeWidth="2" opacity="0">
              <animateMotion dur="1.8s" begin="0.42s" repeatCount="indefinite" calcMode="spline" keyTimes="0;1" keySplines="0.25 0.1 0.25 1"><mpath href="#s365-eco-p6" /></animateMotion>
              <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.12;0.82;1" dur="1.8s" begin="0.42s" repeatCount="indefinite" />
            </circle>
            <circle r="4" fill="#FFFFFF" stroke="#FF003C" strokeWidth="2" opacity="0">
              <animateMotion dur="1.8s" begin="0.1s" repeatCount="indefinite" calcMode="spline" keyTimes="0;1" keySplines="0.25 0.1 0.25 1"><mpath href="#s365-eco-p7" /></animateMotion>
              <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.12;0.82;1" dur="1.8s" begin="0.1s" repeatCount="indefinite" />
            </circle>
            <circle r="4" fill="#FFFFFF" stroke="#FF003C" strokeWidth="2" opacity="0">
              <animateMotion dur="1.8s" begin="0.42s" repeatCount="indefinite" calcMode="spline" keyTimes="0;1" keySplines="0.25 0.1 0.25 1"><mpath href="#s365-eco-p8" /></animateMotion>
              <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.12;0.82;1" dur="1.8s" begin="0.42s" repeatCount="indefinite" />
            </circle>
          </g>

          <g filter="url(#s365-eco-neonGlow)" stroke="#FF003C" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none">
            <path className="s365-eco-arrow s365-eco-nofill" d="M 453 117 L 460 109 L 467 117" fill="none" />
            <path className="s365-eco-arrow-alt s365-eco-nofill" d="M 635 164 L 643 171 L 635 178" fill="none" />
            <path className="s365-eco-arrow s365-eco-nofill" d="M 679 333 L 687 340 L 679 347" fill="none" />
            <path className="s365-eco-arrow-alt s365-eco-nofill" d="M 635 502 L 643 509 L 635 516" fill="none" />
            <path className="s365-eco-arrow s365-eco-nofill" d="M 453 563 L 460 571 L 467 563" fill="none" />
            <path className="s365-eco-arrow-alt s365-eco-nofill" d="M 285 502 L 277 509 L 285 516" fill="none" />
            <path className="s365-eco-arrow s365-eco-nofill" d="M 241 333 L 233 340 L 241 347" fill="none" />
            <path className="s365-eco-arrow-alt s365-eco-nofill" d="M 285 164 L 277 171 L 285 178" fill="none" />
          </g>

          <circle className="s365-eco-aura-pulse" cx="460" cy="340" r="126" fill="url(#s365-eco-neonAura)" />
          <circle className="s365-eco-shock-1 s365-eco-nofill" cx="460" cy="340" r="90" fill="none" stroke="#FF003C" filter="url(#s365-eco-neonGlow)" />
          <circle className="s365-eco-shock-2 s365-eco-nofill" cx="460" cy="340" r="90" fill="none" stroke="#FF4D6D" filter="url(#s365-eco-neonGlow)" />

          <g className="s365-eco-heartbeat">
            <g filter="url(#s365-eco-hubShadow)">
              <circle cx="460" cy="340" r="90" fill="url(#s365-eco-hubBg)" />
            </g>
            <circle className="s365-eco-nofill" cx="460" cy="340" r="90" fill="none" stroke="url(#s365-eco-neonStroke)" strokeWidth="3.5" filter="url(#s365-eco-neonGlow)" />
            <circle className="s365-eco-nofill" cx="460" cy="340" r="82" fill="none" stroke="#FFFFFF" strokeOpacity="0.10" strokeWidth="1" />

            <circle cx="460" cy="340" r="74" fill="#FFFFFF" />
            <circle className="s365-eco-nofill" cx="460" cy="340" r="74" fill="none" stroke="#FFE4E6" strokeWidth="1.5" />

            <g transform="translate(403, 297) scale(0.98)">
              <path d="M 55 7 L 23 7 C 11 7, 4 14.5, 4 23.5 C 4 32.5, 11 39.5, 22.5 39.5 L 35 39.5 C 38.2 39.5, 40.5 37.2, 40.5 34.4 C 40.5 31.6, 38.2 29.4, 35 29.4 L 23 29.4 C 17.2 29.4, 14 26.8, 14 23.2 C 14 19.6, 17.2 16.8, 23.5 16.8 L 48.2 16.8 Z" fill="#0A0A0A" />

              <path d="M 10.5 43.2 L 35.5 43.2 C 39.8 43.2, 42.8 42.0, 45.8 39.0 L 51.2 45.0 C 46.8 49.8, 41.8 52.0, 34.8 52.0 L 4 52.0 Z" fill="#0A0A0A" />

              <path className="s365-eco-nofill" d="M 25.5 23.3 L 36.5 23.3 C 45.5 23.3, 50.8 30.2, 56.5 37.8 C 62.6 46.0, 71.8 50.2, 83.5 50.2 A 21.2 21.2 0 0 0 104.7 29.0 A 21.2 21.2 0 0 0 83.5 7.8 C 72.8 7.8, 64.8 11.8, 59.0 19.2" fill="none" stroke="#FF002B" strokeWidth="7.2" strokeLinecap="round" strokeLinejoin="round" />

              <g stroke="#FF002B" strokeWidth="1.9" strokeLinecap="round" fill="none">
                <line className="s365-eco-nofill" x1="83.5" y1="14.0" x2="83.5" y2="21.2" fill="none" />
                <line className="s365-eco-nofill" x1="73.2" y1="16.8" x2="75.2" y2="19.2" fill="none" />
                <line className="s365-eco-nofill" x1="93.8" y1="16.8" x2="91.8" y2="19.2" fill="none" />
                <line className="s365-eco-nofill" x1="83.5" y1="40.2" x2="83.5" y2="43.8" fill="none" />
                <line className="s365-eco-nofill" x1="73.2" y1="40.8" x2="75.2" y2="38.4" fill="none" />
                <line className="s365-eco-nofill" x1="93.8" y1="40.8" x2="91.8" y2="38.4" fill="none" />
              </g>

              <text x="83.5" y="34.8" textAnchor="middle" className="s365-eco-font" fontSize="16" fontWeight="900" fill="#FF002B" letterSpacing="-0.8">365</text>
            </g>

            <text x="460" y="373" textAnchor="middle" className="s365-eco-font" fontSize="13.5" fontWeight="800" letterSpacing="0.6">
              <tspan fill="#0F172A">SOURCE </tspan><tspan fill="#FF003C">365</tspan>
            </text>
            <text x="460" y="388" textAnchor="middle" className="s365-eco-font" fontSize="8" fontWeight="700" fill="#64748B" letterSpacing="1.1">DIGITAL ECOSYSTEM</text>
          </g>

          <g className="s365-eco-card-a" filter="url(#s365-eco-cardShadow)">
            <rect x="362" y="24" width="196" height="80" rx="16" className="s365-eco-card-bg" />
            <rect className="s365-eco-border-pulse s365-eco-nofill" x="362" y="24" width="196" height="80" rx="16" fill="none" stroke="#E3E7ED" strokeWidth="1.25" />
            <rect x="443" y="35" width="34" height="34" rx="10" className="s365-eco-card-icon-bg" />

            <path className="s365-eco-nofill" d="M 452 54 L 456 54 L 464 48 V 58 L 456 54 M 454 54 L 455.5 59.5" fill="none" stroke="#E11D48" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            <path className="s365-eco-nofill" d="M 467 50 L 470 47 M 467 53 H 471" fill="none" stroke="#E11D48" strokeWidth="1.8" strokeLinecap="round" />
            <text x="460" y="90" textAnchor="middle" className="s365-eco-font s365-eco-card-label" fontSize="14.5" fontWeight="600" letterSpacing="-0.01em">Performance Marketing</text>
          </g>

          <g className="s365-eco-card-b" filter="url(#s365-eco-cardShadow)">
            <rect x="652" y="131" width="196" height="80" rx="16" className="s365-eco-card-bg" />
            <rect className="s365-eco-border-pulse-alt s365-eco-nofill" x="652" y="131" width="196" height="80" rx="16" fill="none" stroke="#E3E7ED" strokeWidth="1.25" />
            <rect x="733" y="142" width="34" height="34" rx="10" className="s365-eco-card-icon-bg" />

            <path className="s365-eco-nofill" d="M 745 154 L 740 159 L 745 164 M 755 154 L 760 159 L 755 164 M 752 152 L 748 166" fill="none" stroke="#E11D48" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
            <text x="750" y="197" textAnchor="middle" className="s365-eco-font s365-eco-card-label" fontSize="14.5" fontWeight="600" letterSpacing="-0.01em">Web Development</text>
          </g>

          <g className="s365-eco-card-c" filter="url(#s365-eco-cardShadow)">
            <rect x="696" y="300" width="196" height="80" rx="16" className="s365-eco-card-bg" />
            <rect className="s365-eco-border-pulse s365-eco-nofill" x="696" y="300" width="196" height="80" rx="16" fill="none" stroke="#E3E7ED" strokeWidth="1.25" />
            <rect x="777" y="311" width="34" height="34" rx="10" className="s365-eco-card-icon-bg" />

            <rect className="s365-eco-nofill" x="788" y="318" width="12" height="20" rx="2.5" fill="none" stroke="#E11D48" strokeWidth="1.9" />
            <line className="s365-eco-nofill" x1="792.5" y1="334.5" x2="795.5" y2="334.5" fill="none" stroke="#E11D48" strokeWidth="1.9" strokeLinecap="round" />
            <text x="794" y="366" textAnchor="middle" className="s365-eco-font s365-eco-card-label" fontSize="14.5" fontWeight="600" letterSpacing="-0.01em">App Development</text>
          </g>

          <g className="s365-eco-card-d" filter="url(#s365-eco-cardShadow)">
            <rect x="652" y="469" width="196" height="80" rx="16" className="s365-eco-card-bg" />
            <rect className="s365-eco-border-pulse-alt s365-eco-nofill" x="652" y="469" width="196" height="80" rx="16" fill="none" stroke="#E3E7ED" strokeWidth="1.25" />
            <rect x="733" y="480" width="34" height="34" rx="10" className="s365-eco-card-icon-bg" />

            <path className="s365-eco-nofill" d="M 739 497 H 744 L 747 489 L 752 505 L 755 495 L 761 497" fill="none" stroke="#E11D48" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <text x="750" y="535" textAnchor="middle" className="s365-eco-font s365-eco-card-label" fontSize="14.5" fontWeight="600" letterSpacing="-0.01em">Server-Side Tracking</text>
          </g>

          <g className="s365-eco-card-a" filter="url(#s365-eco-cardShadow)">
            <rect x="362" y="576" width="196" height="80" rx="16" className="s365-eco-card-bg" />
            <rect className="s365-eco-border-pulse s365-eco-nofill" x="362" y="576" width="196" height="80" rx="16" fill="none" stroke="#E3E7ED" strokeWidth="1.25" />
            <rect x="443" y="587" width="34" height="34" rx="10" className="s365-eco-card-icon-bg" />

            <circle className="s365-eco-nofill" cx="458.5" cy="602.5" r="7" fill="none" stroke="#E11D48" strokeWidth="1.9" />
            <line className="s365-eco-nofill" x1="463.8" y1="607.8" x2="468.5" y2="612.5" fill="none" stroke="#E11D48" strokeWidth="2" strokeLinecap="round" />
            <path className="s365-eco-nofill" d="M 455 604.5 L 457.8 601.5 L 459.8 603.2 L 462.5 599.8" fill="none" stroke="#E11D48" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            <text x="460" y="642" textAnchor="middle" className="s365-eco-font s365-eco-card-label" fontSize="14.5" fontWeight="600" letterSpacing="-0.01em">SEO Optimization</text>
          </g>

          <g className="s365-eco-card-b" filter="url(#s365-eco-cardShadow)">
            <rect x="72" y="469" width="196" height="80" rx="16" className="s365-eco-card-bg" />
            <rect className="s365-eco-border-pulse-alt s365-eco-nofill" x="72" y="469" width="196" height="80" rx="16" fill="none" stroke="#E3E7ED" strokeWidth="1.25" />
            <rect x="153" y="480" width="34" height="34" rx="10" className="s365-eco-card-icon-bg" />

            <rect className="s365-eco-nofill" x="160.5" y="490" width="19" height="14" rx="2.5" fill="none" stroke="#E11D48" strokeWidth="1.9" />
            <path className="s365-eco-nofill" d="M 161.5 491.5 L 170 498 L 178.5 491.5" fill="none" stroke="#E11D48" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
            <text x="170" y="535" textAnchor="middle" className="s365-eco-font s365-eco-card-label" fontSize="14.5" fontWeight="600" letterSpacing="-0.01em">Email Marketing</text>
          </g>

          <g className="s365-eco-card-c" filter="url(#s365-eco-cardShadow)">
            <rect x="28" y="300" width="196" height="80" rx="16" className="s365-eco-card-bg" />
            <rect className="s365-eco-border-pulse s365-eco-nofill" x="28" y="300" width="196" height="80" rx="16" fill="none" stroke="#E3E7ED" strokeWidth="1.25" />
            <rect x="109" y="311" width="34" height="34" rx="10" className="s365-eco-card-icon-bg" />

            <path className="s365-eco-nofill" d="M 126 318.5 L 134 321.8 V 327.8 C 134 332.8 130.6 336.9 126 338.4 C 121.4 336.9 118 332.8 118 327.8 V 321.8 L 126 318.5 Z" fill="none" stroke="#E11D48" strokeWidth="1.9" strokeLinejoin="round" />
            <path className="s365-eco-nofill" d="M 122.6 328.3 L 125 330.7 L 129.6 326.1" fill="none" stroke="#E11D48" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
            <text x="126" y="366" textAnchor="middle" className="s365-eco-font s365-eco-card-label" fontSize="14.5" fontWeight="600" letterSpacing="-0.01em">Software QA (SQA)</text>
          </g>

          <g className="s365-eco-card-d" filter="url(#s365-eco-cardShadow)">
            <rect x="72" y="131" width="196" height="80" rx="16" className="s365-eco-card-bg" />
            <rect className="s365-eco-border-pulse-alt s365-eco-nofill" x="72" y="131" width="196" height="80" rx="16" fill="none" stroke="#E3E7ED" strokeWidth="1.25" />
            <rect x="153" y="142" width="34" height="34" rx="10" className="s365-eco-card-icon-bg" />

            <rect className="s365-eco-nofill" x="162" y="151" width="16" height="16" rx="2" fill="none" stroke="#E11D48" strokeWidth="1.7" strokeDasharray="3 2" />
            <path className="s365-eco-nofill" d="M 166 163 L 174 155 M 170.5 154.5 L 174.5 158.5" fill="none" stroke="#E11D48" strokeWidth="1.9" strokeLinecap="round" />
            <circle cx="162" cy="151" r="2" fill="#E11D48" />
            <circle cx="178" cy="151" r="2" fill="#E11D48" />
            <circle cx="162" cy="167" r="2" fill="#E11D48" />
            <circle cx="178" cy="167" r="2" fill="#E11D48" />
            <text x="170" y="197" textAnchor="middle" className="s365-eco-font s365-eco-card-label" fontSize="14.5" fontWeight="600" letterSpacing="-0.01em">UI/UX &amp; Brand Design</text>
          </g>
        </svg>
      </div>
    </div>
  );
};

export default HeroAnimation;
