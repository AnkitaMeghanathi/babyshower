import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Sparkles } from "lucide-react";
import { eventConfig } from "../config/eventConfig";

gsap.registerPlugin(ScrollTrigger);

export default function StorytellingSection({ lang, t }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray(".family-chapter-card");
      cards.forEach((card) => {
        const media = card.querySelector(".chapter-media-wrap");
        const copy = card.querySelector(".chapter-copy-wrap");

        gsap.fromTo(
          media,
          { opacity: 0, y: 36, scale: 0.94 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 84%",
              toggleActions: "play none none reverse"
            }
          }
        );

        gsap.fromTo(
          copy,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            delay: 0.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 84%",
              toggleActions: "play none none reverse"
            }
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="family-story-section story-fairytale-chronicle"
      id="storytelling"
      aria-label={t.storytelling.title}
    >
      <div className="container">
        <div className="story-editorial-wrapper">
          <div className="story-chronicle-header">
            <span className="scene-chapter-eyebrow">
              <Sparkles size={11} className="inline-kicker-star" /> {t.storytelling.kicker}
            </span>
            <h2 className="video-script-heading">{t.storytelling.title}</h2>
            <p className="story-shell-sub">{t.storytelling.subtitle}</p>
          </div>

          <div className="family-chapters-stack">
            {eventConfig.storyChapters.map((chapter) => (
              <article
                key={chapter.id}
                className={`family-chapter-card chapter-${chapter.aspect}`}
              >
                <div className={`chapter-media-wrap ratio-${chapter.aspect}`}>
                  <img
                    src={chapter.image}
                    alt={chapter.title[lang]}
                    loading="lazy"
                    style={{ objectPosition: chapter.objectPosition }}
                  />
                  <span className="chapter-step-pill">{chapter.step}</span>
                </div>

                <div className="chapter-copy-wrap">
                  <span className="chapter-tag">{chapter.tag[lang]}</span>
                  <h3>{chapter.title[lang]}</h3>
                  <p>{chapter.text[lang]}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
