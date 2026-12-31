import { DEFAULT_WEBSITE_DESIGN } from "../../../shared/websiteDesign.js";
import { DEFAULT_WEBSITE_THEME } from "../../../shared/websiteTheme.js";
import { DEFAULT_BUTTON_HOVER } from "../../../shared/buttonHover.js";
import { DEFAULT_CARD_THEME, DEFAULT_FOOTER_THEME } from "../../../shared/themeCustomization.js";
import { DEFAULT_SEASONAL } from "../../../shared/seasonal.js";
/** Default site settings seeded into the database on first run. */

export const DEFAULT_SETTINGS = {
  websiteDesign: structuredClone(DEFAULT_WEBSITE_DESIGN),
  seasonal: { ...DEFAULT_SEASONAL },
  cardTheme: { ...DEFAULT_CARD_THEME },
  footerTheme: { ...DEFAULT_FOOTER_THEME },
  buttonHover: DEFAULT_BUTTON_HOVER,
  websiteTheme: { ...DEFAULT_WEBSITE_THEME },
  complaintEmail: "",
  whatsappNumbers: [],
  aboutEn:
    "At Universal Subscription, explore premium OTT and digital subscriptions in Nepal. Find a plan that suits your budget.",
  aboutAr:
    "युनिभर्सल सब्स्क्रिप्सनमा नेपालका लागि प्रिमियम OTT र डिजिटल सदस्यताहरू खोज्नुहोस्। आफ्नो बजेटअनुसारको योजना रोज्नुहोस्।",
  ownersEn: "",
  ownersAr: "",
  socialLinks: { whatsapp: "", instagram: "", tiktok: "", youtube: "", facebook: "" },
};
