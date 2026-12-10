import React from "react";

export function MandalaAura({ className = "", size = 460, opacity = 0.35 }) {
  const petals12 = Array.from({ length: 12 }, (_, i) => i * 30);
  const petals24 = Array.from({ length: 24 }, (_, i) => i * 15);

  return (
    <svg
      className={`mandala-svg ${className}`}
      width={size}
      height={size}
      viewBox="0 0 400 400"
      fill="none"
      style={{ opacity }}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="mandalaGold" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F9E7A8" />
          <stop offset="55%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#9C7320" stopOpacity="0.4" />
        </radialGradient>
      </defs>

      <circle cx="200" cy="200" r="190" stroke="url(#mandalaGold)" strokeWidth="1" strokeDasharray="3 5" />
      <circle cx="200" cy="200" r="172" stroke="url(#mandalaGold)" strokeWidth="1.2" />
      <circle cx="200" cy="200" r="138" stroke="url(#mandalaGold)" strokeWidth="0.9" strokeDasharray="2 4" />
      <circle cx="200" cy="200" r="96" stroke="url(#mandalaGold)" strokeWidth="1.2" />
      <circle cx="200" cy="200" r="54" stroke="url(#mandalaGold)" strokeWidth="1" />

      {petals24.map((deg) => (
        <g key={`p24-${deg}`} transform={`rotate(${deg} 200 200)`}>
          <path
            d="M200 24 C207 46 207 62 200 76 C193 62 193 46 200 24Z"
            stroke="url(#mandalaGold)"
            strokeWidth="0.95"
            fill="rgba(212, 175, 55, 0.06)"
          />
          <circle cx="200" cy="14" r="2.2" fill="#E8C96D" />
        </g>
      ))}

      {petals12.map((deg) => (
        <g key={`p12-${deg}`} transform={`rotate(${deg} 200 200)`}>
          <path
            d="M200 66 C214 94 214 118 200 144 C186 118 186 94 200 66Z"
            stroke="url(#mandalaGold)"
            strokeWidth="1.15"
            fill="rgba(246, 214, 222, 0.08)"
          />
          <path
            d="M200 146 C209 162 209 176 200 190 C191 176 191 162 200 146Z"
            stroke="url(#mandalaGold)"
            strokeWidth="1"
            fill="rgba(212, 175, 55, 0.12)"
          />
        </g>
      ))}
    </svg>
  );
}

export function PeacockFeatherSVG({ className = "", width = 56, height = 90 }) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 80 130"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="featherStem" x1="40" y1="125" x2="40" y2="25" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#35998D" />
        </linearGradient>
        <radialGradient id="featherEye" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#091D34" />
          <stop offset="38%" stopColor="#1B5F8C" />
          <stop offset="68%" stopColor="#2EA89C" />
          <stop offset="88%" stopColor="#E6C35C" />
          <stop offset="100%" stopColor="#1C6B5B" />
        </radialGradient>
      </defs>
      <path d="M40 126 Q38 80 41 26" stroke="url(#featherStem)" strokeWidth="2.2" strokeLinecap="round" />
      <path
        d="M40 14 C62 18 72 44 62 66 C53 84 44 92 40 100 C36 92 27 84 18 66 C8 44 18 18 40 14Z"
        fill="url(#featherEye)"
        opacity="0.92"
      />
      <ellipse cx="40" cy="46" rx="14" ry="18" fill="#124E78" opacity="0.88" />
      <ellipse cx="40" cy="45" rx="8.5" ry="11.5" fill="#0B2340" />
      <circle cx="37" cy="42" r="2.2" fill="#F9E7A8" opacity="0.8" />
      {/* Delicate barbs */}
      <path d="M22 68 Q12 74 10 82 M58 68 Q68 74 70 82 M26 80 Q15 88 14 96 M54 80 Q65 88 66 96" stroke="#2EA89C" strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />
    </svg>
  );
}

