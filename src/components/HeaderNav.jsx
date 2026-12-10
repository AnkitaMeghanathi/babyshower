import React, { useState } from "react";
import { Menu, X, Heart, RotateCcw } from "lucide-react";
import LanguageSwitcher from "./LanguageSwitcher";
import MusicPlayer from "./MusicPlayer";

export default function HeaderNav({
  lang,
  setLang,
  t,
  isMusicPlaying,
  onToggleMusic,
  onReplayJourney
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { href: "#parents", label: t.nav.parents },
    { href: "#baby-reveal", label: t.nav.universe },
    { href: "#golden-cradle", label: t.nav.cradle },
    { href: "#storytelling", label: t.nav.story },
    { href: "#venue", label: t.nav.venue },
    { href: "#gallery", label: t.nav.gallery }
  ];

  return (
    <header className="site-header royal-floating-header">
      <a className="brand" href="#hero-top">
        <span className="brand-feather" aria-hidden="true">✦</span>
        <span className="brand-text">
          <small>॥ राधे राधे ॥</small>
          <strong>{t.nav.brand}</strong>
        </span>
      </a>

      <nav className="desktop-nav" aria-label="Main navigation">
        {navItems.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
        <a className="nav-rsvp-pill" href="#rsvp">
          <span>{t.nav.rsvp}</span>
          <Heart size={13} fill="currentColor" />
        </a>
      </nav>

      <div className="header-controls">
        {onReplayJourney && (
          <button
            type="button"
            className="header-replay-icon-btn"
            onClick={onReplayJourney}
            title={t.opening.replayBtn}
            aria-label={t.opening.replayBtn}
          >
            <RotateCcw size={15} />
          </button>
        )}
        <LanguageSwitcher lang={lang} onChange={setLang} variant="light" />
        <MusicPlayer
          isPlaying={isMusicPlaying}
          onToggle={onToggleMusic}
          labels={t.music}
          compact
        />
        <button
          type="button"
          className="menu-toggle"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {menuOpen && (
        <div className="mobile-drawer" role="dialog" aria-label="Mobile navigation">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
              {item.label}
            </a>
          ))}
          <a className="mobile-rsvp-link" href="#rsvp" onClick={() => setMenuOpen(false)}>
            <Heart size={15} fill="currentColor" /> {t.nav.rsvp}
          </a>
          {onReplayJourney && (
            <button
              type="button"
              className="mobile-replay-drawer-btn"
              onClick={() => {
                setMenuOpen(false);
                onReplayJourney();
              }}
            >
              <RotateCcw size={14} /> {t.opening.replayBtn}
            </button>
          )}
        </div>
      )}
    </header>
  );
}
