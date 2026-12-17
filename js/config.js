/* =====================================================================
   HIMCART — SITE CONTENT
   Edit this file to change links, achievements, team and contact info.
   Every page reads from here.
   ===================================================================== */

window.HIMCART = {
  team_name: "Team Asterisk",
  college: "ABVGIET Pragatinagar",
  college_full: "Atal Bihari Vajpayee Government Institute of Engineering & Technology, Pragatinagar",
  place: "Shimla, Himachal Pradesh",

  /* ---- App links ---------------------------------------------------- */
  links: {
    playStore: "https://play.google.com/store/apps/details?id=com.akshayverma2076.HimCartMobileApp",
    desktop: "",       // add a download link for the desktop app when you have one
    web: "",           // add the web marketplace URL when it is live
    linkedin: "https://www.linkedin.com/company/himcart",
    email: "",         // e.g. "himcart.team@gmail.com" — the contact form will email this address
  },

  /* ---- Achievements (from the Team Asterisk achievement record) ------ */
  achievements: [
    {
      title: "Grand Finalist, e-Yantra Innovation Challenge 2025–26",
      where: "IIT Bombay",
      prize: 25000, prizeLabel: "grant",
      kind: "National",
      photo: "assets/achievements/eyic-iit-bombay.jpg",
      note: "the big one: on stage at IIT Bombay",
    },
    {
      title: "Best Research Paper Award",
      where: "SMS Varanasi",
      prize: 0, prizeLabel: "award",
      kind: "Research",
      photo: "assets/achievements/sms-varanasi-paper.jpg",
      note: "our paper on HimCart",
    },
    {
      title: "Hackathon & VentureVaults",
      where: "SLIET Longowal",
      prize: 15000, prizeLabel: "prize",
      kind: "Hackathon",
      photo: "",
    },
    {
      title: "Meraki 2025 Tech Fest",
      where: "IIIT Una",
      prize: 10000, prizeLabel: "prize",
      kind: "Tech fest",
      photo: "assets/achievements/meraki-iiit-una.jpg",
      note: "medals + confetti",
    },
    {
      title: "Research grant for HimCart",
      where: "IIIT Delhi",
      prize: 8000, prizeLabel: "grant",
      kind: "Grant",
      photo: "assets/achievements/iiit-delhi-grant.jpg",
      note: "first research money!",
    },
    {
      title: "Hackathon",
      where: "ABV-IIITM Gwalior",
      prize: 5000, prizeLabel: "prize",
      kind: "Hackathon",
      photo: "assets/achievements/abv-iiitm-gwalior.jpg",
      note: "Gwalior, trophy in hand",
    },
    {
      title: "EduVenture: showcase + 3-month entrepreneurship training",
      where: "EduVenture",
      prize: 5000, prizeLabel: "award + training",
      kind: "Startup",
      photo: "",
    },
    {
      title: "State-Level Smart Hackathon 2025, Runner-up",
      where: "Himachal Pradesh",
      prize: 2000, prizeLabel: "prize",
      kind: "State",
      photo: "assets/achievements/state-hackathon-news.jpg",
      focus: "50% 0%",   // keep the headline in view when the photo is cropped
      note: "made it to the newspaper",
    },
    {
      title: "HimCart showcased to the Horticulture Department",
      where: "Shimla, 2025",
      prize: 0, prizeLabel: "showcase",
      kind: "Government",
      photo: "assets/achievements/horticulture-shimla.jpg",
      note: "demo day with the department",
    },
  ],

  /* ---- Team --------------------------------------------------------
     Add personal LinkedIn URLs and a photo (assets/team/…) when you have them. */
  team: [
    { name: "Akshay Verma", role: "CSE · 7th semester", linkedin: "", github: "", photo: "" },
    { name: "Gireesh Sharma", role: "CSE · 7th semester", linkedin: "", github: "", photo: "" },
    { name: "Rudraksh Chauhan", role: "CSE · 7th semester", linkedin: "", github: "", photo: "" },
  ],

  /* ---- Screenshots for the gallery ------------------------------------ */
  screenshots: [
    { src: "assets/screenshots/desktop-vr-tour.jpg", caption: "Desktop: VR Orchard Tour with live mandi rates", kind: "Desktop" },
    { src: "assets/screenshots/mobile-yield-field.jpg", caption: "Mobile: real-time yield estimation in the field", kind: "Mobile" },
    { src: "assets/screenshots/desktop-login.jpg", caption: "Desktop: sign-in to the HimCart terminal", kind: "Desktop" },
    { src: "assets/screenshots/mobile-login.jpg", caption: "Mobile: login screen", kind: "Mobile" },
    { src: "assets/images/sensor-prototype.jpg", caption: "Field sensor node: first prototype", kind: "Hardware" },
  ],
};
