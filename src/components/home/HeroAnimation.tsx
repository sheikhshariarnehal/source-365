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
            <filter id="s365-eco-cardShadow" x="-18%" y="-22%" width="136%" height="150%">
              <feDropShadow dx="0" dy="10" stdDeviation="12" floodColor="#0F172A" floodOpacity="0.10" />
            </filter>
            <filter id="s365-eco-hubShadow" x="-30%" y="-30%" width="160%" height="160%">
              <feDropShadow dx="0" dy="14" stdDeviation="18" floodColor="#0F172A" floodOpacity="0.22" />
            </filter>

            <filter id="s365-eco-neonGlow" x="-45%" y="-45%" width="190%" height="190%">
              <feGaussianBlur stdDeviation="3.5" result="blur1" />
              <feGaussianBlur stdDeviation="7" result="blur2" />
              <feMerge>
                <feMergeNode in="blur2" />
                <feMergeNode in="blur1" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="s365-eco-neonStrong" x="-80%" y="-80%" width="260%" height="260%">
              <feGaussianBlur stdDeviation="4" result="b1" />
              <feGaussianBlur stdDeviation="10" result="b2" />
              <feMerge>
                <feMergeNode in="b2" />
                <feMergeNode in="b1" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            <linearGradient id="s365-eco-hubBg" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0B1120" />
              <stop offset="55%" stopColor="#131C31" />
              <stop offset="100%" stopColor="#1E293B" />
            </linearGradient>
            <radialGradient id="s365-eco-neonAura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FF003C" stopOpacity="0.45" />
              <stop offset="55%" stopColor="#FF1744" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#FF1744" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="s365-eco-neonStroke" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FF4D6D" />
              <stop offset="50%" stopColor="#FF003C" />
              <stop offset="100%" stopColor="#FF2A5F" />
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
                font-family: 'Inter', 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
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
                0%, 50%, 100% { stroke: #E2E8F0; stroke-width: 1.4px; }
                72%, 82%      { stroke: #FF1744; stroke-width: 1.8px; }
              }
              @keyframes s365EcoFloat {
                0%, 100% { transform: translateY(0px); }
                50%      { transform: translateY(-4.5px); }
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
            <rect x="362" y="24" width="196" height="80" rx="18" fill="#FFFFFF" />
            <rect className="s365-eco-border-pulse s365-eco-nofill" x="362" y="24" width="196" height="80" rx="18" fill="none" stroke="#E2E8F0" strokeWidth="1.4" />
            <rect x="443" y="36" width="34" height="34" rx="10" fill="#FFF1F2" />

            <path className="s365-eco-nofill" d="M 452 55 L 456 55 L 464 49 V 59 L 456 55 M 454 55 L 455.5 60.5" fill="none" stroke="#E11D48" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            <path className="s365-eco-nofill" d="M 467 51 L 470 48 M 467 54 H 471" fill="none" stroke="#FF003C" strokeWidth="1.8" strokeLinecap="round" />
            <text x="460" y="89" textAnchor="middle" className="s365-eco-font" fontSize="13" fontWeight="700" fill="#0F172A">Performance Marketing</text>
          </g>

          <g className="s365-eco-card-b" filter="url(#s365-eco-cardShadow)">
            <rect x="652" y="131" width="196" height="80" rx="18" fill="#FFFFFF" />
            <rect className="s365-eco-border-pulse-alt s365-eco-nofill" x="652" y="131" width="196" height="80" rx="18" fill="none" stroke="#E2E8F0" strokeWidth="1.4" />
            <rect x="733" y="143" width="34" height="34" rx="10" fill="#FFF1F2" />

            <path className="s365-eco-nofill" d="M 745 155 L 740 160 L 745 165 M 755 155 L 760 160 L 755 165 M 752 153 L 748 167" fill="none" stroke="#E11D48" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
            <text x="750" y="196" textAnchor="middle" className="s365-eco-font" fontSize="13" fontWeight="700" fill="#0F172A">Web Development</text>
          </g>

          <g className="s365-eco-card-c" filter="url(#s365-eco-cardShadow)">
            <rect x="696" y="300" width="196" height="80" rx="18" fill="#FFFFFF" />
            <rect className="s365-eco-border-pulse s365-eco-nofill" x="696" y="300" width="196" height="80" rx="18" fill="none" stroke="#E2E8F0" strokeWidth="1.4" />
            <rect x="777" y="312" width="34" height="34" rx="10" fill="#FFF1F2" />

            <rect className="s365-eco-nofill" x="788" y="319" width="12" height="20" rx="2.5" fill="none" stroke="#E11D48" strokeWidth="1.9" />
            <line className="s365-eco-nofill" x1="792.5" y1="335.5" x2="795.5" y2="335.5" fill="none" stroke="#E11D48" strokeWidth="1.9" strokeLinecap="round" />
            <text x="794" y="365" textAnchor="middle" className="s365-eco-font" fontSize="13" fontWeight="700" fill="#0F172A">App Development</text>
          </g>

          <g className="s365-eco-card-d" filter="url(#s365-eco-cardShadow)">
            <rect x="652" y="469" width="196" height="80" rx="18" fill="#FFFFFF" />
            <rect className="s365-eco-border-pulse-alt s365-eco-nofill" x="652" y="469" width="196" height="80" rx="18" fill="none" stroke="#E2E8F0" strokeWidth="1.4" />
            <rect x="733" y="481" width="34" height="34" rx="10" fill="#FFF1F2" />

            <path className="s365-eco-nofill" d="M 739 498 H 744 L 747 490 L 752 506 L 755 496 L 761 498" fill="none" stroke="#E11D48" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <text x="750" y="534" textAnchor="middle" className="s365-eco-font" fontSize="13" fontWeight="700" fill="#0F172A">Server-Side Tracking</text>
          </g>

          <g className="s365-eco-card-a" filter="url(#s365-eco-cardShadow)">
            <rect x="362" y="576" width="196" height="80" rx="18" fill="#FFFFFF" />
            <rect className="s365-eco-border-pulse s365-eco-nofill" x="362" y="576" width="196" height="80" rx="18" fill="none" stroke="#E2E8F0" strokeWidth="1.4" />
            <rect x="443" y="588" width="34" height="34" rx="10" fill="#FFF1F2" />

            <circle className="s365-eco-nofill" cx="458.5" cy="603.5" r="7" fill="none" stroke="#E11D48" strokeWidth="1.9" />
            <line className="s365-eco-nofill" x1="463.8" y1="608.8" x2="468.5" y2="613.5" fill="none" stroke="#E11D48" strokeWidth="2" strokeLinecap="round" />
            <path className="s365-eco-nofill" d="M 455 605.5 L 457.8 602.5 L 459.8 604.2 L 462.5 600.8" fill="none" stroke="#FF003C" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            <text x="460" y="641" textAnchor="middle" className="s365-eco-font" fontSize="13" fontWeight="700" fill="#0F172A">SEO Optimization</text>
          </g>

          <g className="s365-eco-card-b" filter="url(#s365-eco-cardShadow)">
            <rect x="72" y="469" width="196" height="80" rx="18" fill="#FFFFFF" />
            <rect className="s365-eco-border-pulse-alt s365-eco-nofill" x="72" y="469" width="196" height="80" rx="18" fill="none" stroke="#E2E8F0" strokeWidth="1.4" />
            <rect x="153" y="481" width="34" height="34" rx="10" fill="#FFF1F2" />

            <rect className="s365-eco-nofill" x="160.5" y="491" width="19" height="14" rx="2.5" fill="none" stroke="#E11D48" strokeWidth="1.9" />
            <path className="s365-eco-nofill" d="M 161.5 492.5 L 170 499 L 178.5 492.5" fill="none" stroke="#E11D48" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
            <text x="170" y="534" textAnchor="middle" className="s365-eco-font" fontSize="13" fontWeight="700" fill="#0F172A">Email Marketing</text>
          </g>

          <g className="s365-eco-card-c" filter="url(#s365-eco-cardShadow)">
            <rect x="28" y="300" width="196" height="80" rx="18" fill="#FFFFFF" />
            <rect className="s365-eco-border-pulse s365-eco-nofill" x="28" y="300" width="196" height="80" rx="18" fill="none" stroke="#E2E8F0" strokeWidth="1.4" />
            <rect x="109" y="312" width="34" height="34" rx="10" fill="#FFF1F2" />

            <path className="s365-eco-nofill" d="M 126 319.5 L 134 322.8 V 328.8 C 134 333.8 130.6 337.9 126 339.4 C 121.4 337.9 118 333.8 118 328.8 V 322.8 L 126 319.5 Z" fill="none" stroke="#E11D48" strokeWidth="1.9" strokeLinejoin="round" />
            <path className="s365-eco-nofill" d="M 122.6 329.3 L 125 331.7 L 129.6 327.1" fill="none" stroke="#E11D48" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
            <text x="126" y="365" textAnchor="middle" className="s365-eco-font" fontSize="13" fontWeight="700" fill="#0F172A">Software QA (SQA)</text>
          </g>

          <g className="s365-eco-card-d" filter="url(#s365-eco-cardShadow)">
            <rect x="72" y="131" width="196" height="80" rx="18" fill="#FFFFFF" />
            <rect className="s365-eco-border-pulse-alt s365-eco-nofill" x="72" y="131" width="196" height="80" rx="18" fill="none" stroke="#E2E8F0" strokeWidth="1.4" />
            <rect x="153" y="143" width="34" height="34" rx="10" fill="#FFF1F2" />

            <rect className="s365-eco-nofill" x="162" y="152" width="16" height="16" rx="2" fill="none" stroke="#E11D48" strokeWidth="1.7" strokeDasharray="3 2" />
            <path className="s365-eco-nofill" d="M 166 164 L 174 156 M 170.5 155.5 L 174.5 159.5" fill="none" stroke="#FF003C" strokeWidth="1.9" strokeLinecap="round" />
            <circle cx="162" cy="152" r="2" fill="#E11D48" />
            <circle cx="178" cy="152" r="2" fill="#E11D48" />
            <circle cx="162" cy="168" r="2" fill="#E11D48" />
            <circle cx="178" cy="168" r="2" fill="#E11D48" />
            <text x="170" y="196" textAnchor="middle" className="s365-eco-font" fontSize="13" fontWeight="700" fill="#0F172A">UI/UX &amp; Brand Design</text>
          </g>
        </svg>
      </div>
    </div>
  );
};

export default HeroAnimation;