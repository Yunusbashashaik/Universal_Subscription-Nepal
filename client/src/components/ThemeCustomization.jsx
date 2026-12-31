import AdvancedWebsiteDesign from "./AdvancedWebsiteDesign.jsx";
import { UiIcon } from "./UiIcon.jsx";
import { useEffect, useState } from "react";
import {
  CARD_THEMES, FOOTER_THEMES, CARD_GLOW_STYLES, CARD_METRIC_RANGES, DEFAULT_CARD_THEME, DEFAULT_FOOTER_THEME,
  normalizeCardTheme, normalizeFooterTheme,
} from "@shared/themeCustomization.js";
import { DEFAULT_BUTTON_HOVER, normalizeButtonHover } from "@shared/buttonHover.js";
import ButtonHoverSettings from "./ButtonHoverSettings.jsx";
import WebsiteThemeSettings from "./WebsiteThemeSettings.jsx";
import { DEFAULT_WEBSITE_THEME, normalizeWebsiteTheme } from "@shared/websiteTheme.js";
import { isActiveOffer, isExpiredOffer } from "@shared/offers.js";
import { isOutOfStock } from "../data/catalog.js";
import { cardGridAppearance, cardVisualChanged, footerAppearance } from "../lib/themeAppearance.js";
import ServiceCard from "./ServiceCard.jsx";
import FooterAtmosphere from "./FooterAtmosphere.jsx";
import Logo from "./Logo.jsx";
import "./theme-customization.css";

