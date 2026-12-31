// One scoped JSON settings row. No raw CSS/JS, arbitrary selectors, catalog records
// or credentials are copied into a design profile.
import { isWebsiteTheme, normalizeWebsiteTheme } from "./websiteTheme.js";
import { isThemeSettings, normalizeCardTheme, normalizeFooterTheme } from "./themeCustomization.js";
import { isSeasonalSettings, normalizeSeasonalSettings } from "./seasonal.js";
import { isButtonHover, normalizeButtonHover } from "./buttonHover.js";

export const DESIGN_NAV_ITEMS=["home","subscriptions","how","about","contact","complaint"];
export const DESIGN_HOME_ITEMS=["hero","trust","catalog","features"];
const text=(key,en,ar,max=120)=>({key,en,ar,type:"text",default:"",max});
const color=(key,en,ar)=>({key,en,ar,type:"color",default:""});
const num=(key,en,ar,min,max,unit="px")=>({key,en,ar,type:"number",default:0,min,max,unit});
const choice=(key,en,ar,options)=>({key,en,ar,type:"select",default:"theme",options});
const visibility=(key,en,ar)=>choice(key,en,ar,["theme","show","hide"]);
const asset=(key,en,ar)=>({key,en,ar,type:"asset",default:""});
const order=(key,en,ar,options)=>({key,en,ar,type:"order",default:[],options});
const deviceFields=["desktop","tablet","mobile"].flatMap(device=>{
  const label=device[0].toUpperCase()+device.slice(1);
  const ar={desktop:"डेस्कटप",tablet:"ट्याब्लेट",mobile:"फोन"}[device];
  return [num(device+"Gutter",label+" side spacing",ar+" मार्जिन",4,80),
    num(device+"Columns",label+" card columns",ar+" कार्ड स्तम्भ",1,device==="mobile"?3:device==="tablet"?5:8,""),
    num(device+"Gap",label+" card gap",ar+" कार्ड दूरी",4,40),
    num(device+"TextScale",label+" text scale",ar+" पाठ आकार",85,125,"%"),
    num(device+"HeroHeight",label+" banner height",ar+" ब्यानर उचाइ",240,850)];
});
export const DESIGN_SECTIONS=Object.freeze([
  {id:"palette",en:"Whole website • colours, fonts & wallpaper",ar:"वेबसाइट • रङ, फन्ट र पृष्ठभूमि",fields:[
    color("primary","Primary accent","मुख्य रङ"),color("secondary","Secondary accent","दोस्रो रङ"),
    color("text","Main text","पाठ रङ"),color("muted","Secondary text","दोस्रो पाठ रङ"),
    color("background","Main background","मुख्य पृष्ठभूमि"),color("backgroundSecondary","Gradient secondary","दोस्रो ग्रेडियन्ट रङ"),
    choice("backgroundMode","Background style","पृष्ठभूमि शैली",["theme","solid","gradient"]),
    choice("font","Website font","वेबसाइट फन्ट",["theme","system","jakarta","tajawal","serif"]),
    num("textScale","Global text scale","सामान्य पाठ आकार",85,125,"%"),
    asset("wallpaper","Custom wallpaper (upload or HTTPS)","अनुकूलित पृष्ठभूमि"),
    choice("wallpaperFit","Wallpaper fit","पृष्ठभूमि फिट",["theme","contain","cover"]),
    choice("wallpaperPosition","Wallpaper position","पृष्ठभूमि स्थान",["theme","center","top","bottom"]),
    num("wallpaperDim","Wallpaper overlay shade","पृष्ठभूमि अँध्यारोपन",1,90,"%"),
  ]},
  {id:"header",en:"Header, logo & menu",ar:"हेडर, लोगो र मेनु",fields:[
    text("nameEn","Website name (English)","वेबसाइट नाम (अंग्रेजी)",65),text("nameAr","Website name (Nepali)","वेबसाइट नाम (नेपाली)",65),
    asset("logo","Custom logo (upload or HTTPS)","अनुकूलित लोगो"),num("logoSize","Logo size","लोगो आकार",32,84),
    visibility("brandName","Website name visibility","वेबसाइट नाम देखाउने"),
    order("menuOrder","Menu order","मेनु क्रम",DESIGN_NAV_ITEMS),
    visibility("menuIcons","Menu icons","मेनु आइकन"),num("menuRadius","Menu corner radius","मेनु गोलाइ",8,40),
    num("menuGlass","Menu glass opacity","मेनु काँच पारदर्शिता",1,100,"%"),
    num("menuFontSize","Menu text size","मेनु पाठ आकार",12,20),
    num("headerIconSize","Header icon button size","हेडर बटन आकार",32,56),
    choice("scroll","Header scrolling behavior","स्क्रोलमा हेडर व्यवहार",["theme","fixed","static"]),
  ]},
  {id:"home",en:"Homepage content, sections & offer labels",ar:"गृहपृष्ठ, खण्ड र अफर",fields:[
    text("headlineEn","Headline (English)","शीर्षक (अंग्रेजी)"),text("headlineAr","Headline (Nepali)","शीर्षक (नेपाली)"),
    text("taglineEn","Tagline (English)","नारा (अंग्रेजी)",240),text("taglineAr","Tagline (Nepali)","नारा (नेपाली)",240),
    text("heroBadgeEn","Banner badge (English)","ब्यानर ब्याज (अंग्रेजी)",65),text("heroBadgeAr","Banner badge (Nepali)","ब्यानर ब्याज (नेपाली)",65),
    text("catalogTitleEn","Catalog heading (English)","क्याटलग शीर्षक (अंग्रेजी)",65),text("catalogTitleAr","Catalog heading (Nepali)","क्याटलग शीर्षक (नेपाली)",65),
    text("ctaEn","Banner button (English)","ब्यानर बटन (अंग्रेजी)",45),text("ctaAr","Banner button (Nepali)","ब्यानर बटन (नेपाली)",45),
    num("headlineSize","Banner headline size","ब्यानर शीर्षक आकार",24,84),
    num("heroHeight","Banner height","ब्यानर उचाइ",240,850),
    order("sectionOrder","Homepage section order","खण्ड क्रम",DESIGN_HOME_ITEMS),
    visibility("heroVisible","Main banner","मुख्य ब्यानर"),visibility("heroTrustVisible","Banner trust benefits","ब्यानर विशेषता"),
    visibility("trustVisible","Trust bar","विश्वास पट्टी"),visibility("featuresVisible","Footer benefit bars","फुटर विशेषता"),
    visibility("searchVisible","Catalog search","क्याटलग खोज"),visibility("filtersVisible","Category filters","क्याटलग वर्ग"),
    text("popularEn","Popular badge (English)","लोकप्रिय ब्याज (अंग्रेजी)",40),text("popularAr","Popular badge (Nepali)","लोकप्रिय ब्याज (नेपाली)",40),
    text("newYearEn","New Year offer (English)","नयाँ वर्ष अफर (अंग्रेजी)",40),text("newYearAr","New Year offer (Nepali)","नयाँ वर्ष अफर (नेपाली)",40),
    text("eidEn","Eid offer (English)","ईद अफर (अंग्रेजी)",40),text("eidAr","Eid offer (Nepali)","ईद अफर (नेपाली)",40),
    text("specialEn","Special offer (English)","विशेष अफर (अंग्रेजी)",40),text("specialAr","Special offer (Nepali)","विशेष अफर (नेपाली)",40),
    text("outOfStockEn","Unavailable badge (English)","अनुपलब्ध ब्याज (अंग्रेजी)",40),text("outOfStockAr","Unavailable badge (Nepali)","अनुपलब्ध ब्याज (नेपाली)",40),
  ]},
  {id:"footer",en:"Footer appearance",ar:"फुटर स्वरूप",fields:[
    color("background","Footer background","फुटर पृष्ठभूमि"),color("primary","Footer accent","मुख्य फुटर रङ"),color("secondary","Footer secondary accent","दोस्रो फुटर रङ"),
    color("text","Footer text","फुटर पाठ"),num("padding","Footer padding","फुटर प्याडिङ",8,64),
    num("socialSize","Social icon size","सामाजिक आइकन आकार",28,60),num("waveOpacity","Footer animation opacity","एनिमेसन पारदर्शिता",1,100,"%"),
    visibility("owners","Owner details visibility","स्वामी देखाउने"),visibility("social","Social links visibility","सामाजिक लिङ्क देखाउने"),
    visibility("developer","Developer credit visibility","डेभलपर देखाउने"),color("developerColor","Developer name colour","डेभलपर नाम रङ"),
    num("developerSize","Developer name text size","डेभलपर नाम आकार",12,28),
  ]},
  {id:"entrance",en:"Opening & seasonal motion",ar:"सुरुवाती र मौसमी एनिमेसन",fields:[
    choice("style","Opening transition","सुरुवाती एनिमेसन",["theme","fade","rise","zoom"]),
    num("duration","Opening duration","सुरुवाती अवधि",1200,9000,"ms"),
    num("logoSize","Opening logo size","सुरुवाती लोगो आकार",72,240),
    num("intensity","Opening decoration intensity","सुरुवाती एनिमेसन तीव्रता",1,100,"%"),
    num("seasonOpacity","Seasonal effect opacity","मौसमी प्रभाव पारदर्शिता",1,100,"%"),
  ]},
  {id:"admin",en:"Admin, login, About & Complaint",ar:"प्रशासन, लगइन, हाम्रो बारेमा र गुनासो",fields:[
    color("panel","Admin panel background","प्रशासक पृष्ठभूमि"),color("accent","Admin accent","प्रशासक रङ"),color("text","Admin text","प्रशासक पाठ"),
    color("loginBackground","Login background","लगइन पृष्ठभूमि"),num("loginWidth","Login panel width","लगइन प्यानल चौडाइ",300,620),
    num("buttonRadius","Admin & form button corners","बटन गोलाइ",6,40),num("iconSize","Admin icon size","प्रशासक आइकन आकार",18,54),
    choice("animation","Admin entrance animation","प्रशासक प्रवेश एनिमेसन",["theme","fade","rise","none"]),
    color("aboutBackground","About panel background","हाम्रो बारेमा पृष्ठभूमि"),color("aboutText","About text","हाम्रो बारेमा पाठ"),
    color("complaintBackground","Complaint panel background","गुनासो पृष्ठभूमि"),color("complaintText","Complaint text","गुनासो पाठ"),color("complaintButton","Complaint button colour","गुनासो बटन रङ"),
  ]},
  {id:"responsive",en:"Desktop, tablet & mobile layout",ar:"डेस्कटप, ट्याब्लेट र फोन लेआउट",fields:deviceFields},
]);

