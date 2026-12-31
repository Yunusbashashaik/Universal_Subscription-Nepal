import { UiIcon } from "./UiIcon.jsx";
import { useEffect, useRef } from "react";
import { BUTTON_HOVER_EFFECTS } from "@shared/buttonHover.js";
import { installButtonHoverEffects } from "../lib/buttonHoverEffects.js";

const say = (lang, en, ar) => lang === "ne" ? ar : en;
export default function ButtonHoverSettings({ value, setValue, lang, busy, onSave, onReset, t }) {
  const previewRef = useRef(null);
  useEffect(() => installButtonHoverEffects(previewRef.current, value, { preview: true }), [value]);
  const current = BUTTON_HOVER_EFFECTS.find(item => item.id === value) || BUTTON_HOVER_EFFECTS[0];
  return (
    <div className="theme-settings-grid">
      <div className="theme-panel">
        <h2>{say(lang,"Button Hover Effects","होभर बटन प्रभाव")}</h2>
        <p className="theme-hint">{say(lang,"Select a style for all website action buttons. The header menu and icons are excluded.","वेबसाइट बटनका लागि प्रभाव छान्नुहोस्। हेडर मेनु र आइकनमा लागू हुँदैन।")}</p>
        <div className="button-hover-options" role="group" aria-label={say(lang,"Hover style","प्रभाव शैली")}>
          {BUTTON_HOVER_EFFECTS.map(effect=><button type="button" key={effect.id} disabled={busy}
            className="button-hover-choice" aria-pressed={value===effect.id} onClick={()=>setValue(effect.id)}>
            <span className="button-hover-radio" aria-hidden="true"/>
            <span><strong>{lang==="ne"?effect.ar:effect.en}</strong><small>{lang==="ne"?effect.descriptionAr:effect.description}</small></span>
          </button>)}
        </div>
        <div className="theme-actions">
          <button className="btn btn-ghost" type="button" onClick={onReset} disabled={busy}><UiIcon name="refresh" className="admin-polish-icon"/>{say(lang,"Reset Button Effects","बटन प्रभाव रिसेट")}</button>
          <button className="btn btn-primary" type="button" onClick={onSave} disabled={busy}><UiIcon name="save" className="admin-polish-icon"/>{busy?t.adminWorking:say(lang,"Save & Apply","सुरक्षित गरी लागू")}</button>
        </div>
      </div>
      <div className="theme-panel theme-preview-panel button-hover-preview" ref={previewRef}>
        <h2>{say(lang,"Live Button Preview","बटन पूर्वावलोकन")}</h2>
        <label className="theme-quick-label">{say(lang,"Choose hover effect","प्रभाव छान्नुहोस्")}
          <select className="theme-quick-select" disabled={busy} value={value} onChange={e=>setValue(e.target.value)}>
            {BUTTON_HOVER_EFFECTS.map(effect=><option key={effect.id} value={effect.id}>{lang==="ne"?effect.ar:effect.en}</option>)}
          </select>
        </label>
        <h3>{lang==="ne"?current.ar:current.en}</h3>
        <p className="theme-hint">{say(lang,"Hover, focus or tap these sample buttons. No order or action is submitted.","अर्डर नगरी नमुना बटनमा होभर वा थिच्नुहोस्।")}</p>
        <div className="button-hover-menu-sample" aria-label={say(lang,"Header menu unchanged","हेडर मेनु अपरिवर्तित")}>
          <span>{t.navHome}</span><span>{t.navSubscriptions}</span><span>{t.aboutTitle}</span>
          <small>{say(lang,"Menu unchanged","मेनु अपरिवर्तित")}</small>
        </div>
        <div className="button-hover-samples">
          <button type="button" className="btn btn-primary hover-preview-action">{t.heroCta}</button>
          <button type="button" className="btn btn-outline hover-preview-action">{t.viewPlans} →</button>
          <button type="button" className="btn btn-primary hover-preview-action">{say(lang,"Add to Cart","कार्टमा थप्नुहोस्")}</button>
          <button type="button" className="btn btn-whatsapp hover-preview-action">{t.order}</button>
        </div>
        <p className="theme-hint">{say(lang,"Your existing button sizes, menu, prices and catalog remain unchanged. Save to apply; reset restores the original buttons.","बटन आकार, मेनु, मूल्य र क्याटलग अपरिवर्तित। लागू गर्न सुरक्षित गर्नुहोस् वा मूल डिजाइनका लागि रिसेट गर्नुहोस्।")}</p>
      </div>
    </div>
  );
}
