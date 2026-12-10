import React from "react";
import { eventConfig } from "../config/eventConfig";
import { CloudClusterSVG } from "./DivineArt";

/**
 * Shimmering Crystal Chandelier SVG suspended from the palace vault
 */
function CrystalChandelierSVG({ className = "", width = 120 }) {
  return (
    <svg
      className={`palace-chandelier-svg ${className}`}
      width={width}
      viewBox="0 0 140 150"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="chandelierGlow" cx="50%" cy="48%" r="50%">
          <stop offset="0%" stopColor="#FFFBE0" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#F6DF96" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#F6DF96" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="chGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF2BF" />
          <stop offset="50%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#9A6E18" />
        </linearGradient>
      </defs>

      <circle cx="70" cy="78" r="64" fill="url(#chandelierGlow)" />
      <line x1="70" y1="0" x2="70" y2="34" stroke="url(#chGold)" strokeWidth="2.5" />
      <ellipse cx="70" cy="36" rx="14" ry="5" fill="url(#chGold)" />

      {/* Curved Golden Arms */}
      <path d="M70 38 Q32 48 22 72" stroke="url(#chGold)" strokeWidth="2.2" fill="none" />
      <path d="M70 38 Q108 48 118 72" stroke="url(#chGold)" strokeWidth="2.2" fill="none" />
      <path d="M70 38 Q48 56 44 82" stroke="url(#chGold)" strokeWidth="1.8" fill="none" />
      <path d="M70 38 Q92 56 96 82" stroke="url(#chGold)" strokeWidth="1.8" fill="none" />

      {/* Glowing Candle Lights */}
      {[22, 44, 70, 96, 118].map((cx, idx) => {
        const cy = idx === 2 ? 78 : idx === 1 || idx === 3 ? 76 : 68;
        return (
          <g key={cx}>
            <circle cx={cx} cy={cy - 4} r="5" fill="#FFF7CE" opacity="0.9" />
            <ellipse cx={cx} cy={cy - 4} rx="2.5" ry="4.5" fill="#FFFFFF" />
            <rect x={cx - 3} y={cy + 1} width="6" height="6" rx="1" fill="url(#chGold)" />
          </g>
        );
      })}

      {/* Crystal Tiers & Prism Droplets */}
      <ellipse cx="70" cy="86" rx="46" ry="8" stroke="url(#chGold)" strokeWidth="1.8" fill="rgba(255,255,255,0.18)" />
      <ellipse cx="70" cy="104" rx="28" ry="6" stroke="url(#chGold)" strokeWidth="1.4" fill="rgba(255,255,255,0.22)" />

      {[32, 48, 70, 92, 108].map((dx, i) => (
        <path
          key={dx}
          d={`M${dx} ${i === 2 ? 110 : 94} L${dx + 4} ${i === 2 ? 128 : 108} L${dx} ${i === 2 ? 138 : 116} L${dx - 4} ${i === 2 ? 128 : 108} Z`}
          fill="#FFFFFF"
          stroke="#F6DF96"
          strokeWidth="0.9"
          opacity="0.92"
        />
      ))}
    </svg>
  );
}

/**
 * Blush-Pink & Ivory Rose Arrangement SVG
 */
function RoseArrangementSVG({ className = "", flip = false }) {
  return (
    <svg
      className={`palace-roses-svg ${className}`}
      width="170"
      height="130"
      viewBox="0 0 180 140"
      fill="none"
      style={flip ? { transform: "scaleX(-1)" } : undefined}
      aria-hidden="true"
    >
      {/* Foliage Leaves */}
      <path d="M22 114 Q4 88 30 74 Q46 92 22 114Z" fill="#7D9B84" opacity="0.85" />
      <path d="M74 118 Q98 94 120 112 Q96 128 74 118Z" fill="#6F8F77" opacity="0.82" />
      <path d="M46 66 Q58 36 86 48 Q74 72 46 66Z" fill="#85A48C" opacity="0.85" />
      <path d="M116 92 Q148 76 158 104 Q130 112 116 92Z" fill="#7D9B84" opacity="0.85" />

      {/* Main Blush & Ivory Roses */}
      {[
        { cx: 56, cy: 92, r: 24, c1: "#F8CEDB", c2: "#D97E99" },
        { cx: 96, cy: 84, r: 20, c1: "#FFF7EF", c2: "#E7C4B4" },
        { cx: 34, cy: 112, r: 16, c1: "#FCE2EA", c2: "#D6829B" },
        { cx: 128, cy: 108, r: 18, c1: "#F9D6E1", c2: "#CF7792" },
        { cx: 76, cy: 112, r: 17, c1: "#FFFDF9", c2: "#E9C5C8" }
      ].map((rose, i) => (
        <g key={i}>
          <circle cx={rose.cx} cy={rose.cy} r={rose.r} fill={rose.c1} stroke="#D4AF37" strokeWidth="0.9" />
          <circle cx={rose.cx} cy={rose.cy} r={rose.r * 0.65} fill={rose.c2} opacity="0.45" />
          <path
            d={`M${rose.cx - rose.r * 0.4} ${rose.cy} Q${rose.cx} ${rose.cy - rose.r * 0.45} ${rose.cx + rose.r * 0.4} ${rose.cy}`}
            stroke={rose.c2}
            strokeWidth="1.5"
            fill="none"
          />
        </g>
      ))}
    </svg>
  );
}

