import React, { Suspense, lazy, useEffect, useState } from "react";
import { MotionConfig, motion, useScroll } from "framer-motion";
import { Globe, RotateCcw } from "lucide-react";
import { translations } from "./config/eventConfig";
import { audioEngine } from "./utils/audioEngine";
import LoadingScreen from "./components/LoadingScreen";
import HeaderNav from "./components/HeaderNav";
import FloatingPetals from "./components/FloatingPetals";
import CustomCursor from "./components/CustomCursor";
import SurpriseEasterEgg from "./components/SurpriseEasterEgg";
import HeroSection from "./components/HeroSection";
import ParentsSection from "./components/ParentsSection";
import LittleUniverseScene from "./components/LittleUniverseScene";
import GoldenCradleNursery from "./components/GoldenCradleNursery";
import InteractiveCelebration from "./components/InteractiveCelebration";
import StorytellingSection from "./components/StorytellingSection";
import BlessingSection from "./components/BlessingSection";
import Countdown from "./components/Countdown";
import VenueSection from "./components/VenueSection";
import DressCode from "./components/DressCode";
import EventTimeline from "./components/EventTimeline";
import MemoryGallery from "./components/MemoryGallery";
import RSVPForm from "./components/RSVPForm";
import Footer from "./components/Footer";

const HeavenlyKingdomExperience = lazy(() => import("./components/HeavenlyKingdomExperience"));

export default function App() {
  const [loading, setLoading] = useState(true);
  const [lang, setLang] = useState("en");
  // "kingdom" (3D Heavenly Kingdom & Celestial Portal) -> "invitation" (full baby shower invitation)
  const [stage, setStage] = useState("kingdom");
  const [revealHero, setRevealHero] = useState(false);
  const [petalBurst, setPetalBurst] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [easterOpen, setEasterOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const t = translations[lang] || translations.en;
  const opened = stage === "invitation";

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 650);
    return () => {
      clearTimeout(timer);
      audioEngine.stopAmbientMusic();
    };
  }, []);

  const handlePortalActivate = () => {
    audioEngine.playRoyalDoorSequence();
    audioEngine.startAmbientMusic();
    setIsMusicPlaying(true);
  };

  const handleEnterInvitation = () => {
    setStage("invitation");
    setRevealHero(true);
    setPetalBurst(true);
    window.scrollTo({ top: 0, behavior: "instant" });
    window.setTimeout(() => setPetalBurst(false), 4500);
  };

  const handleSkipIntro = () => {
    setStage("invitation");
    setRevealHero(true);
    setPetalBurst(true);
    window.scrollTo({ top: 0, behavior: "instant" });
    window.setTimeout(() => setPetalBurst(false), 3600);
  };

  const handleReplayJourney = () => {
    setRevealHero(false);
    setStage("kingdom");
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  const handleToggleMusic = () => {
    const nowPlaying = audioEngine.toggleMute();
    setIsMusicPlaying(nowPlaying);
  };

  const handleTriggerEasterEgg = () => {
    audioEngine.playCelebrationSparkle();
    setEasterOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className={`app-shell lang-mode-${lang}`}>
        <CustomCursor />
        <LoadingScreen visible={loading} text={t.loading} />

        {/* Stage 1: 3D Heavenly Kingdom Scroll & Celestial Portal Entry */}
        {stage === "kingdom" && (
          <Suspense fallback={<LoadingScreen visible text={t.loading} />}>
            <HeavenlyKingdomExperience
              lang={lang}
              setLang={setLang}
              t={t}
              isMusicPlaying={isMusicPlaying}
              onToggleMusic={handleToggleMusic}
              onOpenStart={handlePortalActivate}
              onEnterFullSite={handleEnterInvitation}
              onSkipIntro={handleSkipIntro}
            />
          </Suspense>
        )}

        {/* Stage 2: Main Baby Shower Invitation */}
        {opened && (
          <div className="video-invitation-canvas">
            <motion.div
              className="scroll-progress-thread"
              style={{ scaleX: scrollYProgress }}
              aria-hidden="true"
            />
            <FloatingPetals burst={petalBurst} />

            <HeaderNav
              lang={lang}
              setLang={setLang}
              t={t}
              isMusicPlaying={isMusicPlaying}
              onToggleMusic={handleToggleMusic}
              onReplayJourney={handleReplayJourney}
            />

            <main className="video-main-stack">
              <HeroSection
                lang={lang}
                t={t}
                revealActive={revealHero}
                onTriggerEasterEgg={handleTriggerEasterEgg}
              />

              <ParentsSection lang={lang} t={t} />

              <LittleUniverseScene lang={lang} t={t} />

              <GoldenCradleNursery lang={lang} t={t} />

              <InteractiveCelebration lang={lang} />

              <StorytellingSection lang={lang} t={t} />

              <BlessingSection lang={lang} t={t} />

              <Countdown lang={lang} t={t} />

              <VenueSection lang={lang} t={t} />

              <DressCode lang={lang} t={t} />

              <EventTimeline lang={lang} t={t} />

              <MemoryGallery lang={lang} t={t} />

              <RSVPForm lang={lang} t={t} />
            </main>

            <Footer
              lang={lang}
              t={t}
              onTriggerEasterEgg={handleTriggerEasterEgg}
              onReplayJourney={handleReplayJourney}
            />

            <div className="floating-bottom-hud">
              <button
                type="button"
                className="hud-pill hud-lang-btn"
                onClick={() => setLang((prev) => (prev === "en" ? "hi" : "en"))}
              >
                <Globe size={14} />
                <span>{lang === "en" ? "English" : "हिंदी"}</span>
              </button>

              <button
                type="button"
                className="hud-pill hud-replay-btn"
                onClick={handleReplayJourney}
              >
                <RotateCcw size={13} />
                <span>{t.opening.replayBtn}</span>
              </button>

              <span className="hud-pill hud-love-pill">{t.madeWithLove}</span>
            </div>
          </div>
        )}

        <SurpriseEasterEgg
          open={easterOpen}
          onClose={() => setEasterOpen(false)}
          lang={lang}
          t={t}
        />
      </div>
    </MotionConfig>
  );
}