const plain=value=>!!value&&typeof value==="object"&&!Array.isArray(value);
const hex=value=>typeof value==="string"&&/^#[0-9a-f]{6}$/i.test(value);
const safeText=(value,max)=>typeof value==="string"&&value.length<=max&&!/[\u0000-\u001F\u007F]/.test(value);
const safeId=value=>typeof value==="string"&&/^[a-zA-Z0-9_-]{1,64}$/.test(value);
function assetUrl(value,preview=false){
  if(value==="")return true;
  if(typeof value!=="string"||value.length>2048||/[\s\"'<>]/.test(value))return false;
  if(/^\/api\/design-assets\/[a-f0-9]{32}$/.test(value))return true;
  if(preview&&/^blob:https?:\/\/[a-z0-9.:[\]-]+\/[a-z0-9-]+$/i.test(value)) return true;
  try{const u=new URL(value);return u.protocol==="https:"&&!u.username&&!u.password;}catch{return false;}
}
function fieldValid(field,value,preview=false){
  switch(field.type){
    case "color":return value===""||hex(value);
    case "text":return safeText(value,field.max);
    case "number":return Number.isInteger(value)&&(value===0||value>=field.min&&value<=field.max);
    case "select":return field.options.includes(value);
    case "asset":return assetUrl(value,preview);
    case "order":return Array.isArray(value)&&(value.length===0||value.length===field.options.length&&new Set(value).size===value.length&&value.every(v=>field.options.includes(v)));
    default:return false;
  }
}
export function normalizeDesignOverrides(value,{preview=false}={}){
  return Object.fromEntries(DESIGN_SECTIONS.map(section=>[section.id,Object.fromEntries(section.fields.map(field=>{
    const next=value?.[section.id]?.[field.key];
    return [field.key,fieldValid(field,next,preview)?next:Array.isArray(field.default)?[]:field.default];
  }))]));
}
export const DEFAULT_DESIGN_OVERRIDES=Object.freeze(normalizeDesignOverrides({}));
export const DEFAULT_WEBSITE_DESIGN=Object.freeze({version:1,activeProfileId:"",overrides:DEFAULT_DESIGN_OVERRIDES,profiles:[],previous:null});
export function isDesignOverrides(value,{preview=false}={}){
  return plain(value)&&Object.entries(value).every(([key,section])=>{
    const rule=DESIGN_SECTIONS.find(item=>item.id===key);
    return !!rule&&plain(section)&&Object.entries(section).every(([k,v])=>{
      const f=rule.fields.find(item=>item.key===k);return !!f&&fieldValid(f,v,preview);
    });
  });
}
const SNAPSHOT_FIELDS=["overrides","websiteTheme","cardTheme","footerTheme","seasonal","buttonHover"];
export function isDesignSnapshot(value,{preview=false}={}){
  return plain(value)&&Object.keys(value).every(k=>SNAPSHOT_FIELDS.includes(k))&&
    isDesignOverrides(value.overrides,{preview})&&isWebsiteTheme(value.websiteTheme)&&
    isThemeSettings("cardTheme",value.cardTheme)&&isThemeSettings("footerTheme",value.footerTheme)&&
    isSeasonalSettings(value.seasonal)&&isButtonHover(value.buttonHover);
}
export function normalizeDesignSnapshot(value,{preview=false}={}){
  return {overrides:normalizeDesignOverrides(value?.overrides,{preview}),websiteTheme:normalizeWebsiteTheme(value?.websiteTheme),
    cardTheme:normalizeCardTheme(value?.cardTheme),footerTheme:normalizeFooterTheme(value?.footerTheme),
    seasonal:normalizeSeasonalSettings(value?.seasonal),buttonHover:normalizeButtonHover(value?.buttonHover)};
}
export function designSnapshotFromSettings(settings,overrides=settings?.websiteDesign?.overrides){
  return normalizeDesignSnapshot({overrides,websiteTheme:settings?.websiteTheme,cardTheme:settings?.cardTheme,footerTheme:settings?.footerTheme,seasonal:settings?.seasonal,buttonHover:settings?.buttonHover});
}
const validProfile=value=>plain(value)&&Object.keys(value).every(k=>["id","name","design"].includes(k))&&safeId(value.id)&&safeText(value.name,60)&&value.name.trim().length>0&&isDesignSnapshot(value.design);
export const MAX_DESIGN_PROFILES=8;
export function isWebsiteDesign(value){
  if(!plain(value)||Object.keys(value).some(k=>!["version","activeProfileId","overrides","profiles","previous"].includes(k)))return false;
  if(value.version!==1||!isDesignOverrides(value.overrides)||!Array.isArray(value.profiles)||value.profiles.length>MAX_DESIGN_PROFILES||
    value.profiles.some(p=>!validProfile(p))||new Set(value.profiles.map(p=>p.id)).size!==value.profiles.length)return false;
  return (value.activeProfileId===""||value.profiles.some(p=>p.id===value.activeProfileId))&&(value.previous===null||isDesignSnapshot(value.previous));
}
export function normalizeWebsiteDesign(value){
  if(!plain(value))return structuredClone(DEFAULT_WEBSITE_DESIGN);
  const ids=new Set();
  const profiles=Array.isArray(value.profiles)?value.profiles.filter(p=>validProfile(p)&&!ids.has(p.id)&&ids.add(p.id)).slice(0,MAX_DESIGN_PROFILES).map(p=>({id:p.id,name:p.name.trim(),design:normalizeDesignSnapshot(p.design)})):[];
  return {version:1,activeProfileId:profiles.some(p=>p.id===value.activeProfileId)?value.activeProfileId:"",overrides:normalizeDesignOverrides(value.overrides),
    profiles,previous:isDesignSnapshot(value.previous)?normalizeDesignSnapshot(value.previous):null};
}
// Public views get only the currently applied appearance, never private saved
// profile names, inactive assets, or the previous draft/snapshot history.
export function publicWebsiteDesign(value){
  return {...structuredClone(DEFAULT_WEBSITE_DESIGN),overrides:normalizeDesignOverrides(value?.overrides)};
}
export const localizedDesignText=(group,key,lang,fallback)=>group?.[key+(lang==="ne"?"Ar":"En")]?.trim()||fallback;