/**
 * Golden Crescent Moon SVG
 */
function GoldenCrescentSVG({ className = "" }) {
  return (
    <svg className={className} width="96" height="96" viewBox="0 0 110 110" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="moonChampagne" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF7D6" />
          <stop offset="55%" stopColor="#F2CE6B" />
          <stop offset="100%" stopColor="#B88820" />
        </linearGradient>
      </defs>
      <circle cx="54" cy="54" r="46" fill="rgba(246, 223, 150, 0.2)" />
      <path
        d="M66 16 C42 18 24 38 26 62 C28 84 48 98 72 94 C54 90 42 74 42 54 C42 36 52 22 66 16Z"
        fill="url(#moonChampagne)"
        stroke="#FFF6CF"
        strokeWidth="1.4"
      />
      <path d="M84 34 L86 40 L92 42 L86 44 L84 50 L82 44 L76 42 L82 40 Z" fill="#FFF8DC" />
    </svg>
  );
}

export default function EnchantedPalaceEntrance({
  archRef,
  leftCurtainRef,
  rightCurtainRef,
  courtyardGlowRef,
  cradleRevealedRef,
  plaqueRef,
  lang,
  t,
  coupleName,
  eventDate,
  eventTime
}) {
  return (
    <div ref={archRef} className="enchanted-palace-stage">
      {/* Magical Courtyard Background with Glowing Stars & Radiance */}
      <div className="courtyard-sky-backdrop" aria-hidden="true">
        <div ref={courtyardGlowRef} className="courtyard-golden-radiance" />
      </div>

      {/* Crystal Chandeliers Hanging from Palace Ceiling */}
      <div className="palace-chandeliers-row" aria-hidden="true">
        <CrystalChandelierSVG width={84} className="chandelier-side ch-left" />
        <CrystalChandelierSVG width={132} className="chandelier-center" />
        <CrystalChandelierSVG width={84} className="chandelier-side ch-right" />
      </div>

      {/* Monumental Carved Golden Palace Arch with Royal Crown at Top */}
      <svg
        className="monumental-palace-arch-svg"
        viewBox="0 0 800 900"
        preserveAspectRatio="xMidYMin slice"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="palaceGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF1BD" />
            <stop offset="40%" stopColor="#D8B145" />
            <stop offset="75%" stopColor="#F5DC8B" />
            <stop offset="100%" stopColor="#9C711B" />
          </linearGradient>
          <linearGradient id="marblePillarGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#EFE4D6" />
            <stop offset="45%" stopColor="#FFFDF9" />
            <stop offset="100%" stopColor="#E6D5C3" />
          </linearGradient>
        </defs>

        {/* Left & Right Marble Pillars */}
        <rect x="34" y="210" width="66" height="690" fill="url(#marblePillarGrad)" stroke="url(#palaceGoldGrad)" strokeWidth="3" />
        <rect x="700" y="210" width="66" height="690" fill="url(#marblePillarGrad)" stroke="url(#palaceGoldGrad)" strokeWidth="3" />
        {/* Pillar Gold Fluting & Capitals */}
        <rect x="24" y="188" width="86" height="28" rx="6" fill="url(#palaceGoldGrad)" />
        <rect x="690" y="188" width="86" height="28" rx="6" fill="url(#palaceGoldGrad)" />
        <line x1="56" y1="224" x2="56" y2="890" stroke="url(#palaceGoldGrad)" strokeWidth="1.5" opacity="0.6" />
        <line x1="78" y1="224" x2="78" y2="890" stroke="url(#palaceGoldGrad)" strokeWidth="1.5" opacity="0.6" />
        <line x1="722" y1="224" x2="722" y2="890" stroke="url(#palaceGoldGrad)" strokeWidth="1.5" opacity="0.6" />
        <line x1="744" y1="224" x2="744" y2="890" stroke="url(#palaceGoldGrad)" strokeWidth="1.5" opacity="0.6" />

        {/* Monumental Scalloped & Carved Golden Archway */}
        <path
          d="M0 0 H800 V240 H700 C694 148 566 106 400 72 C234 106 106 148 100 240 H0 Z"
          fill="#FAF0E4"
          stroke="url(#palaceGoldGrad)"
          strokeWidth="5"
        />
        <path
          d="M92 252 C96 154 230 112 400 76 C570 112 704 154 708 252"
          stroke="url(#palaceGoldGrad)"
          strokeWidth="12"
          fill="none"
        />
        <path
          d="M112 260 C116 172 240 132 400 98 C560 132 684 172 688 260"
          stroke="url(#palaceGoldGrad)"
          strokeWidth="3.5"
          strokeDasharray="10 6"
          fill="none"
        />

        {/* Carved Scrollwork & Filigree Medallions in Arch Spandrels */}
        {[175, 250, 325, 475, 550, 625].map((cx, i) => (
          <circle
            key={cx}
            cx={cx}
            cy={i === 2 || i === 3 ? 64 : i === 1 || i === 4 ? 86 : 114}
            r="14"
            fill="rgba(248, 212, 224, 0.55)"
            stroke="url(#palaceGoldGrad)"
            strokeWidth="2.2"
          />
        ))}

        {/* Elegant Royal Crown at the Top Keystone */}
        <g transform="translate(332, 10)">
          <path
            d="M14 54 L8 22 L38 38 L68 6 L98 38 L128 22 L122 54 Z"
            fill="url(#palaceGoldGrad)"
            stroke="#FFF5CC"
            strokeWidth="2.2"
          />
          <rect x="12" y="52" width="112" height="14" rx="5" fill="url(#palaceGoldGrad)" stroke="#FFF5CC" strokeWidth="1.5" />
          <circle cx="68" cy="36" r="8" fill="#E889A4" stroke="#FFF5CC" strokeWidth="1.5" />
          <circle cx="38" cy="44" r="4.5" fill="#FFFDF6" />
          <circle cx="98" cy="44" r="4.5" fill="#FFFDF6" />
          <circle cx="68" cy="6" r="5" fill="#FFF8DC" />
        </g>
      </svg>

      {/* Delicate Rose Arrangements Flanking the Palace Courtyard */}
      <RoseArrangementSVG className="courtyard-roses roses-bottom-left" />
      <RoseArrangementSVG className="courtyard-roses roses-bottom-right" flip />

      {/* Center Courtyard Reveal: Sleeping Baby on Floating Cloud Beneath Golden Crescent Moon + Ivory Plaque */}
      <div ref={cradleRevealedRef} className="courtyard-center-reveal">
        <div className="moon-cloud-baby-nest">
          <GoldenCrescentSVG className="reveal-crescent-moon" />

          <div className="cloud-baby-halo">
            <img
              src={eventConfig.images.heroWomb}
              alt="Dreamy baby sleeping peacefully on a floating cloud beneath a golden crescent moon"
              className="cloud-baby-portrait"
            />
          </div>

          <CloudClusterSVG width={280} className="baby-floating-cloud-base" />
        </div>

        {/* Premium Ivory-and-Gold Invitation Plaque */}
        <div ref={plaqueRef} className="ivory-gold-plaque">
          <span className="plaque-kicker">{t.opening.kingdomKicker}</span>
          <h2 className="plaque-headline">{t.hero.title}</h2>
          <p className="plaque-couple">{coupleName}</p>
          <p className="plaque-meta">
            {eventDate} · {eventTime}
          </p>
        </div>
      </div>

      {/* Luxurious Blush-Pink Velvet Curtains Flowing From Ceiling */}
      <div ref={leftCurtainRef} className="ceiling-velvet-curtain curtain-left" aria-hidden="true">
        <div className="velvet-ceiling-folds" />
        <div className="velvet-gold-braid braid-inner" />
        <div className="velvet-tassel-tieback" />
      </div>
      <div ref={rightCurtainRef} className="ceiling-velvet-curtain curtain-right" aria-hidden="true">
        <div className="velvet-ceiling-folds" />
        <div className="velvet-gold-braid braid-inner" />
        <div className="velvet-tassel-tieback" />
      </div>

      {/* Ceiling Velvet Pelmet Valence */}
      <div className="velvet-ceiling-pelmet" aria-hidden="true" />
    </div>
  );
}
