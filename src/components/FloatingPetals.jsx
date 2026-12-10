import React, { useMemo } from "react";

const PETAL_COLORS = ["#F6D6DE", "#FBE5D6", "#E8A8B8", "#F9E7A8", "#E6DDF2"];

export default function FloatingPetals({ burst = false }) {
  const particles = useMemo(() => {
    return Array.from({ length: 22 }, (_, i) => {
      const types = ["petal", "star", "feather", "heart", "sparkle"];
      return {
        id: i,
        left: `${(i * 4.5 + 3) % 96}%`,
        delay: `${(i * 0.75) % 10}s`,
        duration: `${11 + (i % 7) * 2.1}s`,
        size: 11 + (i % 4) * 4,
        type: types[i % types.length],
        color: PETAL_COLORS[i % PETAL_COLORS.length],
        sway: (i % 2 === 0 ? 1 : -1) * (18 + (i % 4) * 10)
      };
    });
  }, []);

  const burstPetals = useMemo(() => {
    if (!burst) return [];
    return Array.from({ length: 28 }, (_, i) => ({
      id: `burst-${i}`,
      left: `${4 + ((i * 3.5) % 92)}%`,
      delay: `${(i % 6) * 0.12}s`,
      duration: `${3 + (i % 4) * 0.45}s`,
      color: PETAL_COLORS[i % PETAL_COLORS.length],
      rotate: (i * 47) % 360,
      isHeart: i % 4 === 0
    }));
  }, [burst]);

  return (
    <div className="floating-atmosphere" aria-hidden="true">
      {particles.map((p) => (
        <span
          key={p.id}
          className={`ambient-particle ambient-${p.type}`}
          style={{
            left: p.left,
            animationDelay: p.delay,
            animationDuration: p.duration,
            "--sway": `${p.sway}px`
          }}
        >
          {p.type === "feather" ? (
            <svg width="20" height="30" viewBox="0 0 24 36" fill="none">
              <path d="M12 34 Q11 20 12 6" stroke="#D4AF37" strokeWidth="1.2" />
              <ellipse cx="12" cy="13" rx="6.5" ry="9" fill="#1C7288" opacity="0.72" />
              <ellipse cx="12" cy="12" rx="3.2" ry="4.6" fill="#0B2A40" opacity="0.85" />
            </svg>
          ) : p.type === "star" ? (
            <svg width="14" height="14" viewBox="0 0 20 20" fill="none">
              <path
                d="M10 1 L12.2 7.8 L19 10 L12.2 12.2 L10 19 L7.8 12.2 L1 10 L7.8 7.8 Z"
                fill="#F9E7A8"
                opacity="0.9"
              />
            </svg>
          ) : p.type === "heart" ? (
            <svg width="14" height="14" viewBox="0 0 20 20" fill="none">
              <path
                d="M10 17.5 C10 17.5 2.5 12.4 2.5 7.1 C2.5 4.6 4.5 2.8 6.8 2.8 C8.3 2.8 9.5 3.6 10 4.8 C10.5 3.6 11.7 2.8 13.2 2.8 C15.5 2.8 17.5 4.6 17.5 7.1 C17.5 12.4 10 17.5 10 17.5 Z"
                fill="#E8A8B8"
                opacity="0.78"
              />
            </svg>
          ) : p.type === "sparkle" ? (
            <span className="gold-glow-dot" />
          ) : (
            <svg width={p.size} height={p.size * 1.3} viewBox="0 0 18 24" fill="none">
              <path
                d="M9 1 C15 7 16 16 9 23 C2 16 3 7 9 1Z"
                fill={p.color}
                opacity="0.82"
              />
            </svg>
          )}
        </span>
      ))}

      {burst &&
        burstPetals.map((bp) => (
          <span
            key={bp.id}
            className="shower-petal"
            style={{
              left: bp.left,
              animationDelay: bp.delay,
              animationDuration: bp.duration,
              "--rot": `${bp.rotate}deg`
            }}
          >
            {bp.isHeart ? (
              <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
                <path
                  d="M10 17.5 C10 17.5 2.5 12.4 2.5 7.1 C2.5 4.6 4.5 2.8 6.8 2.8 C8.3 2.8 9.5 3.6 10 4.8 C10.5 3.6 11.7 2.8 13.2 2.8 C15.5 2.8 17.5 4.6 17.5 7.1 C17.5 12.4 10 17.5 10 17.5 Z"
                  fill={bp.color}
                />
              </svg>
            ) : (
              <svg width="18" height="24" viewBox="0 0 18 24" fill="none">
                <path d="M9 1 C16 7 17 17 9 23 C1 17 2 7 9 1Z" fill={bp.color} opacity="0.92" />
              </svg>
            )}
          </span>
        ))}
    </div>
  );
}
