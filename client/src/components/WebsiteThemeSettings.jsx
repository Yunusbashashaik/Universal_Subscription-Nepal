import { UiIcon } from "./UiIcon.jsx";
import { useEffect, useMemo, useState } from "react";
import { INTRO_TIMINGS, WEBSITE_THEMES } from "@shared/websiteTheme.js";

const say=(lang,en,ar)=>lang==="ne"?ar:en;
export default function WebsiteThemeSettings({value,onChange,onSave,onReset,lang,t,busy}){
  const [device,setDevice]=useState("desktop");
  const [replay,setReplay]=useState(0);
  const [previewValue,setPreviewValue]=useState(value);
  const selected=WEBSITE_THEMES.find(x=>x.id===value.theme)||WEBSITE_THEMES[0];
  useEffect(()=>{
    const id=setTimeout(()=>{setPreviewValue(value);setReplay(0);},180);
    return ()=>clearTimeout(id);
  },[value]);
  const previewUrl=useMemo(()=>{
    const params=new URLSearchParams({websiteThemePreview:JSON.stringify(previewValue),replayIntro:replay?"1":"0",version:String(replay)});
    return import.meta.env.BASE_URL+"?"+params.toString();
  },[previewValue,replay]);
  const change=(key,next)=>onChange(old=>({...old,[key]:next}));
  function select(theme) {
    onChange(old=>({...old,theme,primaryColor:"",secondaryColor:"",cardOverride:false,footerOverride:false}));
  }
  const timing=INTRO_TIMINGS[value.introSpeed];
  return <section className="website-theme-editor" aria-label={say(lang,"Whole website theme settings","सम्पूर्ण वेबसाइट थिम सेटिङ")}>
    <div className="theme-panel">
      <h2>{say(lang,"Whole Website Themes","सम्पूर्ण वेबसाइट थिमहरू")}</h2>
      <p className="theme-hint">{say(lang,"One coordinated design for the header, homepage, matching wallpaper, catalog, buttons, cart, dialogs and footer. Original restores the original wallpaper. Your catalog is preserved.","हेडर, गृहपृष्ठ, पृष्ठभूमि, क्याटलग, बटन, कार्ट र फुटरको मिल्दोजुल्दो डिजाइन। मूल थिमले मूल पृष्ठभूमि पुनर्स्थापित गर्छ।")}</p>
      <div className="website-theme-swatches" role="group" aria-label={say(lang,"Choose website theme","वेबसाइट थिम छान्नुहोस्")}>
        {WEBSITE_THEMES.map(theme=><button type="button" key={theme.id} className="website-theme-choice" disabled={busy} aria-pressed={value.theme===theme.id} onClick={()=>select(theme.id)}>
          <span className="website-theme-sample" style={{"--swatch-one":theme.colors[0],"--swatch-two":theme.colors[1]}} aria-hidden="true"><i/><i/><i/></span>
          <strong>{say(lang,theme.en,theme.ar)}</strong>
          <span>{lang==="ne"?say(lang,"Preview","पूर्वावलोकन"):theme.description}</span>
        </button>)}
      </div>
      <div className="website-theme-control-grid">
        <div className="theme-control-list">
          <h3>{say(lang,"Custom accents","अनुकूलित रङ")}</h3>
          <label className="theme-control">{say(lang,"Primary color","मुख्य रङ")}<span className="theme-color">
            <input aria-label={say(lang,"Primary color","मुख्य रङ")} type="color" disabled={busy||value.theme==="original"} value={value.primaryColor||selected.colors[0]} onChange={e=>change("primaryColor",e.target.value)}/>
            <button className="btn btn-ghost" type="button" disabled={busy||!value.primaryColor} onClick={()=>change("primaryColor","")}><UiIcon name="refresh" className="admin-polish-icon"/>{say(lang,"Default","पूर्वनिर्धारित")}</button></span></label>
          <label className="theme-control">{say(lang,"Secondary color","दोस्रो रङ")}<span className="theme-color">
            <input aria-label={say(lang,"Secondary color","दोस्रो रङ")} type="color" disabled={busy||value.theme==="original"} value={value.secondaryColor||selected.colors[1]} onChange={e=>change("secondaryColor",e.target.value)}/>
            <button className="btn btn-ghost" type="button" disabled={busy||!value.secondaryColor} onClick={()=>change("secondaryColor","")}><UiIcon name="refresh" className="admin-polish-icon"/>{say(lang,"Default","पूर्वनिर्धारित")}</button></span></label>
          <h3>{say(lang,"Independent overrides","स्वतन्त्र अनुकूलन")}</h3>
          <label className="theme-control">{say(lang,"Use separate card theme settings (otherwise follows website theme)","स्वतन्त्र कार्ड सेटिङ प्रयोग गर्नुहोस् (नत्र वेबसाइट थिमअनुसार)")}<span className="theme-toggle"><input type="checkbox" disabled={busy} checked={value.cardOverride} onChange={e=>change("cardOverride",e.target.checked)}/></span></label>
          <label className="theme-control">{say(lang,"Use separate footer theme settings (otherwise follows website theme)","स्वतन्त्र फुटर सेटिङ प्रयोग गर्नुहोस् (नत्र वेबसाइट थिमअनुसार)")}<span className="theme-toggle"><input type="checkbox" disabled={busy||value.theme==="original"} checked={value.footerOverride} onChange={e=>change("footerOverride",e.target.checked)}/></span></label>
          <p className="theme-hint">{say(lang,"Card dimensions and button hover effects remain independently adjustable in their own tabs. Selecting a preset resets only the draft accents and override switches.","कार्डको आकार र बटन प्रभाव स्वतन्त्र रूपमा मिलाउन सकिन्छ।")}</p>
        </div>
        <div className="theme-control-list">
          <h3>{say(lang,"Landing logo animation","सुरुवाती लोगो एनिमेसन")}</h3>
          <label className="theme-control">{say(lang,"Opening animation","सुरुवाती एनिमेसन")}<span className="theme-toggle"><input type="checkbox" checked={value.introEnabled} disabled={busy} onChange={e=>change("introEnabled",e.target.checked)}/></span></label>
          <label className="theme-control">{say(lang,"Opening speed","सुरुवाती गति")}
            <select disabled={busy||!value.introEnabled} value={value.introSpeed} onChange={e=>change("introSpeed",e.target.value)}>
              <option value="normal">{say(lang,"Normal · 3.2 seconds","सामान्य · ३.२ सेकेन्ड")}</option>
              <option value="slow">{say(lang,"Slow · 4.3 seconds (recommended)","ढिलो · ४.३ सेकेन्ड")}</option>
              <option value="cinematic">{say(lang,"Cinematic · 5.7 seconds","सिनेमाटिक · ५.७ सेकेन्ड")}</option>
            </select>
          </label>
          <p className="theme-hint">{value.introEnabled?say(lang,`Approximately ${((timing.hold+timing.reveal)/1000).toFixed(1)} seconds, including the upward reveal. Customers can tap to skip.`,"माथितिर सहज परिवर्तन। आगन्तुकले परिचय छाड्न सक्छन्।"):say(lang,"The site opens immediately without an intro.","परिचय बिना वेबसाइट खुल्छ।")}</p>
          <p className="theme-hint">{say(lang,"Each theme has its own scalable vector logo scene. UHD wallpaper loads only when the display benefits from it.","हरेक थिममा उच्च गुणस्तरको लोगो एनिमेसन छ। UHD पृष्ठभूमि आवश्यक पर्दा मात्र लोड हुन्छ।")}</p>
        </div>
      </div>
      <div className="theme-actions">
        <button type="button" className="btn btn-ghost" disabled={busy} onClick={onReset}><UiIcon name="refresh" className="admin-polish-icon"/>{say(lang,"Reset Website Theme","वेबसाइट थिम रिसेट")}</button>
        <button type="button" className="btn btn-primary" disabled={busy} onClick={onSave}><UiIcon name="save" className="admin-polish-icon"/>{busy?t.adminWorking:say(lang,"Save & Apply","सुरक्षित गरी लागू गर्नुहोस्")}</button>
      </div>
    </div>
    <div className="theme-panel website-theme-preview-panel">
      <div className="website-theme-preview-heading">
        <div><h2>{say(lang,"Live Whole Website Preview","सम्पूर्ण वेबसाइट पूर्वावलोकन")}</h2>
          <p className="theme-hint">{say(lang,"Scroll inside the preview. Try the cart and service dialogs; no orders, form submissions or draft settings are saved.","पूर्वावलोकनमा स्क्रोल गर्नुहोस् र अर्डर वा सेटिङ सुरक्षित नगरी कार्ट र सेवा विन्डो जाँच्नुहोस्।")}</p></div>
        <div className="theme-tabs">
          <button type="button" className="btn btn-ghost" aria-pressed={device==="desktop"} onClick={()=>setDevice("desktop")}><UiIcon name="desktop" className="admin-polish-icon"/>{say(lang,"Desktop","कम्प्युटर")}</button>
          <button type="button" className="btn btn-ghost" aria-pressed={device==="mobile"} onClick={()=>setDevice("mobile")}><UiIcon name="mobile" className="admin-polish-icon"/>{say(lang,"Mobile","फोन")}</button>
          <button type="button" className="btn btn-primary" disabled={!value.introEnabled} onClick={()=>{setPreviewValue(value);setReplay(n=>n+1);}}><UiIcon name="sparkles" className="admin-polish-icon"/>{say(lang,"Replay Logo Opening","लोगो एनिमेसन फेरि चलाउनुहोस्")}</button>
        </div>
      </div>
      <div className={"website-theme-frame-wrap "+(device==="mobile"?"is-mobile":"")}>
        <iframe title={say(lang,"Live website theme preview","वेबसाइट थिम पूर्वावलोकन")} src={previewUrl} sandbox="allow-scripts allow-same-origin" referrerPolicy="same-origin"/>
      </div>
    </div>
  </section>;
}