const choose = (lang,en,ar) => lang === "ne" ? ar : en;
const speeds = [["slow","Slow","ढिलो"],["normal","Normal","सामान्य"],["fast","Fast","छिटो"]];
const sizes = [["small","Small","सानो"],["medium","Medium","मध्यम"],["large","Large","ठूलो"]];
const densities = [["low","Low","कम"],["medium","Medium","मध्यम"],["high","High","धेरै"]];
const layouts = [["vertical","Vertical","ठाडो"],["horizontal","Horizontal","तेर्सो"]];
const sizeModes = [["auto","Original auto size","मूल स्वचालित आकार"],["custom","Custom width and height","अनुकूलित चौडाइ र उचाइ"]];
const modes = [["brand","Brand-specific","ब्रान्ड रङ"],["theme","Theme colour","थिम रङ"]];
const buttons = [["glass","Glass","काँच जस्तो"],["gradient","Gradient","ग्रेडियन्ट"],["solid","Solid","ठोस रङ"]];
const opts = themes => themes.map(({id,en,ar})=>[id,en,ar]);
const colorModes=[["theme","Theme colour","थिम रङ"],["custom","Custom colour","अनुकूलित रङ"]];
const fitModes=[["theme","Theme default","पूर्वनिर्धारित"],["contain","Contain (show complete image)","फिट"],["cover","Cover (fill image)","भरिने"]];
const alignmentModes=[["theme","Theme default","पूर्वनिर्धारित"],["left","Left","बायाँ"],["center","Center","बीच"],["right","Right","दायाँ"]];
const metric=(key,en,ar,unit="px")=>[key,en,ar,"metric",...CARD_METRIC_RANGES[key],unit];
const cardFields = [
  ["theme","Background theme","पृष्ठभूमि थिम","select",opts(CARD_THEMES)],
  ["layout","Card layout","कार्ड दिशा","select",layouts],
  ["sizeMode","Card size mode","कार्ड आकार मोड","select",sizeModes],
  ["width","Card width (px)","कार्ड चौडाइ (px)","number",160,560],
  ["height","Card height (px)","कार्ड उचाइ (px)","number",180,560],
  ["animation","Background animation","पृष्ठभूमि एनिमेसन","toggle"],
  ["speed","Animation speed","एनिमेसन गति","select",speeds],
  ["intensity","Animation intensity","एनिमेसन तीव्रता","range",0,100,"%"],
  ["brightness","Background brightness","पृष्ठभूमि चमक","range",0,100,"%"],
  ["blur","Background blur","पृष्ठभूमि ब्लर","range",0,30,"px"],
  ["glow","Border glow","किनारा चमक","toggle"],
  ["glowStrength","Glow intensity","चमकको तीव्रता","range",0,100,"%"],
  ["glowStyle","Rounded border glow style","किनारा चमक शैली","select",opts(CARD_GLOW_STYLES)],
  ["glowColorMode","Border glow colour mode","किनारा चमक रङ मोड","select",colorModes],
  ["glowColor","Custom border glow colour 1","किनारा चमक रङ १","color"],
  ["glowColor2","Custom border glow colour 2","किनारा चमक रङ २","color"],
  ["glowColor3","Custom border glow colour 3","किनारा चमक रङ ३","color"],
  ["glowSpeed","Border glow speed","किनारा चमक गति","select",speeds],
  ["color","Colour mode","रङ मोड","select",modes],
  ["colorValue","Custom theme colour","अनुकूलित रङ","color"],
  ["transparency","Glass transparency","काँच पारदर्शिता","range",0,100,"%"],
  ["hover","Hover animation","होभर एनिमेसन","toggle"],
  ["button","Button style","बटन शैली","select",buttons],
  metric("cardRadius","Card corner radius","कार्ड गोलाइ"),
  metric("cardBorderWidth","Card border width","कार्ड किनारा चौडाइ"),
  metric("cardPadding","Card padding","कार्ड प्याडिङ"),
  metric("cardGapX","Horizontal card gap","तेर्सो दूरी"),
  metric("cardGapY","Vertical card gap","ठाडो दूरी"),
  metric("cardShadowStrength","Card shadow strength","कार्ड छायाको तीव्रता","%"),
  metric("imageSize","Service image size","सेवा तस्बिर आकार"),
  metric("imageRadius","Image corner radius","तस्बिर गोलाइ"),
  ["imageFit","Image fit","तस्बिर फिट","select",fitModes],
  metric("imageBackgroundOpacity","Image background opacity","तस्बिर पृष्ठभूमि अपारदर्शिता","%"),
  ["textAlign","Text alignment","पाठ पङ्क्तिबद्धता","select",alignmentModes],
  metric("titleSize","Service title font size","सेवा शीर्षक आकार"),
  metric("descriptionSize","Card subtitle font size","कार्ड विवरण आकार"),
  metric("priceSize","Price font size","मूल्य आकार"),
  ["textColorMode","Text colour mode","पाठ रङ मोड","select",colorModes],
  ["textColor","Custom text colour","अनुकूलित पाठ रङ","color"],
  ["priceColorMode","Price colour mode","मूल्य रङ मोड","select",colorModes],
  ["priceColor","Custom price colour","अनुकूलित मूल्य रङ","color"],
  metric("buttonRadius","Button corner radius","बटन गोलाइ"),
  metric("buttonHeight","Minimum button height","बटन उचाइ"),
  metric("buttonFontSize","Button font size","बटन पाठ आकार"),
  ["buttonColorMode","Button colour mode","बटन रङ मोड","select",colorModes],
  ["buttonColor","Custom button colour","अनुकूलित बटन रङ","color"],
  metric("badgeRadius","Badge corner radius","ब्याज गोलाइ"),
  metric("badgeFontSize","Badge font size","ब्याज पाठ आकार"),
];
const cardGroups=[
  {id:"surface",icon:"palette",en:"Background & glass",ar:"पृष्ठभूमि र काँच",keys:["theme","animation","speed","intensity","brightness","blur","color","colorValue","transparency","hover"]},
  {id:"layout",icon:"grid",en:"Layout, size & spacing",ar:"लेआउट, आकार र दूरी",keys:["layout","sizeMode","width","height","cardRadius","cardBorderWidth","cardPadding","cardGapX","cardGapY","cardShadowStrength"]},
  {id:"glow",icon:"sparkles",en:"Rounded border glow",ar:"गोलो किनारा चमक",keys:["glow","glowStrength","glowStyle","glowColorMode","glowColor","glowColor2","glowColor3","glowSpeed"]},
  {id:"image",icon:"image",en:"Service image",ar:"सेवा तस्बिर",keys:["imageSize","imageRadius","imageFit","imageBackgroundOpacity"]},
  {id:"text",icon:"file",en:"Text & pricing",ar:"पाठ र मूल्य",keys:["textAlign","titleSize","descriptionSize","priceSize","textColorMode","textColor","priceColorMode","priceColor"]},
  {id:"button",icon:"bolt",en:"View Plans button",ar:"योजना हेर्ने बटन",keys:["button","buttonRadius","buttonHeight","buttonFontSize","buttonColorMode","buttonColor"]},
  {id:"badge",icon:"tag",en:"Popular, offer & status badges",ar:"अफर, लोकप्रियता र स्थिति ब्याज",keys:["badgeRadius","badgeFontSize"]},
];
const footerFields = [
  ["theme","Footer animation theme","फुटर एनिमेसन थिम","select",opts(FOOTER_THEMES)],
  ["animation","Footer animation","फुटर एनिमेसन","toggle"],
  ["speed","Animation speed","एनिमेसन गति","select",speeds],
  ["intensity","Animation intensity","एनिमेसन तीव्रता","range",0,100,"%"],
  ["size","Wave size","तरङ्ग आकार","select",sizes],
  ["density","Wave density","तरङ्ग घनत्व","select",densities],
  ["glow","Glow intensity","चमकको तीव्रता","range",0,100,"%"],
  ["brightness","Background brightness","पृष्ठभूमि चमक","range",0,100,"%"],
  ["primary","Primary colour","मुख्य रङ","color"],
  ["secondary","Secondary colour","दोस्रो रङ","color"],
  ["developer","Developer name animation","डेभलपर नाम एनिमेसन","toggle"],
];

