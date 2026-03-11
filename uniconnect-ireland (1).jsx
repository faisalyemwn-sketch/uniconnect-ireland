import { useState } from "react";

const IRISH_UNIVERSITIES = [
  { name: "Trinity College Dublin", shortName: "TCD", domain: "@tcd.ie" },
  { name: "University College Dublin", shortName: "UCD", domain: "@ucdconnect.ie" },
  { name: "University of Galway", shortName: "UoG", domain: "@universityofgalway.ie" },
  { name: "University College Cork", shortName: "UCC", domain: "@umail.ucc.ie" },
  { name: "Dublin City University", shortName: "DCU", domain: "@mail.dcu.ie" },
  { name: "University of Limerick", shortName: "UL", domain: "@studentmail.ul.ie" },
  { name: "Maynooth University", shortName: "MU", domain: "@mumail.ie" },
  { name: "TU Dublin", shortName: "TUD", domain: "@mytudublin.ie" },
  { name: "South East Technological University", shortName: "SETU", domain: "@setu.ie" },
  { name: "Munster Technological University", shortName: "MTU", domain: "@mycit.ie" },
  { name: "Munster Technological University", shortName: "MTU2", domain: "@mtu.ie" },
  { name: "Atlantic Technological University", shortName: "ATU", domain: "@atu.ie" },
  { name: "TU of the Shannon", shortName: "TUS", domain: "@student.tus.ie" },
  { name: "National College of Ireland", shortName: "NCI", domain: "@student.ncirl.ie" },
  { name: "Royal College of Surgeons", shortName: "RCSI", domain: "@pcs.rcsi.ie" },
  { name: "Mary Immaculate College", shortName: "MIC", domain: "@mic.ul.ie" },
  { name: "IADT Dun Laoghaire", shortName: "IADT", domain: "@student.iadt.ie" },
  { name: "Dundalk IT", shortName: "DkIT", domain: "@student.dkit.ie" },
  { name: "NCAD", shortName: "NCAD", domain: "@student.ncad.ie" },
  { name: "St. Angela's College", shortName: "SAC", domain: "@stangelas.ie" },
  { name: "Dublin Business School", shortName: "DBS", domain: "@mydbs.ie" },
  { name: "Griffith College", shortName: "GC", domain: "@student.griffith.ie" },
];

const validateStudentEmail = (email) => {
  const lower = email.toLowerCase().trim();
  return IRISH_UNIVERSITIES.find(u => lower.endsWith(u.domain)) || null;
};

const ALL_PROFILES = [
  { id: 1, name: "Aoife", age: 21, course: "Psychology", year: "3rd Year", university: "TU Dublin", interests: ["Hiking", "Photography", "Film Club"], bio: "Love exploring Dublin's hidden gems. Looking for someone to explore with ☕", avatar: "A", color: "#f97316", mode: "dating", gender: "Woman", language: "English", photos: ["A"] },
  { id: 2, name: "Ciarán", age: 22, course: "Computer Science", year: "4th Year", university: "UCD", interests: ["Gaming", "Music", "Coding"], bio: "Final year CS student. Need a study buddy for finals — or just someone to suffer with 😅", avatar: "C", color: "#0891b2", mode: "study", gender: "Man", language: "English", photos: ["C"] },
  { id: 3, name: "Siobhán", age: 20, course: "Business", year: "2nd Year", university: "DCU", interests: ["Running", "Cooking", "Finance"], bio: "Future entrepreneur. Currently surviving on coffee and lectures ☕", avatar: "S", color: "#dc2626", mode: "dating", gender: "Woman", language: "Irish", photos: ["S"] },
  { id: 4, name: "Tadhg", age: 23, course: "Law", year: "Postgrad", university: "Trinity", interests: ["Rugby", "Debating", "Travel"], bio: "New to Dublin — looking to build a solid friend group. Pub quizzes anyone? 🍺", avatar: "T", color: "#059669", mode: "friendship", gender: "Man", language: "English", photos: ["T"] },
  { id: 5, name: "Priya", age: 21, course: "Pharmacy", year: "3rd Year", university: "UCC", interests: ["Yoga", "Reading", "Societies"], bio: "International student from India 🇮🇳 Always looking for new friends!", avatar: "P", color: "#8b5cf6", mode: "friendship", gender: "Woman", language: "Hindi", photos: ["P"] },
  { id: 6, name: "Luca", age: 24, course: "Architecture", year: "4th Year", university: "UCD", interests: ["Design", "Football", "Travel"], bio: "Italian student abroad 🇮🇹 loving Dublin life. Always up for an espresso!", avatar: "L", color: "#7c3aed", mode: "dating", gender: "Man", language: "Italian", photos: ["L"] },
  { id: 7, name: "Sara", age: 22, course: "Nursing", year: "3rd Year", university: "UCC", interests: ["Pilates", "Cooking", "Music"], bio: "Spanish student who loves to cook and meet new people 🇪🇸", avatar: "S", color: "#e11d48", mode: "friendship", gender: "Woman", language: "Spanish", photos: ["S"] },
];

const SOCIETIES = [
  { id: 1, name: "Photography Society", members: 142, event: "Golden Hour Walk – Sat 5pm", university: "TU Dublin", icon: "📸" },
  { id: 2, name: "Debate Club", members: 89, event: "Open Debate Night – Wed 7pm", university: "Trinity", icon: "🎙️" },
  { id: 3, name: "International Students Society", members: 320, event: "Culture Fest – Fri 6pm", university: "UCD", icon: "🌍" },
  { id: 4, name: "Coding Society", members: 210, event: "Hackathon – Next Saturday", university: "DCU", icon: "💻" },
];

const TABS = ["Discover", "Matches", "Societies", "Profile"];

