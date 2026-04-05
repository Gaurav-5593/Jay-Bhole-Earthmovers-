import { useState, useEffect } from "react";

// ─── CONFIG ───────────────────────────────────────────────────────────────────
const WA = "919822004219";  // Updated: Jay Bhole WhatsApp number
const PHONE_DISPLAY = "+91 98220 04219";

// Backend API URL — set VITE_API_URL in Vercel/Netlify env variables for production
// e.g. https://your-backend.onrender.com
const API_URL = import.meta.env.VITE_API_URL || "";

// ─── DATA ─────────────────────────────────────────────────────────────────────
const CROPS = ["गहू / Wheat","मका / Maize","ज्वारी / Jawar","बाजरी / Bajra","हरभरा / Chana","सोयाबीन / Soybean"];

const SERVICES_DATA = [
  { icon:"🌾", mr:"मळणी सेवा", en:"Threshing Services",
    descMr:"गहू, मका, ज्वारी, बाजरी, हरभरा व सोयाबीन मळणीसाठी आधुनिक यंत्रे. जलद व कार्यक्षम सेवा.",
    descEn:"Modern machinery for wheat, maize, jawar, bajra, chana & soybean threshing.",
    tags:CROPS },
  { icon:"🏗️", mr:"मातीकाम सेवा", en:"Earthmoving Works",
    descMr:"शेती व बांधकामासाठी जड मशीनरीने जमीन समतल करणे, खोदकाम व माती हलवणे.",
    descEn:"Heavy-duty excavation, land leveling, and soil shifting for agriculture and construction.",
    tags:["खोदकाम / Excavation","जमीन समतल / Leveling","माती हलवणे / Soil Shift"] },
  { icon:"🚜", mr:"ट्रॅक्टर सेवा", en:"Tractor Services",
    descMr:"नांगरणी, रोटाव्हेटर, शेत वाहतूक व इतर शेतीविषयक ट्रॅक्टर सेवा उपलब्ध.",
    descEn:"Plowing, rotavation, crop transport, and custom field operations.",
    tags:["नांगरणी / Plowing","रोटाव्हेटर / Rotavation","वाहतूक / Transport"] },
];

const STATS = [
  { value:"10+", mr:"वर्षांचा अनुभव", en:"Years Experience" },
  { value:"500+", mr:"समाधानी शेतकरी", en:"Happy Farmers" },
  { value:"50+", mr:"गावे सेवा दिली", en:"Villages Served" },
  { value:"24/7", mr:"उपलब्ध", en:"Available" },
];

