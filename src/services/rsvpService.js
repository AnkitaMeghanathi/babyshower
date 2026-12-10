/**
 * RSVP & Blessings Service
 * Ready for backend connection via VITE_RSVP_API_URL, with localStorage guestbook persistence.
 */

const STORAGE_KEY = "radhe_godh_bharai_rsvps_v2";
const API_ENDPOINT = import.meta.env.VITE_RSVP_API_URL || "";

const SEED_BLESSINGS = [
  {
    id: "seed-1",
    name: "Chacha & Chachi",
    attendance: "yes",
    guests: "2",
    blessing:
      "Radhe Radhe! May baby Kanha / Radha bring endless laughter and sweetness to your home 💙",
    createdAt: "2026-12-05T10:00:00Z"
  },
  {
    id: "seed-2",
    name: "Dadi & Dada Ji",
    attendance: "yes",
    guests: "4",
    blessing:
      "May Shri Radha-Krishna bless the little soul with boundless joy, wisdom, and health. ॥ राधे राधे ॥",
    createdAt: "2026-12-01T10:00:00Z"
  }
];

export function getSavedBlessings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return SEED_BLESSINGS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : SEED_BLESSINGS;
  } catch {
    return SEED_BLESSINGS;
  }
}

export async function submitRSVP(payload) {
  const entry = {
    id: `rsvp-${Date.now()}`,
    name: payload.name.trim(),
    attendance: payload.attendance,
    guests: payload.attendance === "no" ? "0" : String(payload.guests || "1"),
    blessing: payload.blessing.trim(),
    language: payload.language || "en",
    createdAt: new Date().toISOString()
  };

  if (API_ENDPOINT) {
    const response = await fetch(API_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(entry)
    });
    if (!response.ok) {
      throw new Error(`RSVP API returned status ${response.status}`);
    }
  }

  const existing = getSavedBlessings();
  const updated = [entry, ...existing.filter((item) => item.id !== entry.id)];
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // ignore storage errors
  }

  return { entry, allBlessings: updated };
}