// ─── Register Screen ──────────────────────────────────────────────────────────
function RegisterScreen({ onVerified }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState(null);
  const [detectedUni, setDetectedUni] = useState(null);
  const [sent, setSent] = useState(false);

  const handleChange = (val) => {
    setEmail(val); setStatus(null); setDetectedUni(null);
    if (val.includes("@")) {
      const match = validateStudentEmail(val);
      if (match) { setDetectedUni(match); setStatus("valid"); }
      else if (val.includes(".")) setStatus("invalid");
    }
  };

  if (sent) return (
    <div style={{ height:"100%", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:32, textAlign:"center" }}>
      <div style={{ fontSize:56, marginBottom:20 }}>📬</div>
      <div style={{ fontFamily:"'Playfair Display',serif", color:"#fff", fontSize:22, fontWeight:700, marginBottom:10 }}>Check your inbox!</div>
      <div style={{ color:"#666", fontSize:14, lineHeight:1.6, marginBottom:32 }}>Verification link sent to<br /><span style={{ color:"#f97316" }}>{email}</span></div>
      <button onClick={onVerified} style={{ background:"linear-gradient(135deg,#f97316,#38bdf8)", color:"#fff", border:"none", borderRadius:16, padding:"14px 40px", fontSize:15, fontWeight:600, cursor:"pointer", boxShadow:"0 8px 24px rgba(249,115,22,0.35)" }}>Enter UniConnect</button>
    </div>
  );

  return (
    <div style={{ height:"100%", display:"flex", flexDirection:"column", padding:"28px 24px", justifyContent:"center", overflowY:"auto" }}>
      <div style={{ fontFamily:"'Playfair Display',serif", fontSize:34, fontWeight:900, background:"linear-gradient(135deg,#f97316,#38bdf8)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", marginBottom:4 }}>UniConnect</div>
      <div style={{ color:"#555", fontSize:13, marginBottom:32, fontFamily:"'DM Sans',sans-serif" }}>Ireland's verified student community 🎓</div>
      <div style={{ color:"#777", fontSize:13, marginBottom:8, fontFamily:"'DM Sans',sans-serif" }}>Enter your student email</div>
      <input style={{ background:"#1a1a22", border:`1px solid ${status==="valid"?"#22c55e":status==="invalid"?"#ef4444":"rgba(255,255,255,0.1)"}`, borderRadius:14, padding:"14px 16px", color:"#fff", fontSize:14, outline:"none", fontFamily:"'DM Sans',sans-serif" }}
        placeholder="e.g. you@mytudublin.ie" value={email} onChange={e => handleChange(e.target.value)} />
      {status==="valid" && detectedUni && (
        <div style={{ display:"flex", alignItems:"center", gap:8, marginTop:10, background:"rgba(34,197,94,0.1)", border:"1px solid rgba(34,197,94,0.2)", borderRadius:10, padding:"10px 14px" }}>
          <span>✅</span><span style={{ color:"#86efac", fontSize:13 }}><strong>{detectedUni.name}</strong> recognised!</span>
        </div>
      )}
      {status==="invalid" && (
        <div style={{ display:"flex", alignItems:"center", gap:8, marginTop:10, background:"rgba(239,68,68,0.1)", border:"1px solid rgba(239,68,68,0.2)", borderRadius:10, padding:"10px 14px" }}>
          <span>❌</span><span style={{ color:"#fca5a5", fontSize:13 }}>Not a recognised Irish college email</span>
        </div>
      )}
      <div style={{ marginTop:18, marginBottom:18 }}>
        <div style={{ color:"#444", fontSize:11, marginBottom:8 }}>Supported colleges:</div>
        <div style={{ display:"flex", flexWrap:"wrap", gap:5 }}>
          {IRISH_UNIVERSITIES.filter((u,i,a)=>a.findIndex(x=>x.shortName===u.shortName)===i).map(u => (
            <span key={u.shortName} style={{ background:"#1a1a22", border:"1px solid rgba(255,255,255,0.07)", borderRadius:8, padding:"3px 9px", color:"#555", fontSize:11 }}>{u.shortName}</span>
          ))}
        </div>
      </div>
      <button onClick={() => status==="valid" ? setSent(true) : null}
        style={{ background:status==="valid"?"linear-gradient(135deg,#f97316,#38bdf8)":"#1a1a22", color:status==="valid"?"#fff":"#333", border:"none", borderRadius:16, padding:15, fontSize:15, fontWeight:600, cursor:status==="valid"?"pointer":"not-allowed", marginBottom:10, transition:"all 0.2s" }}>
        Send Verification Email
      </button>
      <button onClick={onVerified} style={{ background:"none", border:"1px solid rgba(255,255,255,0.07)", color:"#444", fontSize:12, padding:10, borderRadius:12, cursor:"pointer" }}>Demo: Skip verification →</button>
    </div>
  );
}