export function LotusSVG({ className = "", size = 56, color = "#E8A8B8" }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 80 64" fill="none" aria-hidden="true">
      <path d="M40 8 C48 22 49 38 40 50 C31 38 32 22 40 8Z" fill={color} stroke="#D4AF37" strokeWidth="1.1" />
      <path d="M26 16 C35 26 38 40 36 51 C24 44 19 30 26 16Z" fill={color} opacity="0.88" stroke="#D4AF37" strokeWidth="1" />
      <path d="M54 16 C45 26 42 40 44 51 C56 44 61 30 54 16Z" fill={color} opacity="0.88" stroke="#D4AF37" strokeWidth="1" />
      <path d="M12 28 C24 32 31 41 34 52 C20 50 10 40 12 28Z" fill={color} opacity="0.72" stroke="#D4AF37" strokeWidth="0.9" />
      <path d="M68 28 C56 32 49 41 46 52 C60 50 70 40 68 28Z" fill={color} opacity="0.72" stroke="#D4AF37" strokeWidth="0.9" />
      <path d="M26 55 Q40 60 54 55" stroke="#D4AF37" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

export function OrnamentalDivider({ className = "" }) {
  return (
    <div className={`ornamental-divider ${className}`} aria-hidden="true">
      <span className="div-line" />
      <LotusSVG size={34} color="#F2BAC8" />
      <span className="div-line" />
    </div>
  );
}

/**
 * Custom Radha-Krishna Divine Baby Cradle & Bansuri Artwork
 * Symbolizes Little Kanha's blessing, flute, mor-pankh crown, lotus throne & floral jhula
 */
export function RadhaKrishnaBabyArt({ className = "" }) {
  return (
    <div className={`rk-art-frame ${className}`}>
      <svg
        viewBox="0 0 420 460"
        className="rk-illustration-svg"
        role="img"
        aria-label="Divine Radha-Krishna Bansuri, Peacock Feather, and Baby Lotus Cradle Illustration"
      >
        <defs>
          <radialGradient id="divineGlow" cx="50%" cy="46%" r="48%">
            <stop offset="0%" stopColor="#FFF7DF" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#FBE5D6" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#0D3B4C" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="archGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F9E7A8" />
            <stop offset="50%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#9E741E" />
          </linearGradient>
          <linearGradient id="peacockArch" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#124D61" />
            <stop offset="100%" stopColor="#0A2B38" />
          </linearGradient>
          <linearGradient id="fluteGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#F5DE93" />
            <stop offset="50%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#B88924" />
          </linearGradient>
          <linearGradient id="lotusPink" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FBE8ED" />
            <stop offset="100%" stopColor="#E496AA" />
          </linearGradient>
        </defs>

        {/* Outer Jharokha Arch */}
        <path
          d="M42 428 L42 190 C42 115 110 72 210 26 C310 72 378 115 378 190 L378 428 Z"
          fill="url(#peacockArch)"
          stroke="url(#archGold)"
          strokeWidth="3"
        />
        <path
          d="M54 416 L54 194 C54 126 118 85 210 42 C302 85 366 126 366 194 L366 416 Z"
          fill="none"
          stroke="url(#archGold)"
          strokeWidth="1.1"
          strokeDasharray="4 4"
          opacity="0.7"
        />

        {/* Sacred Halo */}
        <circle cx="210" cy="218" r="134" fill="url(#divineGlow)" opacity="0.24" />
        <circle cx="210" cy="218" r="106" stroke="#E8C96D" strokeWidth="1" strokeDasharray="3 5" opacity="0.65" />
        <circle cx="210" cy="218" r="88" stroke="#F6D6DE" strokeWidth="0.9" opacity="0.45" />

        {/* Hanging Garland (Toran) at Top of Arch */}
        <path d="M68 158 Q138 196 210 154 Q282 196 352 158" stroke="#E8C96D" strokeWidth="1.6" fill="none" />
        {[95, 132, 170, 250, 288, 325].map((x, idx) => (
          <g key={x}>
            <circle cx={x} cy={idx % 2 === 0 ? 172 : 178} r="5.5" fill={idx % 2 === 0 ? "#F6D6DE" : "#F5D76E"} />
            <line x1={x} y1={idx % 2 === 0 ? 177 : 183} x2={x} y2="195" stroke="#D4AF37" strokeWidth="1" />
            <circle cx={x} cy="197" r="2.5" fill="#D4AF37" />
          </g>
        ))}

        {/* Peacock Feather Crown (Mor-Pankh) */}
        <g transform="translate(170, 68)">
          <path d="M40 94 C18 76 12 42 28 22 C35 12 45 12 52 22 C68 42 62 76 40 94Z" fill="#238A7B" stroke="#E8C96D" strokeWidth="1.2" />
          <ellipse cx="40" cy="46" rx="14" ry="19" fill="#114C78" />
          <ellipse cx="40" cy="45" rx="8" ry="11" fill="#081C32" />
          <circle cx="38" cy="42" r="2.2" fill="#F9E7A8" />
        </g>

        {/* Krishna's Golden Bansuri (Flute) tilted across the halo */}
        <g transform="rotate(-12 210 185)">
          <rect x="92" y="177" width="236" height="12" rx="6" fill="url(#fluteGrad)" stroke="#F9E7A8" strokeWidth="0.8" />
          {/* Flute holes */}
          {[145, 165, 185, 215, 235, 255].map((hx) => (
            <circle key={hx} cx={hx} cy="183" r="2.3" fill="#4A2D0B" />
          ))}
          {/* Silk tassel on flute */}
          <path d="M104 189 Q96 206 104 220" stroke="#F6D6DE" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="104" cy="222" r="4" fill="#E8A8B8" />
        </g>

        {/* Hanging Swinging Baby Cradle (Jhula) Chains */}
        <line x1="142" y1="168" x2="142" y2="274" stroke="#E8C96D" strokeWidth="1.8" />
        <line x1="278" y1="168" x2="278" y2="274" stroke="#E8C96D" strokeWidth="1.8" />
        {/* Floral vines on chains */}
        {[196, 224, 252].map((y) => (
          <g key={y}>
            <circle cx="142" cy={y} r="4.5" fill="#F6D6DE" stroke="#D4AF37" strokeWidth="0.8" />
            <circle cx="278" cy={y} r="4.5" fill="#F6D6DE" stroke="#D4AF37" strokeWidth="0.8" />
          </g>
        ))}

        {/* Crescent Lotus Cradle & Sleeping Little Kanha / Baby Silhouette */}
        <g transform="translate(0, 6)">
          {/* Soft baby swaddle & glowing peaceful baby profile */}
          <ellipse cx="210" cy="264" rx="52" ry="22" fill="#FCF8F0" stroke="#E8C96D" strokeWidth="1.2" />
          {/* Little baby head with tiny gold mukut / feather */}
          <circle cx="182" cy="252" r="18" fill="#FBE5D6" stroke="#E4B395" strokeWidth="1" />
          <path d="M174 248 Q179 252 184 248" stroke="#6E473B" strokeWidth="1.3" fill="none" strokeLinecap="round" />
          <path d="M180 256 Q184 259 188 256" stroke="#C96D7B" strokeWidth="1.3" fill="none" strokeLinecap="round" />
          {/* Tiny Peacock Feather on Baby's Head */}
          <path d="M182 234 Q188 218 197 220 Q194 231 182 234Z" fill="#238A7B" stroke="#E8C96D" strokeWidth="0.8" />
          {/* Swaddle folds */}
          <path d="M196 254 Q232 250 256 264 Q226 280 184 272 Z" fill="#E6DDF2" stroke="#C7B8DE" strokeWidth="1" />
          <path d="M204 260 Q226 262 242 268" stroke="#D4AF37" strokeWidth="0.9" fill="none" opacity="0.75" />

          {/* Ornate Golden Crescent Cradle Rim */}
          <path
            d="M126 268 C142 322 278 322 294 268 C264 286 156 286 126 268Z"
            fill="url(#archGold)"
            stroke="#FFF4CC"
            strokeWidth="1.2"
          />
          <path
            d="M138 278 C164 306 256 306 282 278"
            stroke="#0D3B4C"
            strokeWidth="1.2"
            strokeDasharray="3 4"
            fill="none"
          />
        </g>

        {/* Sacred Blooming Lotus Base */}
        <g transform="translate(210, 355)">
          <path d="M0 -34 C16 -14 16 10 0 26 C-16 10 -16 -14 0 -34Z" fill="url(#lotusPink)" stroke="#D4AF37" strokeWidth="1.2" />
          <path d="M-26 -24 C-6 -12 -2 8 -6 26 C-26 16 -36 -4 -26 -24Z" fill="url(#lotusPink)" stroke="#D4AF37" strokeWidth="1.1" />
          <path d="M26 -24 C6 -12 2 8 6 26 C26 16 36 -4 26 -24Z" fill="url(#lotusPink)" stroke="#D4AF37" strokeWidth="1.1" />
          <path d="M-52 -8 C-26 -4 -14 10 -10 26 C-34 24 -52 10 -52 -8Z" fill="#F6D6DE" stroke="#D4AF37" strokeWidth="1" />
          <path d="M52 -8 C26 -4 14 10 10 26 C34 24 52 10 52 -8Z" fill="#F6D6DE" stroke="#D4AF37" strokeWidth="1" />
          <path d="M-66 28 Q0 38 66 28" stroke="#E8C96D" strokeWidth="1.5" fill="none" />
        </g>

        {/* Twinkling Divine Stars */}
        {[
          [94, 128],
          [326, 128],
          [88, 286],
          [332, 286],
          [210, 88]
        ].map(([sx, sy], i) => (
          <path
            key={i}
            d={`M${sx} ${sy - 7} L${sx + 2} ${sy - 2} L${sx + 7} ${sy} L${sx + 2} ${sy + 2} L${sx} ${sy + 7} L${sx - 2} ${sy + 2} L${sx - 7} ${sy} L${sx - 2} ${sy - 2} Z`}
            fill="#F9E7A8"
            opacity="0.85"
          />
        ))}
      </svg>
    </div>
  );
}


/* =========================================================
   LUXURY FAIRYTALE TEDDY, CLOUDS, STARS & BALLOONS SVG ART
========================================================= */
export function TeddyBearSVG({ className = "", size = 150 }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 200 210"
      fill="none"
      role="img"
      aria-label="Cute plush fairytale teddy bear"
    >
      <defs>
        <radialGradient id="teddyFur" cx="42%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#F5E3CE" />
          <stop offset="55%" stopColor="#DFB791" />
          <stop offset="100%" stopColor="#BA8B63" />
        </radialGradient>
        <radialGradient id="teddyBelly" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#FFFDF8" />
          <stop offset="100%" stopColor="#F2DFCA" />
        </radialGradient>
      </defs>

      {/* Soft Shadow */}
      <ellipse cx="100" cy="194" rx="52" ry="10" fill="rgba(66, 51, 56, 0.14)" />

      {/* Ears */}
      <circle cx="56" cy="50" r="24" fill="url(#teddyFur)" />
      <circle cx="56" cy="50" r="13" fill="#F6D6DE" />
      <circle cx="144" cy="50" r="24" fill="url(#teddyFur)" />
      <circle cx="144" cy="50" r="13" fill="#F6D6DE" />

      {/* Body */}
      <ellipse cx="100" cy="144" rx="46" ry="44" fill="url(#teddyFur)" />
      <ellipse cx="100" cy="146" rx="28" ry="29" fill="url(#teddyBelly)" />

      {/* Arms */}
      <ellipse cx="52" cy="134" rx="16" ry="24" transform="rotate(24 52 134)" fill="url(#teddyFur)" />
      <ellipse cx="148" cy="134" rx="16" ry="24" transform="rotate(-24 148 134)" fill="url(#teddyFur)" />

      {/* Legs */}
      <ellipse cx="68" cy="178" rx="18" ry="15" fill="url(#teddyFur)" />
      <ellipse cx="68" cy="179" rx="10" ry="8" fill="#F6D6DE" />
      <ellipse cx="132" cy="178" rx="18" ry="15" fill="url(#teddyFur)" />
      <ellipse cx="132" cy="179" rx="10" ry="8" fill="#F6D6DE" />

      {/* Head */}
      <circle cx="100" cy="78" r="44" fill="url(#teddyFur)" />
      <ellipse cx="100" cy="89" rx="20" ry="16" fill="url(#teddyBelly)" />

      {/* Eyes & Rosy Cheeks */}
      <circle cx="82" cy="72" r="4.8" fill="#3D2B24" />
      <circle cx="80.5" cy="70.5" r="1.5" fill="#FFFFFF" />
      <circle cx="118" cy="72" r="4.8" fill="#3D2B24" />
      <circle cx="116.5" cy="70.5" r="1.5" fill="#FFFFFF" />
      <ellipse cx="70" cy="84" rx="7" ry="4" fill="#F2A9BC" opacity="0.55" />
      <ellipse cx="130" cy="84" rx="7" ry="4" fill="#F2A9BC" opacity="0.55" />

      {/* Nose & Smile */}
      <ellipse cx="100" cy="83" rx="6" ry="4.2" fill="#5D3E31" />
      <path d="M94 92 Q100 97 106 92" stroke="#5D3E31" strokeWidth="2.2" strokeLinecap="round" fill="none" />

      {/* Champagne Gold Heart Ribbon */}
      <path d="M82 114 L100 122 L82 128 Z" fill="#E8A4B8" stroke="#D4AF37" strokeWidth="1" />
      <path d="M118 114 L100 122 L118 128 Z" fill="#E8A4B8" stroke="#D4AF37" strokeWidth="1" />
      <circle cx="100" cy="122" r="5" fill="#D4AF37" />

      {/* Holding Little Golden Heart */}
      <path
        d="M100 156 C100 156 87 147 87 139 C87 134 91 131 95 131 C97.5 131 99.2 132.5 100 134.5 C100.8 132.5 102.5 131 105 131 C109 131 113 134 113 139 C113 147 100 156 100 156 Z"
        fill="#E8A4B8"
        stroke="#D4AF37"
        strokeWidth="1.2"
      />
    </svg>
  );
}