function NumberField({value,onChange,min,max,disabled,id}) {
  const [text,setText]=useState(String(value));
  useEffect(()=>{setText(String(value));},[value]);
  const valid = raw => raw!=="" && Number.isInteger(Number(raw)) && Number(raw)>=min && Number(raw)<=max;
  return <input id={id} type="number" min={min} max={max} step="1" inputMode="numeric"
    value={text} disabled={disabled} onChange={e=>{
      const raw=e.target.value;setText(raw);if(valid(raw))onChange(Number(raw));
    }} onBlur={()=>{
      if(text===""){setText(String(value));return;}
      const next=Math.max(min,Math.min(max,Math.round(Number(text)||min)));
      setText(String(next));if(next!==value)onChange(next);
    }} />;
}

function MetricField({value,id,min,max,unit,lang,disabled,onChange}) {
  const [text,setText]=useState(String(value));
  useEffect(()=>{setText(String(value));},[value]);
  const valid=raw=>raw!==""&&Number.isInteger(Number(raw))&&(Number(raw)===0||Number(raw)>=min&&Number(raw)<=max);
  return <div className="card-metric-control">
    <input id={id} type="number" min="0" max={max} step="1" inputMode="numeric" value={text} disabled={disabled}
      onChange={e=>{const raw=e.target.value;setText(raw);if(valid(raw))onChange(Number(raw));}}
      onBlur={()=>{const n=Number(text);const next=text===""||!Number.isFinite(n)?value:n===0?0:Math.max(min,Math.min(max,Math.round(n)));setText(String(next));if(next!==value)onChange(next);}}/>
    <button type="button" className="btn btn-ghost card-metric-default" disabled={disabled||value===0} onClick={()=>{setText("0");onChange(0);}}>{choose(lang,"Default","पूर्वनिर्धारित")}</button>
    <small className="theme-hint">{value===0?choose(lang,"Theme default (0)","पूर्वनिर्धारित (०)"):`${value} ${unit}`} · {min}–{max}{unit}</small>
  </div>;
}
function Field({field,section,value,change,lang,disabled,quick=false}) {
  const [key,en,ar,type,...args]=field;
  const id=`theme-${section}-${quick?"quick-":""}${key}`;
  const label=choose(lang,en,ar);
  const iconName=type==="color"?"palette":type==="toggle"?"bolt":type==="range"?"sliders":type==="number"||type==="metric"?"grid":"sliders";
  const input=type==="select" ? <select id={id} value={value} onChange={e=>change(key,e.target.value)} disabled={disabled}>
    {args[0].map(([v,english,arabic])=><option key={v} value={v}>{choose(lang,english,arabic)}</option>)}
  </select> : type==="number" ? <NumberField id={id} value={value} onChange={v=>change(key,v)} min={args[0]} max={args[1]} disabled={disabled}/> :
    type==="metric" ? <MetricField id={id} value={value} onChange={v=>change(key,v)} min={args[0]} max={args[1]} unit={args[2]} lang={lang} disabled={disabled}/> :
    type==="toggle" ? <div className="theme-toggle"><input id={id} type="checkbox" checked={value} disabled={disabled} onChange={e=>change(key,e.target.checked)} /><span>{value?choose(lang,"ON","सक्रिय"):choose(lang,"OFF","निष्क्रिय")}</span></div> :
    type==="range" ? <div className="theme-range"><input id={id} type="range" min={args[0]} max={args[1]} step="1" value={value} disabled={disabled} onChange={e=>change(key,Number(e.target.value))}/><output htmlFor={id}>{value}{args[2]}</output></div> :
    <div className="theme-color"><input id={id} type="color" value={value} disabled={disabled} onChange={e=>change(key,e.target.value)}/><output htmlFor={id}>{value.toUpperCase()}</output></div>;
  return quick?<label htmlFor={id}><span className="polish-label"><UiIcon name={iconName} className="admin-polish-icon"/>{label}</span>{input}</label>:<div className="theme-control"><label htmlFor={id}><span className="polish-label"><UiIcon name={iconName} className="admin-polish-icon"/>{label}</span></label>{input}</div>;
}
function Swatches({themes,selected,onSelect,lang,disabled}) {
  return <div className="theme-swatches">
    {themes.map(item=><button key={item.id} type="button" className="theme-swatch" aria-pressed={selected===item.id} disabled={disabled}
      onClick={()=>onSelect(item.id)}>
      <i aria-hidden="true" style={{background:`linear-gradient(145deg,${item.colors[0]},${item.colors[1]} 45%,#091427 85%)`}}/>
      {choose(lang,item.en,item.ar)}
    </button>)}
  </div>;
}