// ─── Premium Paywall ──────────────────────────────────────────────────────────
function PremiumPaywall({ onClose, feature }) {
  return (
    <div style={{ position:"absolute", inset:0, background:"rgba(0,0,0,0.92)", zIndex:300, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:32, backdropFilter:"blur(12px)" }}>
      <div style={{ fontSize:48, marginBottom:16 }}>👑</div>
      <div style={{ fontFamily:"'Playfair Display',serif", fontSize:24, fontWeight:900, color:"#fff", marginBottom:8, textAlign:"center" }}>UniConnect Premium</div>
      <div style={{ color:"#888", fontSize:14, marginBottom:28, textAlign:"center", lineHeight:1.6 }}>{feature}</div>
      <div style={{ background:"#1a1a22", border:"1px solid rgba(249,115,22,0.2)", borderRadius:18, padding:20, width:"100%", marginBottom:16 }}>
        {["See who liked you", "Unlimited likes", "Advanced filters", "Profile boost", "Undo last swipe"].map(f => (
          <div key={f} style={{ display:"flex", alignItems:"center", gap:10, padding:"8px 0", borderBottom:"1px solid rgba(255,255,255,0.04)" }}>
            <span style={{ color:"#f97316", fontSize:14 }}>✓</span>
            <span style={{ color:"#ccc", fontSize:13 }}>{f}</span>
          </div>
        ))}
      </div>
      <button style={{ background:"linear-gradient(135deg,#f97316,#38bdf8)", color:"#fff", border:"none", borderRadius:16, padding:"14px 0", fontSize:15, fontWeight:700, cursor:"pointer", width:"100%", marginBottom:10, boxShadow:"0 8px 24px rgba(249,115,22,0.4)" }}>
        Get Premium — €4.99/mo
      </button>
      <button onClick={onClose} style={{ background:"none", border:"none", color:"#555", fontSize:13, cursor:"pointer" }}>Maybe later</button>
    </div>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function UniConnectApp() {
  const [registered, setRegistered] = useState(false);
  const [isPremium, setIsPremium] = useState(false);
  const [activeTab, setActiveTab] = useState("Discover");
  const [mode, setMode] = useState("dating");
  const [showFilters, setShowFilters] = useState(false);
  const [showPremium, setShowPremium] = useState(false);
  const [premiumFeature, setPremiumFeature] = useState("");
  const [filters, setFilters] = useState({ gender:"Everyone", language:"Any", college:"Any", ageMin:18, ageMax:35 });
  const [currentIdx, setCurrentIdx] = useState(0);
  // likedBy = profiles who "liked" us (simulated); myLikes = profiles we liked
  const [likedBy] = useState([2, 5]); // Ciarán and Priya already liked us
  const [myLikes, setMyLikes] = useState([]);
  const [matches, setMatches] = useState([]); // mutual likes
  const [swipeDir, setSwipeDir] = useState(null);
  const [showMatchPopup, setShowMatchPopup] = useState(false);
  const [matchedProfile, setMatchedProfile] = useState(null);
  const [joinedSocieties, setJoinedSocieties] = useState([]);
  const [activeChat, setActiveChat] = useState(null);
  const [messages, setMessages] = useState({});
  const [inputMsg, setInputMsg] = useState("");
  const [showProfileDetail, setShowProfileDetail] = useState(null);
  const [swipeStamp, setSwipeStamp] = useState(null); // "LIKE" | "NOPE"

  const uniqueColleges = ["Any", ...Array.from(new Set(ALL_PROFILES.map(p => p.university)))];
  const uniqueLanguages = ["Any", ...Array.from(new Set(ALL_PROFILES.map(p => p.language)))];

  const filteredProfiles = ALL_PROFILES.filter(p => {
    if (filters.gender !== "Everyone" && p.gender !== filters.gender) return false;
    if (filters.language !== "Any" && p.language !== filters.language) return false;
    if (filters.college !== "Any" && p.university !== filters.college) return false;
    if (p.age < filters.ageMin || p.age > filters.ageMax) return false;
    return true;
  });

  const current = filteredProfiles.length > 0 ? filteredProfiles[currentIdx % filteredProfiles.length] : null;

  const handleSwipe = (dir) => {
    if (!current) return;
    setSwipeStamp(dir === "right" ? "LIKE" : "NOPE");
    setSwipeDir(dir);
    setTimeout(() => {
      if (dir === "right") {
        setMyLikes(prev => [...prev, current.id]);
        // It's a match if they already liked us
        if (likedBy.includes(current.id)) {
          setMatchedProfile(current);
          setMatches(prev => [...prev, current]);
          setShowMatchPopup(true);
        }
      }
      setSwipeDir(null);
      setSwipeStamp(null);
      setCurrentIdx(i => i + 1);
    }, 450);
  };

  const openChat = (profile) => {
    // Can only chat if it's a mutual match
    const isMatch = matches.find(m => m.id === profile.id);
    if (!isMatch) {
      setPremiumFeature("Only mutual matches can message each other. Like them back first — or upgrade to see who already likes you!");
      setShowPremium(true);
      return;
    }
    setActiveChat(profile);
    setActiveTab("Matches");
  };

  const unmatch = (profileId) => {
    setMatches(prev => prev.filter(m => m.id !== profileId));
    setActiveChat(null);
  };

  const sendMessage = (profileId) => {
    if (!inputMsg.trim()) return;
    setMessages(prev => ({ ...prev, [profileId]: [...(prev[profileId]||[]), { from:"me", text:inputMsg, time: new Date().toLocaleTimeString([], {hour:"2-digit",minute:"2-digit"}) }] }));
    setInputMsg("");
    setTimeout(() => {
      const replies = ["Hey! 😊", "That's so cool!", "We should grab a coffee sometime!", "Same! 🎉", "Haha yeah totally 😂", "That's great, where abouts?"];
      setMessages(prev => ({ ...prev, [profileId]: [...(prev[profileId]||[]), { from:"them", text:replies[Math.floor(Math.random()*replies.length)], time: new Date().toLocaleTimeString([], {hour:"2-digit",minute:"2-digit"}) }] }));
    }, 900);
  };

  const showPremiumGate = (feature) => { setPremiumFeature(feature); setShowPremium(true); };

  // ── WHO LIKED YOU section for Matches tab
  const whoLikedYou = ALL_PROFILES.filter(p => likedBy.includes(p.id) && !matches.find(m => m.id === p.id));

  if (!registered) return (
    <div style={{ fontFamily:"'Georgia',serif", background:"#0f0f13", minHeight:"100vh", display:"flex", justifyContent:"center", alignItems:"center" }}>
      <style>{css}</style>
      <div className="phone"><RegisterScreen onVerified={() => setRegistered(true)} /></div>
    </div>
  );

  return (
    <div style={{ fontFamily:"'Georgia',serif", background:"#0f0f13", minHeight:"100vh", display:"flex", justifyContent:"center", alignItems:"center" }}>
      <style>{css}</style>
      <div className="phone">

        {/* Premium Paywall Overlay */}
        {showPremium && <PremiumPaywall feature={premiumFeature} onClose={() => setShowPremium(false)} />}

        {/* Filter Panel Overlay */}
        {showFilters && (
          <div style={{ position:"absolute", inset:0, background:"#0f0f13", zIndex:200, display:"flex", flexDirection:"column" }}>
            <div style={{ padding:"16px 20px", display:"flex", alignItems:"center", justifyContent:"space-between", borderBottom:"1px solid rgba(255,255,255,0.06)", flexShrink:0 }}>
              <span style={{ fontFamily:"'Playfair Display',serif", color:"#fff", fontSize:20, fontWeight:700 }}>Discovery Filters</span>
              <button onClick={() => setShowFilters(false)} style={{ background:"none", border:"none", color:"#f97316", fontSize:14, cursor:"pointer", fontWeight:600 }}>Done ✓</button>
            </div>
            <div style={{ flex:1, overflowY:"auto", padding:20 }}>
              {/* Gender */}
              <div style={{ marginBottom:26 }}>
                <div style={sectionLabel}>Show Me</div>
                <div style={{ display:"flex", gap:8 }}>
                  {["Everyone","Man","Woman","Non-binary"].map(g => (
                    <button key={g} onClick={() => setFilters(f=>({...f,gender:g}))}
                      style={{ flex:1, padding:"10px 4px", borderRadius:12, border:`1px solid ${filters.gender===g?"#f97316":"rgba(255,255,255,0.08)"}`, background:filters.gender===g?"rgba(249,115,22,0.15)":"#1a1a22", color:filters.gender===g?"#f97316":"#666", fontSize:11, cursor:"pointer", fontWeight:filters.gender===g?600:400, transition:"all 0.2s" }}>{g}</button>
                  ))}
                </div>
              </div>
              {/* Age */}
              <div style={{ marginBottom:26 }}>
                <div style={sectionLabel}>Age Range <span style={{ color:"#f97316" }}>{filters.ageMin}–{filters.ageMax}</span></div>
                {[["Min","ageMin",18,filters.ageMax-1],["Max","ageMax",filters.ageMin+1,60]].map(([label,key,min,max]) => (
                  <div key={key} style={{ display:"flex", alignItems:"center", gap:10, marginBottom:8 }}>
                    <span style={{ color:"#555", fontSize:12, width:28 }}>{label}</span>
                    <input type="range" min={min} max={max} value={filters[key]} onChange={e=>setFilters(f=>({...f,[key]:Number(e.target.value)}))} style={{ flex:1, accentColor:"#f97316" }} />
                    <span style={{ color:"#f97316", fontSize:13, fontWeight:600, width:24 }}>{filters[key]}</span>
                  </div>
                ))}
              </div>
              {/* Language */}
              <div style={{ marginBottom:26 }}>
                <div style={sectionLabel}>Language</div>
                <div style={{ display:"flex", flexWrap:"wrap", gap:8 }}>
                  {uniqueLanguages.map(lang => (
                    <button key={lang} onClick={() => setFilters(f=>({...f,language:lang}))}
                      style={{ padding:"8px 14px", borderRadius:20, border:`1px solid ${filters.language===lang?"#38bdf8":"rgba(255,255,255,0.08)"}`, background:filters.language===lang?"rgba(56,189,248,0.15)":"#1a1a22", color:filters.language===lang?"#38bdf8":"#666", fontSize:13, cursor:"pointer", fontWeight:filters.language===lang?600:400 }}>{lang}</button>
                  ))}
                </div>
              </div>
              {/* College */}
              <div style={{ marginBottom:26 }}>
                <div style={sectionLabel}>College</div>
                <div style={{ display:"flex", flexDirection:"column", gap:6 }}>
                  {uniqueColleges.map(col => (
                    <button key={col} onClick={() => setFilters(f=>({...f,college:col}))}
                      style={{ padding:"12px 14px", borderRadius:12, border:`1px solid ${filters.college===col?"#f97316":"rgba(255,255,255,0.06)"}`, background:filters.college===col?"rgba(249,115,22,0.12)":"#1a1a22", color:filters.college===col?"#f97316":"#666", fontSize:13, cursor:"pointer", textAlign:"left", display:"flex", justifyContent:"space-between" }}>
                      {col}{filters.college===col && <span>✓</span>}
                    </button>
                  ))}
                </div>
              </div>
              <button onClick={() => setFilters({gender:"Everyone",language:"Any",college:"Any",ageMin:18,ageMax:35})}
                style={{ width:"100%", padding:13, borderRadius:14, background:"#1a1a22", border:"1px solid rgba(255,255,255,0.08)", color:"#666", fontSize:14, cursor:"pointer", marginBottom:8 }}>Reset All Filters</button>
              <div style={{ textAlign:"center", color:"#555", fontSize:12, marginTop:8 }}>{filteredProfiles.length} profiles match your filters</div>
            </div>
          </div>
        )}

        {/* Profile Detail Overlay */}
        {showProfileDetail && (
          <div style={{ position:"absolute", inset:0, background:"#0f0f13", zIndex:150, display:"flex", flexDirection:"column", overflowY:"auto" }}>
            <div style={{ position:"relative", height:380, background:`linear-gradient(145deg,${showProfileDetail.color}44,#0f0f13)`, flexShrink:0, display:"flex", alignItems:"center", justifyContent:"center" }}>
              <div style={{ fontSize:120, fontFamily:"'Playfair Display',serif", color:"rgba(255,255,255,0.12)", fontWeight:900 }}>{showProfileDetail.avatar}</div>
              <button onClick={() => setShowProfileDetail(null)} style={{ position:"absolute", top:16, left:16, background:"rgba(0,0,0,0.5)", border:"none", color:"#fff", borderRadius:20, padding:"6px 14px", cursor:"pointer", fontSize:13 }}>← Back</button>
              <div style={{ position:"absolute", bottom:0, left:0, right:0, padding:24, background:"linear-gradient(transparent,rgba(0,0,0,0.95))" }}>
                <div style={{ fontFamily:"'Playfair Display',serif", fontSize:28, fontWeight:700, color:"#fff", display:"flex", alignItems:"center", gap:10 }}>
                  {showProfileDetail.name}, {showProfileDetail.age}
                  <span style={{ background:"linear-gradient(135deg,#f97316,#38bdf8)", color:"white", fontSize:10, padding:"3px 8px", borderRadius:10, fontFamily:"'DM Sans',sans-serif" }}>✓ Verified</span>
                </div>
                <div style={{ color:"rgba(255,255,255,0.6)", fontSize:14, marginTop:4 }}>{showProfileDetail.course} · {showProfileDetail.year} · {showProfileDetail.university}</div>
              </div>
            </div>
            <div style={{ padding:20, flex:1 }}>
              <div style={{ background:"#1a1a22", borderRadius:16, padding:16, marginBottom:14 }}>
                <div style={{ color:"#888", fontSize:11, fontWeight:600, textTransform:"uppercase", letterSpacing:1, marginBottom:8 }}>About</div>
                <div style={{ color:"#ddd", fontSize:14, lineHeight:1.6 }}>{showProfileDetail.bio}</div>
              </div>
              <div style={{ display:"flex", gap:8, marginBottom:14 }}>
                {[["👤",showProfileDetail.gender],["🗣️",showProfileDetail.language],["📍",showProfileDetail.university]].map(([icon,val]) => (
                  <div key={val} style={{ flex:1, background:"#1a1a22", borderRadius:12, padding:"10px 8px", textAlign:"center", border:"1px solid rgba(255,255,255,0.06)" }}>
                    <div style={{ fontSize:18, marginBottom:4 }}>{icon}</div>
                    <div style={{ color:"#aaa", fontSize:11 }}>{val}</div>
                  </div>
                ))}
              </div>
              <div style={{ background:"#1a1a22", borderRadius:16, padding:16, marginBottom:20 }}>
                <div style={{ color:"#888", fontSize:11, fontWeight:600, textTransform:"uppercase", letterSpacing:1, marginBottom:10 }}>Interests</div>
                <div style={{ display:"flex", flexWrap:"wrap", gap:8 }}>
                  {showProfileDetail.interests.map(i => <span key={i} style={{ background:"rgba(249,115,22,0.12)", color:"#fb923c", fontSize:13, padding:"6px 12px", borderRadius:20, border:"1px solid rgba(249,115,22,0.2)" }}>{i}</span>)}
                </div>
              </div>
              <div style={{ display:"flex", gap:10 }}>
                <button onClick={() => { setShowProfileDetail(null); handleSwipe("left"); }} style={{ flex:1, padding:14, background:"#1a1a22", border:"2px solid #333", borderRadius:16, color:"#fff", fontSize:20, cursor:"pointer" }}>✕</button>
                <button onClick={() => { setShowProfileDetail(null); handleSwipe("right"); }} style={{ flex:2, padding:14, background:"linear-gradient(135deg,#f97316,#38bdf8)", border:"none", borderRadius:16, color:"#fff", fontSize:16, fontWeight:700, cursor:"pointer", boxShadow:"0 8px 24px rgba(249,115,22,0.4)" }}>♥ Like</button>
              </div>
            </div>
          </div>
        )}

        {/* Status Bar */}
        <div className="status-bar">
          <span style={{ color:"#fff", fontSize:15, fontWeight:500 }}>9:41</span>
          <div style={{ display:"flex", gap:6, alignItems:"center", color:"#fff", fontSize:13 }}><span>●●●</span><span>WiFi</span><span>🔋</span></div>
        </div>

        {/* Header */}
        <div style={{ padding:"6px 16px 12px", display:"flex", alignItems:"center", justifyContent:"space-between", flexShrink:0 }}>
          <span style={{ fontFamily:"'Playfair Display',serif", fontSize:22, fontWeight:900, background:"linear-gradient(135deg,#f97316,#38bdf8)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>UniConnect</span>
          <div style={{ display:"flex", alignItems:"center", gap:6 }}>
            <div style={{ display:"flex", background:"#1a1a22", borderRadius:20, padding:3, gap:2 }}>
              {[["💘","dating"],["🤝","friendship"],["📚","study"]].map(([icon,m]) => (
                <button key={m} onClick={() => setMode(m)} style={{ padding:"5px 8px", borderRadius:17, border:"none", cursor:"pointer", fontSize:11, fontWeight:500, background:mode===m?"linear-gradient(135deg,#f97316,#38bdf8)":"transparent", color:mode===m?"#fff":"#666", transition:"all 0.2s" }}>
                  {icon} {m.charAt(0).toUpperCase()+m.slice(1)}
                </button>
              ))}
            </div>
            <button onClick={() => setShowFilters(true)} style={{ background:"#1a1a22", border:"1px solid rgba(255,255,255,0.1)", borderRadius:10, width:32, height:32, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", fontSize:15 }}>⚙️</button>
          </div>
        </div>

        {/* Content */}
        <div style={{ flex:1, overflow:"hidden", position:"relative" }}>

          {/* ── DISCOVER TAB ── */}
          {activeTab === "Discover" && !activeChat && (
            <>
              {/* Match popup */}
              {showMatchPopup && matchedProfile && (
                <div style={{ position:"absolute", inset:0, background:"rgba(0,0,0,0.93)", zIndex:100, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", backdropFilter:"blur(8px)", padding:32 }}>
                  <div style={{ fontSize:48, marginBottom:8 }}>🎉</div>
                  <div style={{ fontFamily:"'Playfair Display',serif", fontSize:34, fontWeight:900, background:"linear-gradient(135deg,#fb923c,#38bdf8)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", marginBottom:6 }}>It's a Match!</div>
                  <div style={{ color:"rgba(255,255,255,0.55)", fontSize:14, marginBottom:28, textAlign:"center" }}>You and {matchedProfile.name} liked each other 💫</div>
                  <div style={{ display:"flex", gap:8, marginBottom:24 }}>
                    <div style={{ width:80, height:80, borderRadius:"50%", background:"linear-gradient(135deg,#f97316,#38bdf8)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:30, fontFamily:"'Playfair Display',serif", fontWeight:700, color:"#fff", border:"3px solid #0f0f13" }}>F</div>
                    <div style={{ width:80, height:80, borderRadius:"50%", background:matchedProfile.color, display:"flex", alignItems:"center", justifyContent:"center", fontSize:30, fontFamily:"'Playfair Display',serif", fontWeight:700, color:"#fff", border:"3px solid #0f0f13" }}>{matchedProfile.avatar}</div>
                  </div>
                  <div style={{ background:"rgba(249,115,22,0.1)", border:"1px solid rgba(249,115,22,0.2)", borderRadius:12, padding:"10px 16px", marginBottom:24, textAlign:"center" }}>
                    <span>☕</span> <span style={{ color:"#fb923c", fontSize:13 }}>2-for-1 coffee at Campus Café — match reward!</span>
                  </div>
                  <button onClick={() => { setShowMatchPopup(false); setActiveChat(matchedProfile); setActiveTab("Matches"); }}
                    style={{ background:"linear-gradient(135deg,#f97316,#38bdf8)", color:"#fff", border:"none", borderRadius:30, padding:"14px 40px", fontSize:15, fontWeight:600, cursor:"pointer", marginBottom:12, boxShadow:"0 8px 24px rgba(249,115,22,0.4)", width:"100%" }}>
                    Send a Message
                  </button>
                  <button onClick={() => setShowMatchPopup(false)} style={{ background:"none", border:"none", color:"rgba(255,255,255,0.35)", fontSize:14, cursor:"pointer" }}>Keep Swiping</button>
                </div>
              )}

              {/* No profiles */}
              {filteredProfiles.length === 0 && (
                <div style={{ position:"absolute", inset:0, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:14, padding:32, textAlign:"center" }}>
                  <span style={{ fontSize:48 }}>🔍</span>
                  <div style={{ fontFamily:"'Playfair Display',serif", color:"#fff", fontSize:20, fontWeight:700 }}>No profiles found</div>
                  <div style={{ color:"#555", fontSize:14 }}>Try adjusting your filters</div>
                  <button onClick={() => setShowFilters(true)} style={{ background:"linear-gradient(135deg,#f97316,#38bdf8)", border:"none", borderRadius:14, padding:"12px 28px", color:"#fff", fontSize:14, fontWeight:600, cursor:"pointer" }}>Open Filters</button>
                </div>
              )}

              {/* Card stack */}
              {current && filteredProfiles.length > 0 && (
                <div className={`card ${swipeDir==="left"?"swipe-left":swipeDir==="right"?"swipe-right":""}`}>
                  {/* Stamp overlays */}
                  {swipeStamp === "LIKE" && <div style={{ position:"absolute", top:40, left:24, zIndex:10, border:"4px solid #22c55e", borderRadius:12, padding:"6px 14px", transform:"rotate(-15deg)", color:"#22c55e", fontSize:28, fontWeight:900, fontFamily:"'Playfair Display',serif", letterSpacing:2, opacity:0.9 }}>LIKE</div>}
                  {swipeStamp === "NOPE" && <div style={{ position:"absolute", top:40, right:24, zIndex:10, border:"4px solid #ef4444", borderRadius:12, padding:"6px 14px", transform:"rotate(15deg)", color:"#ef4444", fontSize:28, fontWeight:900, fontFamily:"'Playfair Display',serif", letterSpacing:2, opacity:0.9 }}>NOPE</div>}

                  <div style={{ width:"100%", height:"100%", background:`linear-gradient(145deg,${current.color}33,#0f0f13)`, position:"relative", display:"flex", flexDirection:"column", justifyContent:"flex-end" }} onClick={() => setShowProfileDetail(current)}>
                    <div style={{ position:"absolute", inset:0, display:"flex", alignItems:"center", justifyContent:"center", fontSize:110, fontFamily:"'Playfair Display',serif", color:"rgba(255,255,255,0.1)", fontWeight:900, userSelect:"none" }}>{current.avatar}</div>
                    <div style={{ padding:22, background:"linear-gradient(transparent,rgba(0,0,0,0.93))" }}>
                      <div style={{ fontFamily:"'Playfair Display',serif", fontSize:28, fontWeight:700, color:"#fff", display:"flex", alignItems:"center", gap:10, marginBottom:4 }}>
                        {current.name}, {current.age}
                        <span style={{ background:"linear-gradient(135deg,#f97316,#38bdf8)", color:"white", fontSize:10, padding:"3px 8px", borderRadius:10, fontFamily:"'DM Sans',sans-serif" }}>✓ Verified</span>
                      </div>
                      <div style={{ color:"rgba(255,255,255,0.6)", fontSize:13, marginBottom:8 }}>{current.course} · {current.year} · {current.university}</div>
                      <div style={{ color:"rgba(255,255,255,0.82)", fontSize:13, lineHeight:1.5, marginBottom:10 }}>{current.bio}</div>
                      <div style={{ display:"flex", gap:6, flexWrap:"wrap" }}>
                        <span className={`mode-tag ${current.mode}`}>{current.mode==="dating"?"💘 Dating":current.mode==="friendship"?"🤝 Friendship":"📚 Study"}</span>
                        <span style={{ background:"rgba(255,255,255,0.1)", color:"rgba(255,255,255,0.8)", fontSize:11, padding:"3px 10px", borderRadius:12 }}>👤 {current.gender}</span>
                        <span style={{ background:"rgba(255,255,255,0.1)", color:"rgba(255,255,255,0.8)", fontSize:11, padding:"3px 10px", borderRadius:12 }}>🗣️ {current.language}</span>
                        {current.interests.slice(0,2).map(i => <span key={i} style={{ background:"rgba(255,255,255,0.1)", color:"rgba(255,255,255,0.8)", fontSize:11, padding:"3px 10px", borderRadius:12 }}>{i}</span>)}
                      </div>
                      <div style={{ color:"rgba(255,255,255,0.3)", fontSize:11, marginTop:10, textAlign:"center" }}>Tap card to view full profile</div>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}

          {/* ── MATCHES TAB ── */}
          {activeTab === "Matches" && !activeChat && (
            <div style={{ height:"100%", overflowY:"auto", padding:"16px 18px" }}>

              {/* Who liked you */}
              <div style={{ marginBottom:20 }}>
                <div style={{ fontFamily:"'Playfair Display',serif", color:"#fff", fontSize:18, fontWeight:700, marginBottom:12 }}>
                  💛 Likes You <span style={{ color:"#f97316", fontSize:14 }}>({whoLikedYou.length})</span>
                </div>
                {whoLikedYou.length === 0 ? (
                  <div style={{ color:"#444", fontSize:13, textAlign:"center", padding:"16px 0" }}>No new likes yet</div>
                ) : (
                  <div style={{ display:"flex", gap:10 }}>
                    {whoLikedYou.map(p => (
                      <div key={p.id} style={{ position:"relative", cursor:"pointer" }} onClick={() => showPremiumGate(`${p.name} already liked you! Upgrade to see who likes you and message them directly.`)}>
                        {/* Blurred for free users */}
                        <div style={{ width:72, height:72, borderRadius:"50%", background:p.color, display:"flex", alignItems:"center", justifyContent:"center", fontSize:26, fontFamily:"'Playfair Display',serif", fontWeight:700, color:"rgba(255,255,255,0.15)", filter:"blur(6px)", border:"2px solid rgba(249,115,22,0.4)" }}>{p.avatar}</div>
                        <div style={{ position:"absolute", inset:0, display:"flex", alignItems:"center", justifyContent:"center", borderRadius:"50%", background:"rgba(0,0,0,0.3)" }}>
                          <span style={{ fontSize:20 }}>👑</span>
                        </div>
                        <div style={{ position:"absolute", bottom:-4, left:"50%", transform:"translateX(-50%)", background:"linear-gradient(135deg,#f97316,#38bdf8)", borderRadius:8, padding:"2px 6px", fontSize:9, color:"#fff", fontWeight:700, whiteSpace:"nowrap" }}>Premium</div>
                      </div>
                    ))}
                    <div style={{ width:72, height:72, borderRadius:"50%", background:"#1a1a22", border:"2px dashed rgba(249,115,22,0.3)", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", cursor:"pointer" }} onClick={() => showPremiumGate("Upgrade to Premium to see everyone who liked you!")}>
                      <span style={{ fontSize:18 }}>👑</span>
                      <span style={{ color:"#f97316", fontSize:9, fontWeight:600 }}>See All</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Mutual matches */}
              <div>
                <div style={{ fontFamily:"'Playfair Display',serif", color:"#fff", fontSize:18, fontWeight:700, marginBottom:12 }}>
                  💬 Matches <span style={{ color:"#38bdf8", fontSize:14 }}>({matches.length})</span>
                </div>
                {matches.length === 0 ? (
                  <div style={{ display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:"32px 0", gap:10 }}>
                    <span style={{ fontSize:40 }}>💫</span>
                    <div style={{ color:"#444", fontSize:14 }}>No matches yet — start swiping!</div>
                  </div>
                ) : (
                  matches.map(m => {
                    const lastMsg = messages[m.id];
                    const preview = lastMsg ? lastMsg[lastMsg.length-1].text : "Say hi! 👋";
                    return (
                      <div key={m.id} onClick={() => setActiveChat(m)} style={{ background:"#1a1a22", borderRadius:16, padding:"14px 16px", display:"flex", alignItems:"center", gap:14, marginBottom:10, border:"1px solid rgba(255,255,255,0.06)", cursor:"pointer" }}>
                        <div style={{ width:52, height:52, borderRadius:"50%", background:m.color, display:"flex", alignItems:"center", justifyContent:"center", fontSize:20, fontFamily:"'Playfair Display',serif", fontWeight:700, color:"#fff", flexShrink:0 }}>{m.avatar}</div>
                        <div style={{ flex:1, minWidth:0 }}>
                          <div style={{ color:"#fff", fontWeight:500, fontSize:15 }}>{m.name}</div>
                          <div style={{ color:"#555", fontSize:12, marginTop:2, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{preview}</div>
                        </div>
                        <button onClick={e => { e.stopPropagation(); unmatch(m.id); }}
                          style={{ background:"none", border:"1px solid rgba(239,68,68,0.3)", color:"#ef4444", borderRadius:8, padding:"4px 8px", fontSize:11, cursor:"pointer" }}>Unmatch</button>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          )}

          {/* ── CHAT VIEW ── */}
          {activeChat && (
            <div style={{ display:"flex", flexDirection:"column", height:"100%" }}>
              <div style={{ padding:"12px 16px", display:"flex", alignItems:"center", gap:12, borderBottom:"1px solid rgba(255,255,255,0.06)", flexShrink:0, background:"#0f0f13" }}>
                <button onClick={() => setActiveChat(null)} style={{ background:"none", border:"none", color:"#38bdf8", fontSize:20, cursor:"pointer" }}>←</button>
                <div style={{ width:38, height:38, borderRadius:"50%", background:activeChat.color, display:"flex", alignItems:"center", justifyContent:"center", fontSize:16, fontFamily:"'Playfair Display',serif", fontWeight:700, color:"#fff" }}>{activeChat.avatar}</div>
                <div style={{ flex:1 }}>
                  <div style={{ color:"#fff", fontWeight:500, fontSize:15 }}>{activeChat.name}</div>
                  <div style={{ color:"#555", fontSize:11 }}>{activeChat.university} · Active now</div>
                </div>
                <button onClick={() => unmatch(activeChat.id)} style={{ background:"none", border:"1px solid rgba(239,68,68,0.3)", color:"#ef4444", borderRadius:8, padding:"5px 10px", fontSize:11, cursor:"pointer" }}>Unmatch</button>
              </div>
              <div style={{ flex:1, overflowY:"auto", padding:16, display:"flex", flexDirection:"column", gap:10 }}>
                <div style={{ textAlign:"center", color:"#444", fontSize:12, padding:"8px 0" }}>You matched with {activeChat.name}! 🎉</div>
                {(messages[activeChat.id]||[]).map((m,i) => (
                  <div key={i} style={{ display:"flex", flexDirection:"column", alignItems:m.from==="me"?"flex-end":"flex-start", gap:2 }}>
                    <div style={{ maxWidth:"75%", padding:"10px 14px", borderRadius:18, fontSize:14, lineHeight:1.4, background:m.from==="me"?"linear-gradient(135deg,#f97316,#38bdf8)":"#1a1a22", color:m.from==="me"?"#fff":"#e5e7eb", borderBottomRightRadius:m.from==="me"?4:18, borderBottomLeftRadius:m.from==="me"?18:4 }}>{m.text}</div>
                    <div style={{ color:"#333", fontSize:10 }}>{m.time}</div>
                  </div>
                ))}
              </div>
              <div style={{ display:"flex", gap:10, padding:"12px 14px", borderTop:"1px solid rgba(255,255,255,0.06)", flexShrink:0 }}>
                <input style={{ flex:1, background:"#1a1a22", border:"1px solid rgba(255,255,255,0.08)", borderRadius:24, padding:"10px 16px", color:"#fff", fontSize:14, outline:"none" }}
                  placeholder="Message..." value={inputMsg} onChange={e=>setInputMsg(e.target.value)} onKeyDown={e=>e.key==="Enter"&&sendMessage(activeChat.id)} />
                <button onClick={() => sendMessage(activeChat.id)} style={{ background:"linear-gradient(135deg,#f97316,#38bdf8)", border:"none", borderRadius:"50%", width:40, height:40, cursor:"pointer", fontSize:16, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>→</button>
              </div>
            </div>
          )}

          {/* ── SOCIETIES TAB ── */}
          {activeTab === "Societies" && (
            <div style={{ height:"100%", overflowY:"auto", padding:"16px 18px" }}>
              <div style={{ fontFamily:"'Playfair Display',serif", color:"#fff", fontSize:20, fontWeight:700, marginBottom:14 }}>Societies & Events</div>
              <div style={{ background:"linear-gradient(135deg,rgba(249,115,22,0.12),rgba(56,189,248,0.12))", border:"1px solid rgba(56,189,248,0.2)", borderRadius:14, padding:"12px 14px", marginBottom:16, display:"flex", gap:10, alignItems:"center" }}>
                <span style={{ fontSize:20 }}>🎓</span>
                <span style={{ color:"#7dd3fc", fontSize:13, lineHeight:1.4 }}>Join verified student societies and meet people who share your interests.</span>
              </div>
              {SOCIETIES.map(s => (
                <div key={s.id} style={{ background:"#1a1a22", borderRadius:16, padding:16, marginBottom:12, border:"1px solid rgba(255,255,255,0.06)" }}>
                  <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:10 }}>
                    <div style={{ fontSize:26, width:48, height:48, background:"#252535", borderRadius:12, display:"flex", alignItems:"center", justifyContent:"center" }}>{s.icon}</div>
                    <div><div style={{ color:"#fff", fontWeight:500, fontSize:15 }}>{s.name}</div><div style={{ color:"#666", fontSize:12, marginTop:2 }}>{s.university}</div></div>
                  </div>
                  <div style={{ background:"rgba(56,189,248,0.08)", border:"1px solid rgba(56,189,248,0.15)", borderRadius:10, padding:"10px 12px", display:"flex", gap:8, alignItems:"center", marginBottom:10 }}>
                    <span style={{ fontSize:14 }}>📅</span><span style={{ color:"#7dd3fc", fontSize:13 }}>{s.event}</span>
                  </div>
                  <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
                    <span style={{ color:"#555", fontSize:12 }}>{s.members} members</span>
                    <button onClick={() => setJoinedSocieties(p => p.includes(s.id)?p.filter(x=>x!==s.id):[...p,s.id])}
                      style={{ padding:"7px 18px", borderRadius:20, border:"none", cursor:"pointer", fontSize:13, fontWeight:500, background:joinedSocieties.includes(s.id)?"rgba(249,115,22,0.15)":"linear-gradient(135deg,#f97316,#38bdf8)", color:joinedSocieties.includes(s.id)?"#f97316":"#fff", border:joinedSocieties.includes(s.id)?"1px solid rgba(249,115,22,0.3)":"none" }}>
                      {joinedSocieties.includes(s.id)?"✓ Joined":"Join"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* ── PROFILE TAB ── */}
          {activeTab === "Profile" && !activeChat && (
            <div style={{ height:"100%", overflowY:"auto", padding:"16px 18px" }}>
              <div style={{ textAlign:"center", padding:"16px 0 20px" }}>
                <div style={{ width:88, height:88, borderRadius:"50%", margin:"0 auto 12px", display:"flex", alignItems:"center", justifyContent:"center", fontSize:36, fontFamily:"'Playfair Display',serif", fontWeight:700, color:"#fff", background:"linear-gradient(135deg,#f97316,#38bdf8)" }}>F</div>
                <div style={{ fontFamily:"'Playfair Display',serif", color:"#fff", fontSize:22, fontWeight:700 }}>Faisal</div>
                <div style={{ color:"#666", fontSize:13, marginTop:4 }}>faisal@mytudublin.ie</div>
                <div style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:6, marginTop:8 }}>
                  <div style={{ width:8, height:8, background:"#22c55e", borderRadius:"50%" }}></div>
                  <span style={{ color:"#22c55e", fontSize:12, fontWeight:500 }}>Verified TU Dublin Student</span>
                </div>
              </div>

              {/* Premium banner */}
              {!isPremium && (
                <div onClick={() => showPremiumGate("Unlock all premium features!")}
                  style={{ background:"linear-gradient(135deg,rgba(249,115,22,0.2),rgba(56,189,248,0.2))", border:"1px solid rgba(249,115,22,0.3)", borderRadius:16, padding:"14px 16px", marginBottom:14, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
                  <div>
                    <div style={{ color:"#fff", fontWeight:600, fontSize:14 }}>👑 Upgrade to Premium</div>
                    <div style={{ color:"#f97316", fontSize:12, marginTop:2 }}>€4.99/mo · See who likes you</div>
                  </div>
                  <span style={{ color:"#f97316", fontSize:18 }}>›</span>
                </div>
              )}

              {/* Stats */}
              <div style={{ display:"flex", gap:8, marginBottom:14 }}>
                {[[matches.length,"Matches"],[joinedSocieties.length,"Societies"],["4.8","Reputation"]].map(([num,label]) => (
                  <div key={label} style={{ flex:1, background:"#1a1a22", borderRadius:14, padding:14, textAlign:"center", border:"1px solid rgba(255,255,255,0.06)" }}>
                    <div style={{ fontFamily:"'Playfair Display',serif", color:"#38bdf8", fontSize:22, fontWeight:700 }}>{num}</div>
                    <div style={{ color:"#555", fontSize:11, marginTop:2 }}>{label}</div>
                  </div>
                ))}
              </div>

              {/* Filters summary */}
              <div onClick={() => setShowFilters(true)} style={{ background:"#1a1a22", border:"1px solid rgba(249,115,22,0.2)", borderRadius:14, padding:"14px 16px", marginBottom:8, cursor:"pointer", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                <div>
                  <div style={{ color:"#ccc", fontSize:14, marginBottom:6 }}>🎯 Discovery Filters</div>
                  <div style={{ display:"flex", flexWrap:"wrap", gap:4 }}>
                    {[filters.gender,`${filters.ageMin}–${filters.ageMax} yrs`,filters.language,filters.college].map((v,i) => (
                      <span key={i} style={{ background:i%2===0?"rgba(249,115,22,0.15)":"rgba(56,189,248,0.15)", color:i%2===0?"#f97316":"#38bdf8", fontSize:11, padding:"2px 8px", borderRadius:8 }}>{v}</span>
                    ))}
                  </div>
                </div>
                <span style={{ color:"#444", fontSize:16 }}>›</span>
              </div>

              {/* Settings rows */}
              {[["Edit Profile","✏️"],["Mode: "+mode.charAt(0).toUpperCase()+mode.slice(1),"🎯"],["Privacy Settings","🔒"],["Re-Verify Student Status","🎓"],["Safety Centre","🛡️"],["Sign Out","🚪"]].map(([label,icon]) => (
                <div key={label} style={{ background:"#1a1a22", borderRadius:14, padding:"14px 16px", display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:8, border:"1px solid rgba(255,255,255,0.06)", cursor:"pointer" }}>
                  <span style={{ color:"#ccc", fontSize:14 }}>{icon} {label}</span>
                  <span style={{ color:"#444", fontSize:16 }}>›</span>
                </div>
              ))}
            </div>
          )}

        </div>

        {/* Swipe Action Buttons */}
        {activeTab === "Discover" && !showMatchPopup && !activeChat && !showProfileDetail && (
          <div style={{ display:"flex", justifyContent:"center", alignItems:"center", gap:20, padding:"14px 24px", flexShrink:0 }}>
            <button onClick={() => handleSwipe("left")} style={{ width:58, height:58, borderRadius:"50%", background:"#1a1a22", border:"2px solid #2a2a2a", display:"flex", alignItems:"center", justifyContent:"center", fontSize:22, cursor:"pointer", transition:"all 0.2s", color:"#ef4444" }}>✕</button>
            <button onClick={() => showPremiumGate("Undo your last swipe with Super Undo — Premium feature!")} style={{ width:46, height:46, borderRadius:"50%", background:"#1a1a22", border:"2px solid #2a2a2a", display:"flex", alignItems:"center", justifyContent:"center", fontSize:18, cursor:"pointer" }}>↩️</button>
            <button onClick={() => handleSwipe("right")} style={{ width:70, height:70, borderRadius:"50%", background:"linear-gradient(135deg,#f97316,#38bdf8)", border:"none", display:"flex", alignItems:"center", justifyContent:"center", fontSize:26, cursor:"pointer", boxShadow:"0 8px 24px rgba(249,115,22,0.45)", transition:"all 0.2s" }}>♥</button>
            <button onClick={() => showPremiumGate("Super Like lets you stand out — the other person sees you liked them instantly! Premium only.")} style={{ width:46, height:46, borderRadius:"50%", background:"#1a1a22", border:"2px solid #2a2a2a", display:"flex", alignItems:"center", justifyContent:"center", fontSize:18, cursor:"pointer" }}>⭐</button>
            <button onClick={() => showPremiumGate("Boost your profile to the top of the stack for 30 minutes! Premium only.")} style={{ width:46, height:46, borderRadius:"50%", background:"#1a1a22", border:"2px solid #2a2a2a", display:"flex", alignItems:"center", justifyContent:"center", fontSize:18, cursor:"pointer" }}>⚡</button>
          </div>
        )}

        {/* Nav Bar */}
        <div style={{ display:"flex", justifyContent:"space-around", alignItems:"center", padding:"10px 0 22px", background:"#0f0f13", borderTop:"1px solid rgba(255,255,255,0.06)", flexShrink:0 }}>
          {TABS.map(tab => (
            <div key={tab} onClick={() => { setActiveTab(tab); setActiveChat(null); }} style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:3, cursor:"pointer", position:"relative" }}>
              <span style={{ fontSize:22 }}>{tab==="Discover"?"🔍":tab==="Matches"?"💬":tab==="Societies"?"🎓":"👤"}</span>
              <span style={{ fontSize:10, fontWeight:500, color:activeTab===tab?"#f97316":"#444" }}>{tab}</span>
              {tab==="Matches" && matches.length>0 && <div style={{ position:"absolute", top:-2, right:-4, background:"#ef4444", borderRadius:"50%", width:16, height:16, display:"flex", alignItems:"center", justifyContent:"center", fontSize:9, color:"#fff", fontWeight:700 }}>{matches.length}</div>}
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

const sectionLabel = { color:"#888", fontSize:11, fontWeight:600, textTransform:"uppercase", letterSpacing:1, marginBottom:12 };

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=DM+Sans:wght@300;400;500&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  ::-webkit-scrollbar { width: 3px; }
  ::-webkit-scrollbar-thumb { background: #222; border-radius: 4px; }
  .phone { font-family: 'DM Sans', sans-serif; width: 390px; height: 844px; background: #0f0f13; border-radius: 44px; overflow: hidden; position: relative; box-shadow: 0 40px 120px rgba(0,0,0,0.9), inset 0 0 0 1px rgba(255,255,255,0.08); display: flex; flex-direction: column; }
  .status-bar { height: 44px; background: #0f0f13; display: flex; align-items: center; justify-content: space-between; padding: 0 28px; flex-shrink: 0; }
  .card { position: absolute; inset: 0; margin: 0 18px; height: calc(100% - 16px); border-radius: 24px; overflow: hidden; transition: transform 0.45s cubic-bezier(0.34,1.56,0.64,1), opacity 0.3s; cursor: pointer; }
  .card.swipe-left { transform: translateX(-130%) rotate(-18deg); opacity: 0; }
  .card.swipe-right { transform: translateX(130%) rotate(18deg); opacity: 0; }
  .mode-tag { font-size: 10px; padding: 3px 8px; border-radius: 10px; font-weight: 600; }
  .mode-tag.dating { background: rgba(236,72,153,0.25); color: #f9a8d4; border: 1px solid rgba(236,72,153,0.3); }
  .mode-tag.friendship { background: rgba(34,197,94,0.2); color: #86efac; border: 1px solid rgba(34,197,94,0.3); }
  .mode-tag.study { background: rgba(234,179,8,0.2); color: #fde047; border: 1px solid rgba(234,179,8,0.3); }
`;
