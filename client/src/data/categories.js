// Match product names rather than account types such as "Shared" or "Premium".
export const categories = [
  { id: "all", en: "All", ar: "सबै" },
  { id: "ott", en: "OTT", ar: "स्ट्रिमिङ", match: /netflix|prime video|mubi|\bosn|crunchyroll|youtube|disney|zee5|hulu|ullu|peacock|sony liv|starzplay|apple tv|hbo|\bmax\b|paramount|shahid|chaupal|\btod\b|iptv|\bott\b/i },
  { id: "vpn", en: "VPN", ar: "VPN", match: /vpn|surfshark/i },
  { id: "music", en: "Music", ar: "सङ्गीत", match: /music|spotify|anghami/i },
  { id: "ai", en: "AI", ar: "कृत्रिम बुद्धिमत्ता", match: /\bai\b|chatgpt|gemini|grok|claude|genspark|grammarly/i },
  { id: "design", en: "Design & Editing", ar: "डिजाइन र सम्पादन", match: /canva|capcut|adobe|photoshop/i },
  { id: "other", en: "Other", ar: "अन्य" },
];

export function categoryOf(service) {
  const name = [service.nameEn, service.nameAr].filter(Boolean).join(" ");
  return categories.find(category => category.match?.test(name))?.id || "other";
}