export default function ThemeCustomization({settings,services,t,lang,onSave,onUploadDesignAsset}) {
  const [tab,setTab]=useState("websiteTheme");
  const [siteTheme,setSiteTheme]=useState(()=>normalizeWebsiteTheme(settings.websiteTheme));
  const [savedSite,setSavedSite]=useState(()=>normalizeWebsiteTheme(settings.websiteTheme));
  const [card,setCard]=useState(()=>normalizeCardTheme(settings.cardTheme));
  const [savedCard,setSavedCard]=useState(()=>normalizeCardTheme(settings.cardTheme));
  const [footer,setFooter]=useState(()=>normalizeFooterTheme(settings.footerTheme));
  const [buttonHover,setButtonHover]=useState(()=>normalizeButtonHover(settings.buttonHover));
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState("");
  const eligible=services.filter(service=>!isExpiredOffer(service));
  const badgeSample=eligible.find(service=>service.id!==eligible[0]?.id&&(service.popular||isActiveOffer(service)||isOutOfStock(service)));
  const samples=[eligible[0],badgeSample||eligible[1]].filter(Boolean);
  const activeSite=tab==="websiteTheme";
  const activeAdvanced=tab==="advancedDesign";
  const activeCard=tab==="cardTheme";
  const activeHover=tab==="buttonHover";
  function changeCard(key,value) {
    setCard(old=>{
      if(key==="theme"){
        const theme=CARD_THEMES.find(item=>item.id===value);
        if(!theme)return old;
        return {...old,theme:value,colorValue:value==="original"?DEFAULT_CARD_THEME.colorValue:theme.colors[0]};
      }
      return {...old,[key]:value,...(["width","height"].includes(key)?{sizeMode:"custom"}:{})};
    });
  }
  function resetCardGroup(keys){
    setCard(old=>({...old,...Object.fromEntries(keys.map(key=>[key,DEFAULT_CARD_THEME[key]]))}));
  }
  function changeFooter(key,value) {
    setFooter(old=>{
      if(key==="theme"){
        const theme=FOOTER_THEMES.find(item=>item.id===value);
        if(!theme)return old;
        return {...old,theme:value,primary:theme.colors[0],secondary:theme.colors[1]};
      }
      return {...old,[key]:value};
    });
  }
  async function persist(patch) {
    setBusy(true);setError("");
    try {
      const saved=await onSave(patch);
      // Preserve unsaved choices in the other tab.
      if(patch.cardTheme!==undefined){const next=normalizeCardTheme(saved.cardTheme);setCard(next);setSavedCard(next);}
      if(patch.footerTheme!==undefined)setFooter(normalizeFooterTheme(saved.footerTheme));
      if(patch.buttonHover!==undefined)setButtonHover(normalizeButtonHover(saved.buttonHover));
      if(patch.websiteTheme!==undefined){
        const next=normalizeWebsiteTheme(saved.websiteTheme);setSavedSite(next);
        if(patch.websiteTheme.theme!==undefined)setSiteTheme(next);
        else setSiteTheme(old=>({...old,...patch.websiteTheme}));
      }
      return saved;
    } catch(e) {setError(e.message || choose(lang,"Unable to save settings","सेटिङ सुरक्षित गर्न सकिएन"));}
    finally {setBusy(false);}
  }
  const overrideKey=activeCard?"cardOverride":"footerOverride";
  const visualCardChange=cardVisualChanged(card,savedCard);
  const previewCardSite={...savedSite,cardOverride:savedSite.cardOverride||visualCardChange};
  const save=()=>persist({...(activeCard?{cardTheme:card}:{footerTheme:footer}),...((activeCard?visualCardChange:savedSite.theme!=="original")?{websiteTheme:{[overrideKey]:true}}:{})});
  const reset=()=>persist({...(activeCard?{cardTheme:{...DEFAULT_CARD_THEME}}:{footerTheme:{...DEFAULT_FOOTER_THEME}}),websiteTheme:{[overrideKey]:false}});
  const resetAll=()=>persist({cardTheme:{...DEFAULT_CARD_THEME},footerTheme:{...DEFAULT_FOOTER_THEME},buttonHover:DEFAULT_BUTTON_HOVER,websiteTheme:{...DEFAULT_WEBSITE_THEME}});
  return <section className="oman-theme-editor" aria-label={t.adminThemeTitle}>
    <div className="theme-topline">
      <p>{choose(lang,"Customize the whole website, cards, footer animation and button effects independently.","कार्ड थिम र फुटर एनिमेसन स्वतन्त्र रूपमा अनुकूलन गर्नुहोस्।")}</p>
      {!activeAdvanced&&<button className="btn btn-ghost" type="button" disabled={busy} onClick={resetAll}><UiIcon name="refresh" className="admin-polish-icon"/>{choose(lang,"Reset All","सबै रिसेट")}</button>}
    </div>
    <p className="theme-hint">{choose(lang,"Reset applies the default for that section immediately. Other settings save only when you press Save & Apply.","रिसेटले मूल डिजाइन तुरुन्त फर्काउँछ। अन्य सेटिङ सुरक्षित गरी लागू थिच्दा सुरक्षित हुन्छन्।")}</p>
    <div className="theme-tabs">
      <button type="button" className="btn btn-primary" disabled={busy} aria-pressed={activeSite} onClick={()=>setTab("websiteTheme")}><UiIcon name="globe" className="admin-polish-icon"/>{choose(lang,"Website Theme","वेबसाइट थिम")}</button>
      <button type="button" className="btn btn-primary" disabled={busy} aria-pressed={activeCard} onClick={()=>setTab("cardTheme")}><UiIcon name="card" className="admin-polish-icon"/>{choose(lang,"Subscription Card Settings","सदस्यता कार्ड सेटिङ")}</button>
      <button type="button" className="btn btn-primary" disabled={busy} aria-pressed={tab==="footerTheme"} onClick={()=>setTab("footerTheme")}><UiIcon name="footer" className="admin-polish-icon"/>{choose(lang,"Footer Animation Settings","फुटर एनिमेसन सेटिङ")}</button>
      <button type="button" className="btn btn-primary" disabled={busy} aria-pressed={activeHover} onClick={()=>setTab("buttonHover")}><UiIcon name="sparkles" className="admin-polish-icon"/>{choose(lang,"Button Hover Effects","बटन प्रभाव")}</button>
      <button type="button" className="btn btn-primary" disabled={busy} aria-pressed={activeAdvanced} onClick={()=>setTab("advancedDesign")}><UiIcon name="palette"/> {choose(lang,"Advanced Website Customization","उन्नत वेबसाइट अनुकूलन")}</button>
    </div>
    {error&&<p className="error-text" role="alert">{error}</p>}
    {activeAdvanced ? <AdvancedWebsiteDesign settings={settings} lang={lang} t={t} onSave={persist} onUploadDesignAsset={onUploadDesignAsset} onOpenTab={setTab}/> : activeSite ? <WebsiteThemeSettings value={siteTheme} onChange={setSiteTheme} lang={lang} busy={busy} t={t}
      onSave={()=>persist({websiteTheme:siteTheme})} onReset={()=>persist({websiteTheme:{...DEFAULT_WEBSITE_THEME}})}/> : activeHover ? <ButtonHoverSettings value={buttonHover} setValue={setButtonHover} lang={lang} busy={busy} t={t}
      onSave={()=>persist({buttonHover})} onReset={()=>persist({buttonHover:DEFAULT_BUTTON_HOVER})}/> : <div className="theme-settings-grid">
      <div className="theme-panel">
        <h2>{activeCard?choose(lang,"Subscription Card Settings","सदस्यता कार्ड सेटिङ"):choose(lang,"Footer Animation Settings","फुटर एनिमेसन सेटिङ")}</h2>
        {(activeCard||savedSite.theme!=="original")&&<p className="theme-hint">{activeCard?choose(lang,"Background style changes activate the independent card theme. Glow, layout, images, text, button dimensions/colour and badges apply to the current design. Numeric 0 uses the theme default. Reset Cards restores everything; group resets update the draft until saved.","पृष्ठभूमि परिवर्तनले स्वतन्त्र कार्ड थिम सक्रिय गर्छ। चमक, लेआउट, तस्बिर, पाठ, बटन र ब्याज हालको थिममा लागू हुन्छन्। शून्य भनेको थिमको पूर्वनिर्धारित सेटिङ हो।"):choose(lang,"Saving styling changes enables the separate footer theme. Reset restores matching.","सुरक्षित गर्दा स्वतन्त्र फुटर अनुकूलन सक्रिय हुन्छ। रिसेटले मिल्दो थिम फर्काउँछ।")}</p>}
        {activeCard?<div className="card-settings-groups">{cardGroups.map(group=><details className="card-settings-group" key={group.id} data-card-settings-group={group.id} open={["surface","glow"].includes(group.id)}>
          <summary><UiIcon name={group.icon} className="admin-polish-icon"/><span>{choose(lang,group.en,group.ar)}</span><UiIcon name="chevron" className="card-group-chevron"/></summary>
          <div className="card-group-body"><div className="theme-control-list">
            {group.keys.map(key=>{const field=cardFields.find(item=>item[0]===key);const colorMode={glowColor:"glowColorMode",glowColor2:"glowColorMode",glowColor3:"glowColorMode",textColor:"textColorMode",priceColor:"priceColorMode",buttonColor:"buttonColorMode"}[key];return <Field key={key} field={field} section={tab} value={card[key]} change={changeCard} lang={lang} disabled={busy||Boolean(colorMode&&card[colorMode]!=="custom")}/>})}
          </div>
          {group.id==="text"&&<p className="theme-hint">{choose(lang,"Subtitle size changes the short text on each subscription card; the full description stays in View Plans.","छोटो विवरणको आकार मात्र बदलिन्छ। सम्पूर्ण विवरण योजना हेर्दा देखिन्छ।")}</p>}
          <button className="btn btn-ghost" type="button" disabled={busy} onClick={()=>resetCardGroup(group.keys)}><UiIcon name="refresh" className="admin-polish-icon"/>{choose(lang,"Reset this group","यो समूह रिसेट")}</button>
          </div>
        </details>)}</div>:<div className="theme-control-list">
          {footerFields.map(field=><Field key={field[0]} field={field} section={tab} value={footer[field[0]]} change={changeFooter} lang={lang} disabled={busy}/>)}
        </div>}
        <div className="theme-actions">
          <button type="button" className="btn btn-ghost" disabled={busy} onClick={reset}><UiIcon name="refresh" className="admin-polish-icon"/>{activeCard?choose(lang,"Reset Cards","कार्ड रिसेट"):choose(lang,"Reset Footer","फुटर रिसेट")}</button>
          <button type="button" className="btn btn-primary" disabled={busy} onClick={save}><UiIcon name="save" className="admin-polish-icon"/>{busy?t.adminWorking:choose(lang,"Save & Apply","सुरक्षित गरी लागू")}</button>
        </div>
      </div>
      <div className="theme-panel theme-preview-panel">
        <h2>{activeCard?choose(lang,"Live Card Preview","कार्ड पूर्वावलोकन"):choose(lang,"Live Footer Preview","फुटर पूर्वावलोकन")}</h2>
        <label className="theme-quick-label">{choose(lang,"Choose theme","थिम छान्नुहोस्")}
          <select className="theme-quick-select" value={activeCard?card.theme:footer.theme} disabled={busy}
            onChange={e=>(activeCard?changeCard:changeFooter)("theme",e.target.value)}>
            {(activeCard?CARD_THEMES:FOOTER_THEMES).map(item=><option key={item.id} value={item.id}>{choose(lang,item.en,item.ar)}</option>)}
          </select>
        </label>
        {activeCard ? <>
          <div className="theme-quick-size">
            {cardFields.filter(f=>["layout","sizeMode","width","height"].includes(f[0])).map(field=><Field key={field[0]} field={field} section="cardTheme" value={card[field[0]]} change={changeCard} lang={lang} disabled={busy} quick/>)}
          </div>
          <p className="theme-hint">{card.sizeMode==="custom"?`${card.width} × ${card.height} px · ${choose(lang,"Fits available width; height expands if needed for content.","चौडाइ स्क्रिनमा मिल्छ र आवश्यक पर्दा उचाइ बढ्छ।")}`:choose(lang,"Original size adapts to the screen.","मूल आकार स्क्रिनमा मिल्छ।")}</p>
          <div className="theme-preview-grid card-frost-stage" {...cardGridAppearance(card)}>
            {samples.map(service=><ServiceCard key={service.id} service={service} lang={lang} t={t} themeOverride={card} appearanceWebsiteTheme={previewCardSite} preview />)}
          </div>
          {!samples.length&&<p className="theme-hint">{choose(lang,"Add a service to see its card preview.","कार्ड हेर्न सेवा थप्नुहोस्।")}</p>}
          <Swatches themes={CARD_THEMES} selected={card.theme} onSelect={v=>changeCard("theme",v)} disabled={busy} lang={lang}/>
        </> : <>
          <div className="site-footer theme-preview-footer" {...footerAppearance(footer)}>
            <FooterAtmosphere value={footer}/>
            <div className="theme-footer-preview-content">
              <div><Logo className="logo-footer"/><span>{choose(lang,"Existing owner details","हालको स्वामी विवरण")}</span></div>
              <div><strong>✉ {choose(lang,"Email Id","इमेल")}</strong><span>{settings.complaintEmail}</span><strong>{choose(lang,"WhatsApp","WhatsApp")}</strong><span>{(settings.whatsappNumbers||[]).join(" · ")}</span></div>
              <div dir="ltr">Designed &amp; Developed by<div className="developer-name-slot"><strong className="footer-developer-name">Yunusbasha Shaik</strong></div>Developer &lt;/&gt;</div>
            </div>
          </div>
          <Swatches themes={FOOTER_THEMES} selected={footer.theme} onSelect={v=>changeFooter("theme",v)} disabled={busy} lang={lang}/>
        </>}
        <p className="theme-hint">{choose(lang,"These are previews until saved. Existing catalog, prices, images, and contact details remain unchanged.","यी सुरक्षित नगरेसम्म पूर्वावलोकन हुन्। क्याटलग, मूल्य, तस्बिर र सम्पर्क अपरिवर्तित रहन्छन्।")}</p>
      </div>
    </div>}
  </section>;
}
