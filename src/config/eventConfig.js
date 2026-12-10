/**
 * Centralized Event Configuration
 * All images point strictly to verified local assets in /public/images/
 */

const publicImage = (filename) => `${import.meta.env.BASE_URL}images/${filename}`;

export const eventConfig = {
  eventIsoDate: "2027-03-14T16:00:00",
  eventDurationMinutes: 270,
  sanskritBlessing: "॥ राधे राधे ॥",

  // Local image mapping (every path verified in public/images/)
  images: {
    heroWomb: publicImage("baby.webp"),
    magicalWomb: publicImage("babyyyy.webp"),
    motherBabyWomb: publicImage("babymother.png"),
    momPortrait: publicImage("momtobe.webp"),
    dadPortrait: publicImage("dadtobe.webp"),
    momChaise: publicImage("mom.webp"),
    coupleGreenhouse: publicImage("momdada2.webp"),
    coupleHandsBump: publicImage("momdadaa6.webp"),
    coupleRoseGarden: publicImage("momfdad.webp"),
    couplePergola: publicImage("mpmdada5.webp"),
    venueGarden: publicImage("3.jpg"),
    venuePramArch: publicImage("1.webp"),
    venueConservatory: publicImage("4.jpg"),
    radhaKrishnaBaby: publicImage("radha-krishna-baby.jpg"),
    royalPortalEntrance: publicImage("fisrtlookdooropen.jpg")
  },

  parents: {
    coupleDisplay: {
      en: "Ananya & Aarav",
      hi: "अनाया एवं आरव"
    },
    expectingLine: {
      en: "are expecting their little miracle",
      hi: "अपने नन्हे चमत्कार के स्वागत की प्रतीक्षा में"
    },
    mother: {
      name: { en: "Ananya", hi: "अनाया" },
      fullName: { en: "Ananya Sharma", hi: "अनाया शर्मा" },
      nickname: { en: "Maa-to-be 🩷", hi: "होने वाली माँ 🩷" },
      funFact: {
        en: "Craving: Kesar Pista Kulfi & warm jalebis",
        hi: "पसंद: केसर पिस्ता कुल्फी और गरम जलेबी"
      },
      photo: publicImage("momtobe.webp"),
      noteTitle: { en: "Ananya's Note", hi: "अनाया का संदेश" },
      note: {
        en: "Every little kick feels like tiny ghungroos dancing inside my heart. Thank you for joining us and showering our little blessing with so much warmth and love!",
        hi: "हर नन्ही हलचल दिल में छोटे घुंघरुओं सी बजती है। हमारे नन्हे आशीर्वाद पर अपना स्नेह और प्यार बरसाने के लिए हृदय से धन्यवाद!"
      }
    },
    father: {
      name: { en: "Aarav", hi: "आरव" },
      fullName: { en: "Aarav Sharma", hi: "आरव शर्मा" },
      nickname: { en: "Papa-to-be 💙", hi: "होने वाले पापा 💙" },
      funFact: {
        en: "Role: Chief diaper & lullaby officer",
        hi: "भूमिका: मुख्य डायपर और लोरी अधिकारी"
      },
      photo: publicImage("dadtobe.webp"),
      noteTitle: { en: "Aarav's Note", hi: "आरव का संदेश" },
      note: {
        en: "Already practicing lullabies and reading bedtime stories every night. Can't wait to welcome our little sunshine with all of you by our side!",
        hi: "हर रात प्यारी लोरियाँ और कहानियाँ तैयार कर रहा हूँ। आप सभी के साथ अपने नन्हे मेहमान का स्वागत करने के लिए बेहद उत्साहित हूँ!"
      }
    }
  },

  event: {
    date: {
      en: "14 March 2027",
      hi: "14 मार्च 2027"
    },
    fullDate: {
      en: "Sunday, 14 March 2027",
      hi: "रविवार, 14 मार्च 2027"
    },
    time: {
      en: "4:00 pm onwards",
      hi: "शाम 4:00 बजे से"
    },
    muhurat: {
      en: "Shubh Muhurat: 4:15 PM · Lotus Pavilion",
      hi: "शुभ मुहूर्त: सायं 4:15 बजे · लोटस पैविलियन"
    },
    surpriseMessage: {
      en: "Come dressed in dreamy pastels & bring your sweetest blessings for our little miracle!",
      hi: "मनमोहक पेस्टल रंगों में सजकर आएँ और नन्हे शिशु को अपना स्नेह व आशीर्वाद दें!"
    },
    rsvpDeadline: {
      en: "5 March 2027",
      hi: "5 मार्च 2027"
    }
  },

  venue: {
    name: {
      en: "Vrindavan Courtyard Lawn, Lotus Pavilion",
      hi: "वृंदावन कोर्टयार्ड लॉन, लोटस पैविलियन"
    },
    address: {
      en: "12 Kalamb Marg, Civil Lines, Jaipur, Rajasthan 302006",
      hi: "12 कदम्ब मार्ग, सिविल लाइन्स, जयपुर, राजस्थान 302006"
    },
    landmark: {
      en: "Near Vrindavan Garden Gate · Valet Parking Available",
      hi: "वृंदावन गार्डन गेट के पास · वैले पार्किंग उपलब्ध"
    },
    photos: [
      {
        id: "garden",
        url: publicImage("3.jpg"),
        label: { en: "Garden Courtyard", hi: "गार्डन आँगन" }
      },
      {
        id: "arch",
        url: publicImage("1.webp"),
        label: { en: "Floral Pram & Arch", hi: "फूलों का मंडप" }
      },
      {
        id: "conservatory",
        url: publicImage("4.jpg"),
        label: { en: "Lotus Glasshouse", hi: "काँच का पैविलियन" }
      }
    ],
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Civil+Lines+Jaipur+Rajasthan+302006",
    embedMapUrl:
      "https://maps.google.com/maps?q=Civil%20Lines%2C%20Jaipur%2C%20Rajasthan&t=&z=14&ie=UTF8&iwloc=&output=embed",
    hostName: {
      en: "Sharma & Mehta Families",
      hi: "शर्मा एवं मेहता परिवार"
    },
    hostPhone: "+919876543210",
    hostWhatsApp: "919876543210",
    hostPhoneDisplay: "+91 98765 43210"
  },

  heroCharmPills: [
    {
      id: "matki",
      emoji: "🍯",
      label: { en: "Matki", hi: "मटकी" },
      toast: {
        en: "Sweet makhan & endless giggles on the way!",
        hi: "मीठे माखन और खुशियों की फुहार!"
      }
    },
    {
      id: "mayur",
      emoji: "🪶",
      label: { en: "Mayur", hi: "मयूर" },
      toast: {
        en: "Blessed with Mor-Pankh grace & beauty!",
        hi: "मोरपंख जैसी दिव्य सुंदरता व कृपा!"
      }
    },
    {
      id: "bansuri",
      emoji: "🪈",
      label: { en: "Bansuri", hi: "बाँसुरी" },
      toast: {
        en: "Melodies of love & gentle lullabies!",
        hi: "श्री कृष्ण की बाँसुरी सी मधुर धुन!"
      }
    }
  ],

  // Emotional Family Story Chapters using exact local images
  storyChapters: [
    {
      id: "mom-dad",
      step: "01",
      image: publicImage("momdada2.webp"),
      aspect: "portrait",
      objectPosition: "center 22%",
      tag: { en: "MOM & DAD", hi: "माता एवं पिता" },
      title: { en: "Two Hearts, One Promise", hi: "दो हृदय, एक प्यारा वादा" },
      text: {
        en: "Surrounded by sunlit greenery and blossoms, Ananya & Aarav feel life's quietest magic growing beneath their gentle hands.",
        hi: "खिलते फूलों और सुनहरी धूप के बीच, अनाया और आरव अपने हाथों में जीवन का सबसे सुंदर चमत्कार महसूस कर रहे हैं।"
      }
    },
    {
      id: "little-miracle",
      step: "02",
      image: publicImage("baby.webp"),
      aspect: "landscape-43",
      objectPosition: "center center",
      tag: { en: "OUR LITTLE MIRACLE", hi: "हमारा नन्हा चमत्कार" },
      title: { en: "Sleeping Beneath Golden Rays", hi: "सुनहरी किरणों के बीच निद्रा" },
      text: {
        en: "Safe inside Mom's warm embrace, our tiny miracle rests peacefully in golden light — already loved beyond every star.",
        hi: "माँ की स्नेहभरी गोद में सुरक्षित, हमारा नन्हा मेहमान सुनहरे प्रकाश में शांत विश्राम कर रहा है।"
      }
    },
    {
      id: "magical-universe",
      step: "03",
      image: publicImage("babyyyy.webp"),
      aspect: "landscape-43",
      objectPosition: "center center",
      tag: { en: "BABY'S MAGICAL UNIVERSE", hi: "नन्हे शिशु की जादुई दुनिया" },
      title: { en: "Cradled In Rose-Pearl Waves", hi: "गुलाबी मोती लहरों का संसार" },
      text: {
        en: "Floating gently in soft blush silk and shimmering pearls, tiny fingers and tiny toes dream of the loving family waiting outside.",
        hi: "मुलायम गुलाबी लहरों और चमकते मोतियों के बीच, नन्हे हाथ-पैर बाहरी दुनिया के प्यार का सपना देख रहे हैं।"
      }
    },
    {
      id: "tiny-details",
      step: "04",
      image: publicImage("momdadaa6.webp"),
      aspect: "portrait",
      objectPosition: "center 38%",
      tag: { en: "LITTLE DREAMS & TINY DETAILS", hi: "नन्हे सपने और कोमल एहसास" },
      title: { en: "Four Hands Holding A Universe", hi: "चार हाथों में बसा संसार" },
      text: {
        en: "Every tiny heartbeat, gentle flutter, and warm embrace whispers: our little one is almost here.",
        hi: "हर नन्ही धड़कन और कोमल स्पर्श यही कहता है — हमारा नन्हा मेहमान बस आने ही वाला है।"
      }
    },
    {
      id: "growing-family",
      step: "05",
      image: publicImage("mpmdada5.webp"),
      aspect: "wide",
      objectPosition: "center 28%",
      tag: { en: "OUR GROWING FAMILY", hi: "हमारा बढ़ता परिवार" },
      title: { en: "Walking Into A Fairytale", hi: "एक नए सफर की ओर कदम" },
      text: {
        en: "Hand in hand down rose-lined pathways, we step toward sleepless nights, endless giggles, and a lifetime of love.",
        hi: "गुलाबों से सजे पथ पर हाथ थामे, हम अनगिनत खुशियों और नई यादों की ओर बढ़ रहे हैं।"
      }
    }
  ],

  // Complete Local Baby & Family Gallery
  gallery: [
    {
      id: "gal-womb-gold",
      url: publicImage("baby.webp"),
      aspect: "4 / 3",
      objectPosition: "center center",
      caption: {
        en: "Sleeping peacefully in golden warmth",
        hi: "सुनहरे प्रकाश में शांत निद्रा"
      },
      tag: { en: "Little Miracle", hi: "नन्हा चमत्कार" }
    },
    {
      id: "gal-womb-pearl",
      url: publicImage("babyyyy.webp"),
      aspect: "4 / 3",
      objectPosition: "center center",
      caption: {
        en: "Dreaming inside a rose-pearl universe",
        hi: "गुलाबी मोती संसार के सपने"
      },
      tag: { en: "Magical World", hi: "जादुई दुनिया" }
    },
    {
      id: "gal-mom-chaise",
      url: publicImage("mom.webp"),
      aspect: "3 / 4",
      objectPosition: "center 20%",
      caption: {
        en: "Mom-to-be glowing in quiet anticipation",
        hi: "मातृत्व की पावन आभा"
      },
      tag: { en: "Mom-to-be", hi: "होने वाली माँ" }
    },
    {
      id: "gal-hands-bump",
      url: publicImage("momdadaa6.webp"),
      aspect: "3 / 4",
      objectPosition: "center 35%",
      caption: {
        en: "Tiny hands & feet held close to our hearts",
        hi: "दिल के करीब नन्हे एहसास"
      },
      tag: { en: "Tiny Details", hi: "कोमल स्पर्श" }
    },
    {
      id: "gal-greenhouse",
      url: publicImage("momdada2.webp"),
      aspect: "3 / 4",
      objectPosition: "center 22%",
      caption: {
        en: "Sunlit promises amidst white garden roses",
        hi: "सफेद गुलाबों के बीच प्यारे वादे"
      },
      tag: { en: "Mom & Dad", hi: "माँ एवं पापा" }
    },
    {
      id: "gal-rose-walk",
      url: publicImage("momfdad.webp"),
      aspect: "3 / 4",
      objectPosition: "center 20%",
      caption: {
        en: "Embracing a beautiful new beginning",
        hi: "एक सुंदर नई शुरुआत"
      },
      tag: { en: "Little Dreams", hi: "मीठे सपने" }
    },
    {
      id: "gal-pergola",
      url: publicImage("mpmdada5.webp"),
      aspect: "16 / 9",
      objectPosition: "center 28%",
      caption: {
        en: "Walking together toward our biggest blessing",
        hi: "सबसे बड़े आशीर्वाद की ओर कदम"
      },
      tag: { en: "Growing Family", hi: "हमारा परिवार" }
    },
    {
      id: "gal-pram-arch",
      url: publicImage("1.webp"),
      aspect: "16 / 9",
      objectPosition: "center center",
      caption: {
        en: "Floral vintage pram & ivory celebration arch",
        hi: "फूलों से सजा मंडप और झूला"
      },
      tag: { en: "Celebration", hi: "उत्सव सज्जा" }
    },
    {
      id: "gal-garden-lawn",
      url: publicImage("3.jpg"),
      aspect: "16 / 9",
      objectPosition: "center center",
      caption: {
        en: "Enchanted rose-draped garden pavilion",
        hi: "फूलों से सजा पावन आँगन"
      },
      tag: { en: "Garden Venue", hi: "उत्सव वाटिका" }
    },
    {
      id: "gal-conservatory",
      url: publicImage("4.jpg"),
      aspect: "16 / 9",
      objectPosition: "center center",
      caption: {
        en: "Ivory arches & rattan cradle inside the conservatory",
        hi: "काँच के मंडप में सजा प्यारा पालना"
      },
      tag: { en: "Pavilion", hi: "पैविलियन" }
    }
  ],

  dressCode: {
    colors: [
      {
        id: "peacock",
        hex: "#145374",
        accent: "#287B9F",
        name: { en: "Peacock Blue", hi: "मोर नीला" },
        tip: {
          en: "Royal blue sarees, kurtas, or lehengas inspired by Shri Krishna.",
          hi: "श्री कृष्ण से प्रेरित शाही मोर नीली साड़ी, कुर्ता या लहंगा।"
        }
      },
      {
        id: "matka-pink",
        hex: "#E899B0",
        accent: "#F7C8D6",
        name: { en: "Blush Pink", hi: "गुलाबी आभा" },
        tip: {
          en: "Soft rose pink organza, bandhani dupattas, or pastel kurtis.",
          hi: "सॉफ्ट गुलाबी ऑर्गेंजा, बांधनी दुपट्टा या पेस्टल कुर्ती।"
        }
      },
      {
        id: "yellow",
        hex: "#F5D061",
        accent: "#FCE79C",
        name: { en: "Champagne Gold", hi: "शैम्पेन गोल्ड" },
        tip: {
          en: "Auspicious golden & pitambari shades in silk or cotton.",
          hi: "सुनहरे व पीतांबरी रंग के शुभ पारंपरिक परिधान।"
        }
      },
      {
        id: "ivory",
        hex: "#FAF3E3",
        accent: "#EFE3CA",
        name: { en: "Warm Ivory", hi: "हाथीदांत क्रीम" },
        tip: {
          en: "Classic chikankari, pearl-work sarees, or cream bandhgalas.",
          hi: "चिकनकारी, मोतियों वाली साड़ी या क्रीम बंदगला।"
        }
      },
      {
        id: "peach",
        hex: "#F6C8AE",
        accent: "#FCE6D8",
        name: { en: "Soft Peach", hi: "सॉफ्ट पीच" },
        tip: {
          en: "Dreamy garden-party anarkalis, gota-patti, or light kurtas.",
          hi: "गोटा-पट्टी अनारकली या हल्के पीच परिधान।"
        }
      }
    ]
  },

  timeline: [
    {
      id: "welcome",
      time: { en: "4:00 PM", hi: "4:00 PM" },
      icon: "sparkles",
      title: { en: "Welcome & Tilak", hi: "स्वागत एवं तिलक" },
      description: {
        en: "Rose-petal welcome, chandan tilak, refreshing kesar thandai & warm family hugs.",
        hi: "गुलाब की पंखुड़ियों, चंदन तिलक, केसर ठंडाई व अपनों के स्नेह के साथ स्वागत।"
      }
    },
    {
      id: "godh-bharai",
      time: { en: "4:45 PM", hi: "4:45 PM" },
      icon: "lotus",
      title: { en: "Godh Bharai Ceremony", hi: "पावन गोद भराई संस्कार" },
      description: {
        en: "Shri Radha-Krishna aarti and elders showering Ananya's lap with blessings, fruits & gifts.",
        hi: "राधा-कृष्ण आरती और बड़ों द्वारा अनाया की गोद में फल, मेवे व आशीर्वाद अर्पण।"
      }
    },
    {
      id: "games",
      time: { en: "5:45 PM", hi: "5:45 PM" },
      icon: "music",
      title: { en: "Games & Baby Wishes", hi: "मजेदार खेल एवं शुभकामनाएँ" },
      description: {
        en: "Guess-the-baby-name games, family dholak songs & joyful Polaroid photos.",
        hi: "मजेदार बेबी गेम्स, मंगल गीत और यादगार पारिवारिक तस्वीरें।"
      }
    },
    {
      id: "dinner",
      time: { en: "7:00 PM", hi: "7:00 PM" },
      icon: "utensils",
      title: { en: "Feast & Celebration", hi: "स्नेह भोज एवं उत्सव" },
      description: {
        en: "Lavish royal vegetarian dinner, mithai counter & cherished memories together.",
        hi: "शाही शाकाहारी भोज, स्वादिष्ट मिठाइयाँ और मधुर मिलन।"
      }
    }
  ],

  quickBlessings: [
    { id: "kanha", en: "May Kanha bless you 💙", hi: "कान्हा सदा कृपा बनाए रखें 💙" },
    { id: "radhe", en: "Radhe Radhe 🦚", hi: "राधे राधे 🦚" },
    { id: "healthy", en: "Healthy baby 🤍", hi: "स्वस्थ एवं प्रसन्न शिशु 🤍" },
    { id: "love", en: "Lots of love ✨", hi: "ढेर सारा प्यार ✨" }
  ],

  easterEggFortunes: {
    en: [
      "Kanha's Secret Note: This little miracle will bring endless laughter, music, and magic to every room!",
      "Golden Womb Blessing: Surrounded by loving elders, warm hugs, and Radha-Krishna's eternal grace.",
      "Tiny Miracle Wish: May two tiny hands hold all the happiness in the universe!"
    ],
    hi: [
      "कान्हा का गुप्त संदेश: यह नन्हा मेहमान हर आँगन में हँसी, संगीत और खुशियाँ बिखेरेगा!",
      "पावन आशीर्वाद: बड़ों के स्नेह और श्री राधा-कृष्ण की असीम कृपा से सजा जीवन।",
      "नन्हा चमत्कार: दो नन्हे हाथ पूरे परिवार की खुशियाँ समेटने आ रहे हैं!"
    ]
  }
};