export function CloudClusterSVG({ className = "", width = 240 }) {
  return (
    <svg className={className} width={width} viewBox="0 0 260 110" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="cloudGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#F8EAE3" />
        </linearGradient>
      </defs>
      <path
        d="M42 92 H214 C232 92 246 79 246 62 C246 47 234 34 218 33 C213 15 196 4 176 4 C160 4 146 12 138 24 C130 16 118 12 106 12 C83 12 65 29 63 50 C45 52 30 65 30 81 C30 87 35 92 42 92 Z"
        fill="url(#cloudGrad)"
      />
    </svg>
  );
}

export function PastelBalloonsSVG({ className = "", size = 150 }) {
  return (
    <svg className={className} width={size} height={size * 1.15} viewBox="0 0 180 210" fill="none" aria-hidden="true">
      <path d="M56 112 Q52 156 76 196" stroke="#D4AF37" strokeWidth="1.4" />
      <path d="M94 98 Q94 148 82 196" stroke="#D4AF37" strokeWidth="1.4" />
      <path d="M132 114 Q124 156 88 196" stroke="#D4AF37" strokeWidth="1.4" />

      <ellipse cx="52" cy="70" rx="30" ry="38" fill="#F8DCE4" stroke="#D4AF37" strokeWidth="1.2" />
      <ellipse cx="44" cy="56" rx="7" ry="12" fill="rgba(255,255,255,0.55)" transform="rotate(-18 44 56)" />

      <ellipse cx="132" cy="72" rx="28" ry="36" fill="#FCE8DA" stroke="#D4AF37" strokeWidth="1.2" />
      <ellipse cx="124" cy="58" rx="6" ry="10" fill="rgba(255,255,255,0.55)" transform="rotate(-18 124 58)" />

      <ellipse cx="94" cy="54" rx="34" ry="43" fill="#F4DF95" stroke="#C5982B" strokeWidth="1.2" />
      <ellipse cx="83" cy="39" rx="8" ry="14" fill="rgba(255,255,255,0.65)" transform="rotate(-18 83 39)" />
    </svg>
  );
}