// ─── STYLES ───────────────────────────────────────────────────────────────────
const s = {
  root:{ fontFamily:"'Barlow',sans-serif", background:"#0D0D0D", color:"#F5F0E8", minHeight:"100vh", overflowX:"hidden" },
  landing:{ position:"fixed", inset:0, zIndex:999, background:"radial-gradient(ellipse at center,#1A0800,#0D0D0D)", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", textAlign:"center", padding:"40px", transition:"opacity 0.8s" },
  nav:{ position:"sticky", top:0, zIndex:100, background:"rgba(13,13,13,0.97)", borderBottom:"2px solid #FF6B00", display:"flex", alignItems:"center", justifyContent:"space-between", padding:"0 5%", height:"62px" },
  navBrand:{ fontFamily:"'Bebas Neue',sans-serif", fontSize:"20px", color:"#FF6B00", letterSpacing:"2px", cursor:"pointer" },
  navLink:{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:"12px", fontWeight:600, letterSpacing:"2px", textTransform:"uppercase", color:"#F5F0E8", cursor:"pointer" },
  hero:{ minHeight:"88vh", display:"flex", flexDirection:"column", justifyContent:"center", padding:"60px 5% 50px", position:"relative", background:"linear-gradient(135deg,#0D0D0D 55%,#1A0800 100%)", overflow:"hidden" },
  sectionTitle:{ fontFamily:"'Bebas Neue',sans-serif", fontSize:"clamp(36px,5vw,56px)", letterSpacing:"2px", marginBottom:"6px", lineHeight:1 },
  orange:{ color:"#FF6B00" },
  btnPrimary:{ background:"#FF6B00", color:"#0D0D0D", fontFamily:"'Barlow Condensed',sans-serif", fontSize:"15px", fontWeight:700, letterSpacing:"2px", textTransform:"uppercase", padding:"13px 28px", border:"none", cursor:"pointer", clipPath:"polygon(8px 0%,100% 0%,calc(100% - 8px) 100%,0% 100%)" },
  btnOutline:{ background:"transparent", color:"#FF6B00", fontFamily:"'Barlow Condensed',sans-serif", fontSize:"15px", fontWeight:700, letterSpacing:"2px", textTransform:"uppercase", padding:"12px 28px", border:"2px solid #FF6B00", cursor:"pointer", clipPath:"polygon(8px 0%,100% 0%,calc(100% - 8px) 100%,0% 100%)" },
  card:{ background:"#161616", border:"1px solid #FF6B0030", padding:"28px 22px", position:"relative", overflow:"hidden", transition:"border-color 0.3s,transform 0.3s" },
  tag:{ display:"inline-block", background:"#1E1E1E", border:"1px solid #FF6B0040", color:"#FF6B00", fontFamily:"'Barlow Condensed',sans-serif", fontSize:"10px", fontWeight:600, letterSpacing:"1px", padding:"3px 9px", margin:"2px" },
  input:{ width:"100%", background:"#0D0D0D", border:"1px solid #2A2A2A", borderBottom:"2px solid #FF6B00", color:"#F5F0E8", fontFamily:"'Barlow',sans-serif", fontSize:"14px", padding:"11px 14px", marginBottom:"16px", outline:"none", boxSizing:"border-box" },
  label:{ display:"block", fontFamily:"'Noto Sans Devanagari',sans-serif", fontSize:"11px", fontWeight:600, letterSpacing:"2px", color:"#B0A090", marginBottom:"5px" },
  waBtn:{ display:"inline-flex", alignItems:"center", gap:"10px", background:"#25D366", color:"#fff", fontFamily:"'Barlow Condensed',sans-serif", fontSize:"15px", fontWeight:700, letterSpacing:"1.5px", padding:"13px 24px", border:"none", cursor:"pointer", textDecoration:"none" },
};

// ─── APP ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [showLanding, setShowLanding] = useState(true);
  const [fadeOut, setFadeOut]         = useState(false);
  const [lang, setLang]               = useState("mr");
  const [form, setForm]               = useState({ name:"", phone:"", service:"", date:"", message:"", village:"" });
  const [sent, setSent]               = useState(false);
  const [submitting, setSubmitting]   = useState(false);
  const [apiError, setApiError]       = useState("");

  useEffect(() => {
    const link = document.createElement("link");
    link.href = "https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Barlow+Condensed:wght@400;600;700&family=Barlow:wght@400;500&family=Noto+Sans+Devanagari:wght@400;600;700&display=swap";
    link.rel  = "stylesheet";
    document.head.appendChild(link);
  }, []);

  const mr = lang === "mr";

  const enterSite = () => {
    setFadeOut(true);
    setTimeout(() => setShowLanding(false), 800);
  };

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior:"smooth" });

  // ── Submit booking: save to DB, then open WhatsApp ──────────────────────────
  const submit = async () => {
    if (!form.name || !form.phone || !form.service) {
      alert(mr ? "कृपया नाव, फोन व सेवा भरा." : "Please fill Name, Phone and Service.");
      return;
    }
    setSubmitting(true);
    setApiError("");

    // 1. Save to backend database
    try {
      const res = await fetch(`${API_URL}/api/bookings`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name:    form.name,
          phone:   form.phone,
          service: form.service,
          date:    form.date    || null,
          village: form.village || null,
          message: form.message || null,
        }),
      });
      if (!res.ok) throw new Error("Server error");
    } catch (err) {
      // If backend is unavailable, still allow WhatsApp booking
      setApiError(mr ? "⚠️ सर्व्हर उपलब्ध नाही — WhatsApp वर बुकिंग पाठवत आहे." : "⚠️ Server unavailable — sending via WhatsApp.");
    }

    // 2. Open WhatsApp (always happens)
    const msg =
      `नमस्कार Jay Bhole Earthmovers!%0A` +
      `Name: ${form.name}%0A` +
      `Phone: ${form.phone}%0A` +
      `Service: ${form.service}%0A` +
      `Village: ${form.village || "N/A"}%0A` +
      `Date: ${form.date || "N/A"}%0A` +
      `Message: ${form.message || "N/A"}`;
    window.open(`https://wa.me/${WA}?text=${msg}`, "_blank");

    setSent(true);
    setSubmitting(false);
    setTimeout(() => { setSent(false); setApiError(""); }, 6000);
    setForm({ name:"", phone:"", service:"", date:"", message:"", village:"" });
  };

  return (
    <div style={s.root}>
      <style>{`
        @keyframes pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.05)}}
        @keyframes glow{0%,100%{text-shadow:0 0 20px #FF6B0080}50%{text-shadow:0 0 50px #FF6B00}}
        @keyframes fadeUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
        *{margin:0;padding:0;box-sizing:border-box;}
        input::placeholder,textarea::placeholder{color:#555;}
        select option{background:#0D0D0D;color:#F5F0E8;}
        textarea{resize:vertical;min-height:90px;}
        .card-hover:hover{border-color:#FF6B00 !important;transform:translateY(-4px);}
        @media(max-width:600px){
          nav ul{display:none !important;}
          .stats-grid{grid-template-columns:repeat(2,1fr) !important;}
        }
      `}</style>

      {/* ── LANDING PAGE ─────────────────────────────────────────────────────── */}
      {showLanding && (
        <div style={{ ...s.landing, opacity: fadeOut ? 0 : 1 }}>
          <div style={{ position:"absolute", inset:0, backgroundImage:"repeating-linear-gradient(45deg,#FF6B0006 0,#FF6B0006 1px,transparent 1px,transparent 60px)", pointerEvents:"none" }} />
          <div style={{ position:"absolute", top:0, left:0, right:0, height:"3px", background:"linear-gradient(90deg,transparent,#FF6B00,transparent)" }} />

          <div style={{ width:"130px", height:"130px", borderRadius:"50%", border:"3px solid #FF6B00", display:"flex", alignItems:"center", justifyContent:"center", marginBottom:"20px", animation:"pulse 2s infinite", position:"relative" }}>
            <div style={{ position:"absolute", inset:"10px", borderRadius:"50%", border:"1px solid #FF6B0040" }} />
            <span style={{ fontSize:"56px", animation:"glow 2.5s infinite", display:"block", lineHeight:1 }}>🚩</span>
          </div>

          <div style={{ fontFamily:"'Noto Sans Devanagari',sans-serif", fontSize:"clamp(28px,6vw,52px)", fontWeight:700, color:"#FF6B00", letterSpacing:"4px", marginBottom:"6px", animation:"glow 2.5s infinite" }}>
            जय श्री राम
          </div>
          <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:"14px", color:"#B0A090", letterSpacing:"3px", marginBottom:"28px" }}>॥ JAY SHREE RAM ॥</div>

          <div style={{ display:"flex", alignItems:"center", gap:"12px", marginBottom:"24px" }}>
            <div style={{ width:"50px", height:"1px", background:"#FF6B0050" }} />
            <span style={{ fontSize:"18px" }}>🚩</span>
            <div style={{ width:"50px", height:"1px", background:"#FF6B0050" }} />
          </div>

          <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:"clamp(22px,4vw,36px)", letterSpacing:"3px", color:"#F5F0E8", marginBottom:"4px" }}>
            <span style={s.orange}>JAY BHOLE</span> EARTHMOVERS
          </div>
          <div style={{ fontFamily:"'Noto Sans Devanagari',sans-serif", fontSize:"16px", color:"#B0A090", marginBottom:"8px" }}>जय भोले अर्थमूव्हर्स व ट्रॅक्टर सेवा</div>
          <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:"13px", fontWeight:600, letterSpacing:"3px", color:"#777", marginBottom:"36px" }}>📍 CHALISGAON, JALGAON, MAHARASHTRA</div>

          <button
            style={{ background:"#FF6B00", color:"#0D0D0D", fontFamily:"'Bebas Neue',sans-serif", fontSize:"18px", letterSpacing:"3px", padding:"16px 48px", border:"none", cursor:"pointer", clipPath:"polygon(10px 0%,100% 0%,calc(100% - 10px) 100%,0% 100%)" }}
            onClick={enterSite}
          >
            ENTER WEBSITE · वेबसाइटवर जा
          </button>

          <div style={{ position:"absolute", bottom:0, left:0, right:0, height:"3px", background:"linear-gradient(90deg,transparent,#FF6B00,transparent)" }} />
          <div style={{ position:"absolute", bottom:"20px", fontFamily:"'Barlow Condensed',sans-serif", fontSize:"11px", letterSpacing:"2px", color:"#444" }}>THRESHING · EARTHMOVING · TRACTOR SERVICES</div>
        </div>
      )}

      {/* ── MAIN SITE ─────────────────────────────────────────────────────────── */}
      {!showLanding && (
        <>
          {/* NAV */}
          <nav style={s.nav}>
            <div style={s.navBrand} onClick={() => scrollTo("home")}>🚩 JAY BHOLE</div>
            <ul style={{ display:"flex", gap:"18px", listStyle:"none" }}>
              {[["home", mr?"मुखपृष्ठ":"Home"],["services", mr?"सेवा":"Services"],["booking", mr?"बुकिंग":"Book"],["contact", mr?"संपर्क":"Contact"]].map(([id,label]) => (
                <li key={id}><span style={s.navLink} onClick={() => scrollTo(id)}>{label}</span></li>
              ))}
            </ul>
            <div style={{ display:"flex", gap:"6px" }}>
              <button onClick={() => setLang("mr")} style={{ background: mr?"#FF6B00":"transparent", color: mr?"#0D0D0D":"#FF6B00", border:"1px solid #FF6B00", fontFamily:"'Noto Sans Devanagari',sans-serif", fontSize:"12px", fontWeight:700, padding:"5px 10px", cursor:"pointer" }}>मराठी</button>
              <button onClick={() => setLang("en")} style={{ background: !mr?"#FF6B00":"transparent", color: !mr?"#0D0D0D":"#FF6B00", border:"1px solid #FF6B00", fontFamily:"'Barlow Condensed',sans-serif", fontSize:"12px", fontWeight:700, letterSpacing:"1px", padding:"5px 10px", cursor:"pointer" }}>EN</button>
            </div>
          </nav>

          {/* HERO */}
          <section id="home" style={s.hero}>
            <div style={{ position:"absolute", inset:0, backgroundImage:"repeating-linear-gradient(45deg,#FF6B0007 0,#FF6B0007 1px,transparent 1px,transparent 55px)", pointerEvents:"none" }} />
            <div style={{ display:"inline-flex", alignItems:"center", gap:"8px", background:"#1A0800", border:"1px solid #FF6B0050", padding:"5px 14px", width:"fit-content", marginBottom:"16px" }}>
              <span style={{ fontSize:"14px" }}>🚩</span>
              <span style={{ fontFamily:"'Noto Sans Devanagari',sans-serif", fontSize:"14px", fontWeight:700, color:"#FF6B00", letterSpacing:"2px" }}>जय श्री राम</span>
            </div>
            <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:"12px", fontWeight:600, letterSpacing:"4px", textTransform:"uppercase", color:"#FF6B00", marginBottom:"12px", display:"flex", alignItems:"center", gap:"10px" }}>
              <span style={{ display:"inline-block", width:"32px", height:"2px", background:"#FF6B00" }} />
              {mr ? "चाळीसगाव, महाराष्ट्र · विश्वसनीय शेत सेवा" : "Chalisgaon, Maharashtra · Trusted Farm Services"}
            </div>
            <h1 style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:"clamp(48px,8vw,96px)", lineHeight:0.88, letterSpacing:"2px", color:"#F5F0E8", marginBottom:"10px" }}>
              <span style={s.orange}>JAY BHOLE</span><br />EARTHMOVERS
            </h1>
            {mr && <div style={{ fontFamily:"'Noto Sans Devanagari',sans-serif", fontSize:"22px", fontWeight:600, color:"#FF6B0090", marginBottom:"10px" }}>जय भोले अर्थमूव्हर्स व ट्रॅक्टर सेवा</div>}
            <p style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:"18px", color:"#B0A090", marginBottom:"8px" }}>Threshing · Earthmoving · Tractor Services</p>
            {mr && <p style={{ fontFamily:"'Noto Sans Devanagari',sans-serif", fontSize:"14px", color:"#666", marginBottom:"28px", lineHeight:1.8, maxWidth:"480px" }}>मळणी · मातीकाम · ट्रॅक्टर सेवा | चाळीसगाव व परिसरातील शेतकऱ्यांसाठी विश्वसनीय सेवा</p>}
            {!mr && <p style={{ height:"28px", marginBottom:"28px" }} />}
            <div style={{ display:"flex", gap:"14px", flexWrap:"wrap" }}>
              <button style={s.btnPrimary} onClick={() => scrollTo("booking")}>{mr ? "सेवा बुक करा" : "Book a Service"}</button>
              <button style={s.btnOutline} onClick={() => scrollTo("services")}>{mr ? "आमच्या सेवा" : "Our Services"}</button>
            </div>
            <div style={{ position:"absolute", right:"5%", bottom:"60px", background:"#FF6B00", padding:"16px 20px", textAlign:"center" }}>
              <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:"36px", color:"#0D0D0D", lineHeight:1 }}>10+</div>
              <div style={{ fontFamily:"'Noto Sans Devanagari',sans-serif", fontSize:"10px", fontWeight:600, color:"#3A1A00" }}>{mr?"वर्षांचा अनुभव":"Years of Trust"}</div>
            </div>
          </section>

          {/* STATS */}
          <div className="stats-grid" style={{ background:"#FF6B00", padding:"28px 5%", display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:"12px" }}>
            {STATS.map(st => (
              <div key={st.value} style={{ textAlign:"center" }}>
                <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:"38px", color:"#0D0D0D", lineHeight:1 }}>{st.value}</div>
                <div style={{ fontFamily:"'Noto Sans Devanagari',sans-serif", fontSize:"11px", fontWeight:700, color:"#3A1A00" }}>{mr?st.mr:st.en}</div>
              </div>
            ))}
          </div>

          {/* SERVICES */}
          <section id="services" style={{ padding:"68px 5%", background:"#0D0D0D" }}>
            <div style={s.sectionTitle}>{mr ? <><span>आमच्या </span><span style={s.orange}>सेवा</span></> : <>OUR <span style={s.orange}>SERVICES</span></>}</div>
            <p style={{ fontFamily:"'Noto Sans Devanagari',sans-serif", fontSize:"14px", color:"#B0A090", marginBottom:"40px" }}>
              {mr ? "आधुनिक यंत्रसामग्री · विश्वसनीय टीम · वेळेवर सेवा" : "Modern machinery · Reliable team · On-time delivery"}
            </p>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))", gap:"20px" }}>
              {SERVICES_DATA.map((svc, i) => (
                <div key={i} className="card-hover" style={{ ...s.card, animationDelay:`${i*0.15}s` }}>
                  <div style={{ position:"absolute", top:0, left:0, width:"4px", height:"100%", background:"#FF6B00" }} />
                  <div style={{ fontSize:"28px", marginBottom:"12px" }}>{svc.icon}</div>
                  <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:"22px", letterSpacing:"1.5px", color:"#FF6B00", marginBottom:"4px" }}>{mr?svc.mr:svc.en}</div>
                  {mr && <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:"11px", color:"#555", marginBottom:"8px" }}>{svc.en}</div>}
                  <p style={{ fontFamily:"'Noto Sans Devanagari',sans-serif", fontSize:"13px", color:"#B0A090", lineHeight:1.7, marginBottom:"14px" }}>{mr?svc.descMr:svc.descEn}</p>
                  <div>{svc.tags.map(t => <span key={t} style={s.tag}>{t}</span>)}</div>
                </div>
              ))}
            </div>
          </section>

          {/* BOOKING */}
          <section id="booking" style={{ padding:"68px 5%", background:"#111" }}>
            <div style={s.sectionTitle}>{mr ? <><span>सेवा </span><span style={s.orange}>बुक करा</span></> : <>BOOK A <span style={s.orange}>SERVICE</span></>}</div>
            <p style={{ fontFamily:"'Noto Sans Devanagari',sans-serif", fontSize:"14px", color:"#B0A090", marginBottom:"36px" }}>
              {mr ? "खालील माहिती भरा — काही मिनिटांत WhatsApp वर संपर्क करू" : "Fill details — we'll contact you via WhatsApp in minutes"}
            </p>
            <div style={{ maxWidth:"560px", background:"#0D0D0D", border:"1px solid #2A2A2A", padding:"32px", position:"relative" }}>
              <div style={{ position:"absolute", top:0, left:"32px", width:"50px", height:"3px", background:"#FF6B00" }} />

              {sent && (
                <div style={{ background:"#0D2A10", border:"1px solid #25D366", color:"#25D366", padding:"12px", marginBottom:"14px", fontFamily:"'Noto Sans Devanagari',sans-serif", fontSize:"14px" }}>
                  ✅ {mr ? "बुकिंग जतन केली आणि WhatsApp वर पाठवली!" : "Booking saved & sent on WhatsApp!"}
                </div>
              )}
              {apiError && (
                <div style={{ background:"#2A1800", border:"1px solid #FF6B00", color:"#FF6B00", padding:"10px", marginBottom:"14px", fontFamily:"'Noto Sans Devanagari',sans-serif", fontSize:"13px" }}>
                  {apiError}
                </div>
              )}

              <label style={s.label}>{mr?"तुमचे नाव *":"Your Name *"}</label>
              <input style={s.input} placeholder={mr?"उदा. रमेश पाटील":"e.g. Ramesh Patil"} value={form.name} onChange={e=>setForm({...form,name:e.target.value})} />

              <label style={s.label}>{mr?"मोबाईल नंबर *":"Phone Number *"}</label>
              <input style={s.input} type="tel" placeholder="9876543210" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} />

              <label style={s.label}>{mr?"सेवा निवडा *":"Service *"}</label>
              <select style={{ ...s.input, appearance:"none" }} value={form.service} onChange={e=>setForm({...form,service:e.target.value})}>
                <option value="">{mr?"-- सेवा निवडा --":"-- Select Service --"}</option>
                <option>गहू मळणी / Wheat Threshing</option>
                <option>मका मळणी / Maize Threshing</option>
                <option>ज्वारी मळणी / Jawar Threshing</option>
                <option>बाजरी मळणी / Bajra Threshing</option>
                <option>हरभरा मळणी / Chana Threshing</option>
                <option>सोयाबीन मळणी / Soybean Threshing</option>
                <option>मातीकाम / Earthmoving</option>
                <option>जमीन समतल / Land Leveling</option>
                <option>नांगरणी / Plowing</option>
                <option>रोटाव्हेटर / Rotavation</option>
                <option>इतर / Other</option>
              </select>

              <label style={s.label}>{mr?"गाव / Village":"Village"}</label>
              <input style={s.input} placeholder={mr?"उदा. चाळीसगाव":"e.g. Chalisgaon"} value={form.village} onChange={e=>setForm({...form,village:e.target.value})} />

              <label style={s.label}>{mr?"तारीख":"Preferred Date"}</label>
              <input style={s.input} type="date" value={form.date} onChange={e=>setForm({...form,date:e.target.value})} />

              <label style={s.label}>{mr?"संदेश":"Message"}</label>
              <textarea style={{ ...s.input, minHeight:"80px", resize:"vertical" }} placeholder={mr?"जमिनीचा आकार, इतर माहिती...":"Land size, requirements..."} value={form.message} onChange={e=>setForm({...form,message:e.target.value})} />

              <button
                style={{ ...s.btnPrimary, width:"100%", padding:"14px", fontSize:"15px", opacity: submitting ? 0.7 : 1 }}
                onClick={submit}
                disabled={submitting}
              >
                {submitting ? "⏳ " + (mr?"पाठवत आहे...":"Sending...") : `📲 ${mr?"WhatsApp वर बुकिंग पाठवा":"Send Booking on WhatsApp"}`}
              </button>

              <p style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:"11px", color:"#555", marginTop:"10px", letterSpacing:"1px", textAlign:"center" }}>
                {mr ? "बुकिंग डेटाबेसमध्ये जतन होते आणि WhatsApp वर पाठवली जाते" : "Booking is saved to database & sent via WhatsApp"}
              </p>
            </div>
          </section>

          {/* CONTACT */}
          <section id="contact" style={{ padding:"68px 5%", background:"#0D0D0D" }}>
            <div style={s.sectionTitle}>{mr ? <><span>संपर्क </span><span style={s.orange}>करा</span></> : <>CONTACT <span style={s.orange}>US</span></>}</div>
            <p style={{ fontFamily:"'Noto Sans Devanagari',sans-serif", fontSize:"14px", color:"#B0A090", marginBottom:"36px" }}>{mr?"आम्ही नेहमी तुमच्या सेवेसाठी तयार आहोत":"We are always ready to serve you"}</p>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(190px,1fr))", gap:"16px", marginBottom:"36px" }}>
              {[
                { icon:"📱", labelMr:"व्हाट्सअ‍ॅप / कॉल", labelEn:"WhatsApp / Call", valMr:PHONE_DISPLAY, valEn:PHONE_DISPLAY },
                { icon:"📍", labelMr:"पत्ता", labelEn:"Location", valMr:"चाळीसगाव, जळगाव जिल्हा, महाराष्ट्र", valEn:"Chalisgaon, Jalgaon, Maharashtra" },
                { icon:"🕐", labelMr:"वेळ", labelEn:"Hours", valMr:"मळणी हंगामात २४/७ उपलब्ध", valEn:"Available 24/7 in harvest season" },
              ].map(c => (
                <div key={c.icon} style={{ background:"#111", border:"1px solid #FF6B0030", borderLeft:"4px solid #FF6B00", padding:"20px" }}>
                  <div style={{ fontSize:"22px", marginBottom:"8px" }}>{c.icon}</div>
                  <div style={{ fontFamily:"'Noto Sans Devanagari',sans-serif", fontSize:"11px", fontWeight:600, letterSpacing:"1px", color:"#FF6B00", marginBottom:"6px" }}>{mr?c.labelMr:c.labelEn}</div>
                  <div style={{ fontFamily:"'Noto Sans Devanagari',sans-serif", fontSize:"13px", color:"#F5F0E8" }}>{mr?c.valMr:c.valEn}</div>
                </div>
              ))}
            </div>
            <a href={`https://wa.me/${WA}`} target="_blank" rel="noreferrer" style={s.waBtn}>
              <span style={{ fontSize:"20px" }}>💬</span>
              {mr?"WhatsApp वर संपर्क करा":"Chat With Us on WhatsApp"}
            </a>
          </section>

          {/* FOOTER */}
          <footer style={{ background:"#080808", borderTop:"2px solid #FF6B00", padding:"28px 5%", display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:"14px" }}>
            <div>
              <div style={{ display:"flex", alignItems:"center", gap:"8px", marginBottom:"4px" }}>
                <span style={{ fontSize:"16px" }}>🚩</span>
                <span style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:"20px", color:"#FF6B00", letterSpacing:"2px" }}>JAY BHOLE EARTHMOVERS</span>
              </div>
              <div style={{ fontFamily:"'Noto Sans Devanagari',sans-serif", fontSize:"12px", color:"#B0A090" }}>जय भोले अर्थमूव्हर्स · चाळीसगाव, महाराष्ट्र</div>
              <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:"11px", color:"#555", marginTop:"4px", letterSpacing:"1px" }}>📱 {PHONE_DISPLAY}</div>
            </div>
            <div style={{ textAlign:"right" }}>
              <div style={{ fontFamily:"'Barlow',sans-serif", fontSize:"12px", color:"#555" }}>© 2026 Jay Bhole Earthmovers</div>
              <div style={{ fontFamily:"'Noto Sans Devanagari',sans-serif", fontSize:"13px", color:"#FF6B0070", marginTop:"4px" }}>🙏 जय श्री राम · जय भोले नाथ</div>
            </div>
          </footer>
        </>
      )}
    </div>
  );
}