export const translations = {
  en: {
    loading: "Unfolding your royal family story...",
    madeWithLove: "Made with love ❤️",
    nav: {
      brand: "A Little Miracle",
      parents: "Parents",
      universe: "Universe",
      cradle: "Cradle",
      celebration: "Celebration",
      story: "Story",
      date: "Save the Date",
      invite: "Blessings",
      gallery: "Gallery",
      venue: "Venue",
      timeline: "Timeline",
      rsvp: "RSVP"
    },
    opening: {
      topBlessing: "THE HEAVENLY KINGDOM",
      subtitle: "A Journey To Our Little Miracle",
      scene1Title: "Above The Golden Clouds",
      scene1Sub: "An endless sunrise sky awakens...",
      scene2Title: "The Royal Kingdom Appears",
      scene2Sub: "Floating gardens, glowing towers & cascading waterfalls",
      scene3Title: "The Heavenly Staircase",
      scene3Sub: "Step into petals, butterflies & golden light",
      scene4Title: "The Grand Celestial Portal",
      scene4Sub: "Touch the floating golden portal to unveil our blessing",
      button: "ACTIVATE CELESTIAL PORTAL",
      scrollPrompt: "SCROLL TO FLY THROUGH THE KINGDOM",
      replayBtn: "Replay Heavenly Journey ↺",
      soundPrompt: "Enable Piano Ambience",
      skipIntro: "Skip to Invitation »",
      openingNow: "Opening Celestial Portal..."
    },
    hero: {
      pill: "We're having a little blessing!",
      title: "A LITTLE MIRACLE IS ON THE WAY",
      subtitle:
        "With love and happiness, we invite you to celebrate our beautiful journey into parenthood.",
      scrollCue: "Explore the Celebration ↓",
      shareWhatsApp: "Share Invite",
      copyLink: "Copy Link",
      linkCopied: "Link Copied!"
    },
    storytelling: {
      kicker: "OUR LITTLE MIRACLE · FAMILY JOURNEY",
      title: "From Two Hearts To Three",
      subtitle: "Scroll gently through the chapters of our baby's magical world."
    },
    blessing: {
      quote:
        "With the blessings of Shri Radha-Krishna and the love of our families, come bless the mother-to-be and shower the little one with love.",
      scratchTitle: "Scratch to Reveal",
      scratchSub: "Little one's big day",
      diaperPrompt: "Scratch the Diaper",
      diaperSub: "to reveal our special date",
      tapRevealBtn: "Reveal date",
      revealedPrefix: "You're Invited!",
      saveDateBtn: "SAVE THE DATE"
    },
    countdown: {
      kicker: "SAVE THE MOMENT",
      days: "DAYS",
      hours: "HOURS",
      minutes: "MINUTES",
      seconds: "SECONDS",
      addGoogle: "Google Calendar",
      downloadIcs: "Download .ics",
      savedToast: "Calendar invite (.ics) saved! You can also add it to Google Calendar below."
    },
    parents: {
      kicker: "BLESSED & GLOWING",
      title: "Meet the Parents-to-be",
      tapToRead: "Tap card to read a sweet note",
      tapToFlipBack: "Tap to flip back"
    },
    venue: {
      kicker: "WHERE WE GATHER",
      title: "Venue",
      tapForMap: "🗺️ Tap for cute map",
      tapForPhoto: "🏛️ Tap for venue photos",
      openMaps: "Open in Google Maps",
      callHost: "📞 Call Host",
      hostedBy: "Hosted with love by"
    },
    dress: {
      title: "Come dressed in dreamy celebration hues!",
      note: "Traditional Indian attire & pastel elegance most welcome",
      styleTipPrefix: "Style tip:"
    },
    timeline: {
      kicker: "CELEBRATION FLOW",
      title: "Moments of Joy"
    },
    gallery: {
      kicker: "BABY & FAMILY GALLERY",
      title: "Our Fairytale Moments",
      subtitle: "Tap any photograph to view full size",
      closeLightbox: "Close",
      prev: "Previous",
      next: "Next"
    },
    rsvp: {
      kicker: "RSVP & WISHES",
      title: "Send Your Blessings",
      subtitle: "Kindly reply by",
      nameLabel: "Your Name",
      namePlaceholder: "Meera & Rohan",
      attendingLabel: "Will you join us?",
      options: {
        yes: "Yes, with joy 🎉",
        maybe: "Maybe",
        no: "Sorry, will miss it 💌"
      },
      guestsLabel: "Number of Guests",
      blessingLabel: "Your Blessing for baby",
      blessingPlaceholder: "Write a sweet wish for our little miracle...",
      submitBtn: "Send Blessing 🩷",
      whatsappDirectBtn: "Send via WhatsApp",
      submitting: "Sending...",
      errors: {
        nameRequired: "Please enter your name.",
        blessingRequired: "Please write or tap a sweet blessing for the baby."
      },
      success: {
        title: "Radhe Radhe! Blessing Received",
        bodyYes: "Your joyful RSVP & blessing are now on the Blessing Wall!",
        bodyMaybe: "Thank you for your warm wishes! Hope to see you there.",
        bodyNo: "We will miss you, and treasure your loving blessing.",
        shareOnWhatsApp: "Also Share on WhatsApp",
        sendAnother: "Add Another Blessing"
      },
      wallTitle: "Blessing Wall"
    },
    footer: {
      mantra: "॥ राधे राधे ॥",
      headline: "THANK YOU FOR CELEBRATING WITH US",
      closing:
        "Every heartbeat brings us closer to holding our little miracle. Thank you for filling our royal kingdom with endless love and blessings.",
      confettiBtn: "Launch Royal Confetti 🎉",
      shareBtn: "Share Invite",
      saveDateBtn: "SAVE THE DATE",
      backTop: "↑ Back to top",
      easterEggHint: "✨ Tap for a secret starlight blessing"
    },
    scene05: {
      kicker: "SCENE 05 · CELESTIAL SANCTUARY",
      title: "A LITTLE LIFE, A WHOLE UNIVERSE",
      subtitle: "Before the world meets you, you are already our entire universe.",
      poeticLine: "Cradled within a mother's heartbeat, glowing beneath a sky of endless love and golden stars.",
      replayBtn: "Replay Reveal"
    },
    scene06: {
      kicker: "SCENE 06 · THE GOLDEN CRADLE REVEAL",
      title: "The Royal Nursery Sanctuary",
      subtitle: "Beneath sparkling crystal chandeliers and garlands of pastel rose blossoms, step gently into our little one's golden cradle chamber.",
      unveilBtn: "Part the Velvet Drapes ✨",
      replayBtn: "Close Drapes ↺",
      nurseryPoem: "A royal cradle woven in stardust, soft silk lullabies, and endless prayers for our peacefully sleeping angel."
    },
    easterEgg: {
      badge: "Secret Blessing Unlocked",
      title: "Little Miracle's Note",
      buttonAnother: "Read Another Blessing",
      close: "Back to Invite"
    },
    music: {
      play: "Play Music",
      mute: "Mute Music",
      playingLabel: "Flute Playing"
    }
  },
  hi: {
    loading: "हमारी प्यारी पारिवारिक कहानी खुल रही है...",
    madeWithLove: "प्रेम से निर्मित ❤️",
    nav: {
      brand: "एक नन्हा चमत्कार",
      parents: "माता-पिता",
      universe: "ब्रह्मांड",
      cradle: "सुनहरा पालना",
      celebration: "उत्सव",
      story: "हमारी कहानी",
      date: "तिथि",
      invite: "आशीर्वाद",
      gallery: "यादें",
      venue: "स्थान",
      timeline: "कार्यक्रम",
      rsvp: "स्वीकृति"
    },
    opening: {
      topBlessing: "दिव्य स्वर्ग लोक",
      subtitle: "हमारे नन्हे चमत्कार की एक पावन यात्रा",
      scene1Title: "सुनहरे बादलों के पार",
      scene1Sub: "एक अनंत स्वर्णिम भोर जाग रही है...",
      scene2Title: "शाही महल का दिव्य दर्शन",
      scene2Sub: "तैरते उपवन, चमकते शिखर और बहते झरने",
      scene3Title: "स्वर्गीय संगमरमर की सीढ़ियाँ",
      scene3Sub: "फूलों की पंखुड़ियों और तितलियों के संग आगे बढ़ें",
      scene4Title: "महा दिव्य स्वर्ण द्वार",
      scene4Sub: "हमारा पावन निमंत्रण देखने के लिए स्वर्ण चक्र को स्पर्श करें",
      button: "दिव्य द्वार खोलें",
      scrollPrompt: "स्वर्ग लोक की यात्रा के लिए स्क्रॉल करें",
      replayBtn: "दिव्य यात्रा फिर से देखें ↺",
      soundPrompt: "पियानो संगीत चलाएँ",
      skipIntro: "सीधे निमंत्रण पर जाएँ »",
      openingNow: "दिव्य द्वार खुल रहा है..."
    },
    hero: {
      pill: "हमारे घर नन्हा आशीर्वाद पधार रहा है!",
      title: "एक नन्हा चमत्कार आ रहा है",
      subtitle:
        "प्रेम और अपार खुशियाँ समेटे, हम आपको मातृत्व एवं पितृत्व के इस सुंदर सफर का उत्सव मनाने आमंत्रित करते हैं।",
      scrollCue: "उत्सव में आगे बढ़ें ↓",
      shareWhatsApp: "निमंत्रण भेजें",
      copyLink: "लिंक कॉपी",
      linkCopied: "लिंक कॉपी हुआ!"
    },
    storytelling: {
      kicker: "हमारा नन्हा चमत्कार · पारिवारिक सफर",
      title: "दो हृदयों से तीन का संसार",
      subtitle: "हमारे नन्हे शिशु की जादुई दुनिया के प्यारे अध्याय देखें।"
    },
    blessing: {
      quote:
        "श्री राधा-कृष्ण के आशीर्वाद और हमारे परिवारों के स्नेह के साथ, आइए होने वाली माँ को आशीर्वाद दें और नन्हे शिशु पर अपना प्यार बरसाएँ।",
      scratchTitle: "जानने के लिए स्क्रैच करें",
      scratchSub: "नन्हे मेहमान का शुभ दिन",
      diaperPrompt: "डायपर को खुरचें",
      diaperSub: "शुभ तिथि देखने के लिए",
      tapRevealBtn: "तिथि देखें",
      revealedPrefix: "आप सपरिवार आमंत्रित हैं!",
      saveDateBtn: "तिथि सेव करें"
    },
    countdown: {
      kicker: "शुभ पल का इंतज़ार",
      days: "दिन",
      hours: "घंटे",
      minutes: "मिनट",
      seconds: "सेकंड",
      addGoogle: "Google कैलेंडर",
      downloadIcs: ".ics डाउनलोड",
      savedToast: "कैलेंडर फ़ाइल (.ics) डाउनलोड हो गई!"
    },
    parents: {
      kicker: "धन्य एवं उत्साहित",
      title: "होने वाले माता-पिता से मिलें",
      tapToRead: "प्यारा संदेश पढ़ने के लिए टैप करें",
      tapToFlipBack: "वापस पलटने के लिए टैप करें"
    },
    venue: {
      kicker: "उत्सव स्थल",
      title: "स्थान",
      tapForMap: "🗺️ नक्शा देखने के लिए टैप करें",
      tapForPhoto: "🏛️ स्थल फोटो देखें",
      openMaps: "Google मैप्स खोलें",
      callHost: "📞 कॉल करें",
      hostedBy: "स्वागतोत्सुक परिवार"
    },
    dress: {
      title: "उत्सव के मनमोहक रंगों में सजकर आएँ!",
      note: "पारंपरिक भारतीय परिधान व पेस्टल रंगों का हार्दिक स्वागत है",
      styleTipPrefix: "सुझाव:"
    },
    timeline: {
      kicker: "कार्यक्रम रूपरेखा",
      title: "आनंद के पावन पल"
    },
    gallery: {
      kicker: "शिशु एवं परिवार एल्बम",
      title: "हमारी प्यारी यादें",
      subtitle: "बड़ा देखने के लिए किसी भी तस्वीर पर टैप करें",
      closeLightbox: "बंद करें",
      prev: "पिछली",
      next: "अगली"
    },
    rsvp: {
      kicker: "स्वीकृति एवं आशीर्वाद",
      title: "अपना आशीर्वाद भेजें",
      subtitle: "कृपया इस तिथि तक सूचित करें:",
      nameLabel: "आपका नाम",
      namePlaceholder: "मीरा एवं रोहन",
      attendingLabel: "क्या आप पधारेंगे?",
      options: {
        yes: "हाँ, पूरे हर्ष से 🎉",
        maybe: "संभवतः",
        no: "क्षमा करें, शामिल न हो सकूँगा 💌"
      },
      guestsLabel: "अतिथियों की संख्या",
      blessingLabel: "शिशु के लिए आशीर्वाद",
      blessingPlaceholder: "हमारे नन्हे चमत्कार के लिए प्यारा संदेश लिखें...",
      submitBtn: "आशीर्वाद भेजें 🩷",
      whatsappDirectBtn: "व्हाट्सएप पर भेजें",
      submitting: "भेजा जा रहा है...",
      errors: {
        nameRequired: "कृपया अपना नाम दर्ज करें।",
        blessingRequired: "कृपया एक प्यारा आशीर्वाद लिखें या चुनें।"
      },
      success: {
        title: "राधे राधे! आशीर्वाद प्राप्त हुआ",
        bodyYes: "आपकी स्वीकृति व आशीर्वाद आशीर्वाद-पटल पर सहेज लिए गए हैं!",
        bodyMaybe: "आपकी शुभकामनाओं के लिए धन्यवाद!",
        bodyNo: "उत्सव में आपकी कमी खलेगी, पर आपका आशीर्वाद अमूल्य है।",
        shareOnWhatsApp: "व्हाट्सएप पर भेजें",
        sendAnother: "एक और आशीर्वाद जोड़ें"
      },
      wallTitle: "आशीर्वाद पटल"
    },
    footer: {
      mantra: "॥ राधे राधे ॥",
      headline: "हमारे साथ उत्सव मनाने के लिए धन्यवाद",
      closing:
        "हर धड़कन हमें हमारे नन्हे चमत्कार को गोद में लेने के करीब ला रही है। हमारे बढ़ते परिवार पर स्नेह और आशीर्वाद बरसाने के लिए धन्यवाद।",
      confettiBtn: "उत्सव की बधाई छोड़ें 🎉",
      shareBtn: "निमंत्रण भेजें",
      saveDateBtn: "तिथि सेव करें",
      backTop: "↑ ऊपर जाएँ",
      easterEggHint: "✨ विशेष आशीर्वाद संदेश के लिए टैप करें"
    },
    scene05: {
      kicker: "दृश्य ०५ · दिव्य ब्रह्मांड",
      title: "एक नन्हा जीवन, एक संपूर्ण ब्रह्मांड",
      subtitle: "इस दुनिया से मिलने से पहले ही, तुम हमारा पूरा ब्रह्मांड बन चुके हो।",
      poeticLine: "माँ के हृदय की हर धड़कन में बसा, सुनहरे तारों और असीम प्रेम से सजा तुम्हारा पहला संसार।",
      replayBtn: "दिव्य झलक फिर देखें"
    },
    scene06: {
      kicker: "दृश्य ०६ · स्वर्ण पालना दर्शन",
      title: "शाही सुनहरा पालना एवं नर्सरी",
      subtitle: "चमकते क्रिस्टल झूमर और ताजे गुलाब के तोरण के बीच, हमारे नन्हे राजकुमार / राजकुमारी के शाही विश्राम कक्ष के दर्शन करें।",
      unveilBtn: "मखमली पर्दा हटाएँ ✨",
      replayBtn: "पर्दा फिर बंद करें ↺",
      nurseryPoem: "सितारों से बुने सुनहरे पालने में शांति से सोया हमारा नन्हा चमत्कार — मधुर लोरियों और आशीर्वादों से घिरा।"
    },
    easterEgg: {
      badge: "गुप्त आशीर्वाद प्राप्त",
      title: "नन्हे चमत्कार का संदेश",
      buttonAnother: "नया संदेश देखें",
      close: "निमंत्रण पर लौटें"
    },
    music: {
      play: "संगीत चलाएँ",
      mute: "संगीत बंद करें",
      playingLabel: "बाँसुरी बज रही है"
    }
  }
};
