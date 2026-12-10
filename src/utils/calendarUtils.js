import { eventConfig } from "../config/eventConfig";

function formatICSDate(date) {
  return date.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
}

export function buildGoogleCalendarUrl(lang = "en") {
  const start = new Date(eventConfig.eventIsoDate);
  const end = new Date(start.getTime() + eventConfig.eventDurationMinutes * 60 * 1000);

  const title =
    lang === "hi"
      ? `॥ राधे राधे ॥ बेबी शावर एवं गोद भराई - ${eventConfig.parents.coupleDisplay.hi}`
      : `Radhe Radhe! Baby Shower & Godh Bharai - ${eventConfig.parents.coupleDisplay.en}`;

  const details =
    lang === "hi"
      ? `${eventConfig.event.surpriseMessage.hi}\nशुभ मुहूर्त: ${eventConfig.event.muhurat.hi}`
      : `${eventConfig.event.surpriseMessage.en}\n${eventConfig.event.muhurat.en}`;

  const location = `${eventConfig.venue.name[lang]}, ${eventConfig.venue.address[lang]}`;

  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: title,
    dates: `${formatICSDate(start)}/${formatICSDate(end)}`,
    details,
    location
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function downloadCalendarICS(lang = "en") {
  const start = new Date(eventConfig.eventIsoDate);
  const end = new Date(start.getTime() + eventConfig.eventDurationMinutes * 60 * 1000);
  const now = new Date();

  const summary =
    lang === "hi"
      ? `गोद भराई एवं बेबी शावर - ${eventConfig.parents.coupleDisplay.hi}`
      : `Baby Shower & Godh Bharai - ${eventConfig.parents.coupleDisplay.en}`;
  const description = eventConfig.event.surpriseMessage[lang].replace(/\n/g, "\\n");
  const location = `${eventConfig.venue.name[lang]}, ${eventConfig.venue.address[lang]}`;

  const icsContent = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Godh Bharai Invitation//EN",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    `UID:godh-bharai-${start.getTime()}@radheradhe.invite`,
    `DTSTAMP:${formatICSDate(now)}`,
    `DTSTART:${formatICSDate(start)}`,
    `DTEND:${formatICSDate(end)}`,
    `SUMMARY:${summary}`,
    `DESCRIPTION:${description}`,
    `LOCATION:${location}`,
    "END:VEVENT",
    "END:VCALENDAR"
  ].join("\r\n");

  const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "Godh-Bharai-Invitation.ics";
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}

export function buildWhatsAppShareUrl(lang = "en", customNote = "") {
  const shareUrl = typeof window !== "undefined" ? window.location.href : "";
  const parents = eventConfig.parents.coupleDisplay[lang];
  const dateStr = eventConfig.event.date[lang];
  const timeStr = eventConfig.event.time[lang];
  const venueStr = `${eventConfig.venue.name[lang]}, ${eventConfig.venue.address[lang]}`;

  const message =
    customNote ||
    (lang === "hi"
      ? `॥ राधे राधे ॥\n\nआपको *${parents}* के *बेबी शावर एवं गोद भराई* उत्सव का सस्नेह निमंत्रण है!\n\n📅 तिथि: ${dateStr}\n⏰ समय: ${timeStr}\n📍 स्थान: ${venueStr}\n\nअपना डिजिटल निमंत्रण खोलने के लिए लिंक पर क्लिक करें:\n${shareUrl}`
      : `॥ राधे राधे ॥\n\nYou are warmly invited to the *Baby Shower & Godh Bharai* of *${parents}*!\n\n📅 Date: ${dateStr}\n⏰ Time: ${timeStr}\n📍 Venue: ${venueStr}\n\nTap below to open your royal digital invitation:\n${shareUrl}`);

  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}
