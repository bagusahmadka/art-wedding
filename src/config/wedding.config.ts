import { WeddingConfig } from "@/types/wedding.types";

export const weddingConfig: WeddingConfig = {
  meta: {
    title: "The Art of Love | Danang & Alin",
    description: "An Artistic Wedding Invitation. Sunday, August 2, 2026.",
    favicon: "/favicon.ico",
  },

  theme: {
    primaryFont: "Playfair Display", // Elegant, high-contrast serif
    secondaryFont: "Montserrat",     // Clean, modern sans-serif
    bodyFont: "Inter",              // Readable UI font
    colors: {
      primary: "#7C2D12",      // Terracotta (Artistic Earthy Tone)
      secondary: "#111827",    // Deep Charcoal (Gallery Accent)
      background: "#FAF9F6",   // Off-White / Paper texture feel
      accent: "#D97706",       // Golden Ochre
      text: "#1F2937",         // Soft Black
    },
    backgroundMusic: "/audio/art-theme-music.mp3",
  },

  couple: {
    groom: {
      fullName: "Danang Hadi Setiawan, S.M",
      shortName: "Danang",
      photo: "/foto_co.png",
      parentLabel: "THE SON OF",
      parents: "Mr. Agus Tri Mulyanto & Mrs. Jumitri",
      instagram: "@danang",
    },
    bride: {
      fullName: "Arlina",
      shortName: "Alin",
      photo: "/foto_ce.png",
      parentLabel: "THE DAUGHTER OF",
      parents: "Mr. Murgiyono & Mrs. Merdeka Wati",
      instagram: "@arlina",
    },
    displayOrder: "groom-first",
  },

  events: [
    {
      name: "Private Ceremony",
      date: "2026-07-27",
      displayDate: "Monday, July 27, 2026",
      time: "08:00 AM - End",
      venue: "Art Gallery Hall, Ungaran",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Gg.+Prenjak+01+RT+05/01,+Kuncen+Lama,+Ungaran",
      mapsEmbed: "https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3959.0125829099784!2d110.41131607499841!3d-7.124537992879278!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zN8KwMDcnMjguMyJTIDExMMKwMjQnNTAuMCJF!5e0!3m2!1sen!2sid!4v1778463731893!5m2!1sen!2sid",
    },
    {
      name: "Grand Reception",
      date: "2026-08-02",
      displayDate: "Sunday, August 2, 2026",
      time: "10:00 AM - End",
      venue: "Contemporary Arts Center, Ungaran Timur",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=-7.124538,110.413889",
      mapsEmbed: "https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3959.0125829099784!2d110.41131607499841!3d-7.124537992879278!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zN8KwMDcnMjguMyJTIDExMMKwMjQnNTAuMCJF!5e0!3m2!1sen!2sid!4v1778463731893!5m2!1sen!2sid",
    },
  ],

  countdown: {
    targetDate: "2026-08-02T10:00:00",
    label: "Counting Down to a Masterpiece",
  },

  gift: {
    accounts: [
      { bank: "Bank Mandiri", number: "1360016400159", name: "DANANG HADI SETIAWAN" },
      { bank: "BNI", number: "1116460993", name: "DANANG HADI SETIAWAN" },
    ],
    whatsapp: {
      number: "6281229245807",
      message: "Hi, I've sent an artistic gift for your wedding!",
    },
  },

  greeting: {
    mainQuote: "The Art of a Soulful Union",
    verse: "\"Every soul is an artist, and love is the greatest masterpiece it can ever create. We invite you to witness the beginning of our forever canvas.\"",
    verseSource: "A. Hamilton",
    closingQuote: "Your presence is the most beautiful detail in our celebration.",
  },

  assets: {
    heroBackground: "/art-hero.png",
    ornament: "/images/brush-stroke.png",
  },

  branding: {
    companyName: "ART WEDDING by Technorra",
    companyUrl: "https://technorra.vercel.app",
    companyLogo: "/logo-t.png",
    year: 2026,
  },
};
