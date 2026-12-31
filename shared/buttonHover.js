// Settings are independent from card and footer themes and use the existing settings table.
export const BUTTON_HOVER_EFFECTS = Object.freeze([
  { id: "existing", en: "Existing", ar: "हालको", description: "Current button style", descriptionAr: "हालको बटन शैली" },
  { id: "liquid", en: "Liquid Gradient", ar: "लिक्विड ग्रेडियन्ट", description: "Rainbow liquid rises, ripples and splashes", descriptionAr: "होभरमा उर्लने ग्रेडियन्ट" },
  { id: "neon", en: "Neon Energy Border", ar: "चल्ने निओन किनारा", description: "Luminous moving outline", descriptionAr: "चल्ने चम्किलो फ्रेम" },
  { id: "particles", en: "Particle Sphere", ar: "कण गोला", description: "Orbiting particles around the pointer", descriptionAr: "कर्सर वरिपरि घुम्ने कण" },
  { id: "stars", en: "Space Stars", ar: "अन्तरिक्षका तारा", description: "A miniature moving star field", descriptionAr: "साना चल्ने तारा" },
]);
export const DEFAULT_BUTTON_HOVER = "existing";
export const isButtonHover = value => BUTTON_HOVER_EFFECTS.some(effect => effect.id === value);
export const normalizeButtonHover = value => isButtonHover(value) ? value : DEFAULT_BUTTON_HOVER;
