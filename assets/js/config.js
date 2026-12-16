/**
 * CLIENT CONFIGURATION
 * --------------------
 * Change client-specific content here. Keep quotation marks and commas intact.
 */

window.INVITATION_CONFIG = {
  site: {
    title: "Naja & Shahid Shameem — Wedding Invitation",
    description:
      "You are warmly invited to the wedding of Naja KP and Shahid Shameem EK. Sunday, 3 January 2027, 10:00 AM, Sumangali Auditorium, Melattur.",
  },

  couple: {
    bride: {
      short: "Naja",
      initials: "KP",
      relation: "Daughter of",
      parents: "Muhammed Shereef KP & Muneera A",
    },
    groom: {
      short: "Shahid Shameem",
      initials: "EK",
      relation: "Son of",
      parents: "Mohammed Ali EK & Umaina P",
    },
  },

  copy: {
    bismillah: "﷽",
    bismillahTranslation: "",
    welcomeLine: "We request the honour of your\npresence at the wedding of",
    invitation: "",
    heroClosing: "as they begin their forever in\nfaith and love.",
    welcomeTitle: "A Blessed Beginning",
    welcomeBody:
      "With hearts full of gratitude, we warmly invite you to join us as we celebrate this beautiful beginning with the love, prayers, and blessings of our families.",
    gifts:
      "Your love, blessings, and presence are the greatest gifts we could ever ask for.",
    closing: "We can’t wait to celebrate with you.",
  },

  wedding: {
    // ISO date with the local UTC offset, used by the countdown.
    isoDate: "2027-01-03T10:00:00+05:30",
    date: "January 3, 2027",
    day: "Sunday",
    time: "10:00 AM",
    timezone: "IST",
  },

  media: {
    introVideo: "./media/intro-placeholder.mp4",
    introPoster: "./media/intro-placeholder.webp",
    music: "./media/music-placeholder.mp3",
    gallery: [
      {
        src: "./media/gallery/couple.webp",
        alt: "Naja and Shahid Shameem, hand in hand with their rings",
        caption: "",
      },
    ],
  },

  venue: {
    name: "Sumangali Auditorium",
    address: "Melattur",
    mapUrl: "https://maps.app.goo.gl/MfynGQqvRkhDheJw9",
  },

theme: {
  ivory: "#F1E3CE",       /* warm candlelit cream */
  plum: "#3A070C",        /* deepest burgundy */
  lavender: "#6F0B17",    /* wine red */
  mauve: "#A51520",       /* rose/crimson accent */
  lilac: "#D0B294",       /* warm nude / muted beige */
  champagne: "#C9A35F",   /* antique gold */
},
};
