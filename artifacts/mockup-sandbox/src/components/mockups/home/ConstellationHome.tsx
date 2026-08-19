import { useState } from "react";
import { ArrowUpRight, ChevronDown, Menu, Minus, Plus, Sparkles, X } from "lucide-react";

type Path = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  detail: string;
  tone: string;
};

const paths: Path[] = [
  {
    id: "make",
    eyebrow: "For builders",
    title: "Make something real",
    description: "Short, rigorous programs for people who would rather ship than spectate.",
    detail: "AI Bootcamp · YMF Buildathon · Launchpad",
    tone: "coral",
  },
  {
    id: "learn",
    eyebrow: "For curious minds",
    title: "Find your next edge",
    description: "A generous room for students, professionals, and first-time AI explorers.",
    detail: "Summer Camp · Tools Workshops · Community Labs",
    tone: "mint",
  },
  {
    id: "partner",
    eyebrow: "For organisations",
    title: "Back the people building",
    description: "Bring practical AI literacy and better opportunities to your team or campus.",
    detail: "Team training · University programs · Event partnerships",
    tone: "sun",
  },
];

const events = [
  { date: "18", month: "JUN", name: "AI & Automation Meetup", meta: "Islamabad · In person" },
  { date: "27", month: "JUN", name: "YMF Buildathon", meta: "DHA-2 · Teams of 2–4" },
  { date: "05", month: "JUL", name: "Community Open Studio", meta: "Online · Free to join" },
];

export function ConstellationHome() {
  const [activePath, setActivePath] = useState("make");
  const [openEvent, setOpenEvent] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const selected = paths.find((path) => path.id === activePath) ?? paths[0];

  return (
    <main className="ymf-shell">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Manrope:wght@400;500;600;700;800&display=swap');
        .ymf-shell { --ink:#162144; --navy:#17275e; --cream:#f7f3ec; --line:#d9d7d0; --mint:#9fe6d1; --coral:#ff765f; --sun:#f4c75b; min-height:100vh; background:var(--cream); color:var(--ink); font-family:Manrope, sans-serif; overflow:hidden; }
        .ymf-shell * { box-sizing:border-box; }
        .ymf-nav { display:flex; align-items:center; justify-content:space-between; max-width:1440px; margin:auto; padding:26px 5vw; border-bottom:1px solid var(--line); }
        .ymf-mark { display:flex; align-items:center; gap:10px; font-weight:800; letter-spacing:-.04em; font-size:18px; }
        .ymf-mark-dot { width:26px; height:26px; border-radius:50%; background:var(--coral); display:grid; place-items:center; color:var(--navy); }
        .ymf-mark-dot svg { width:14px; }
        .ymf-navlinks { display:flex; gap:28px; align-items:center; font-size:12px; font-weight:700; color:#687084; }
        .ymf-navlinks a:hover { color:var(--coral); }
        .ymf-nav-cta { border:1px solid var(--ink); padding:11px 17px; border-radius:999px; font-size:12px; font-weight:800; background:transparent; cursor:pointer; }
        .ymf-nav-cta:hover { background:var(--ink); color:var(--cream); }
        .ymf-mobile-button { display:none; border:0; background:none; cursor:pointer; color:var(--ink); }
        .ymf-layout { display:grid; grid-template-columns:190px minmax(0,1fr) 310px; max-width:1440px; margin:auto; min-height:calc(100vh - 86px); }
        .ymf-index { border-right:1px solid var(--line); padding:48px 26px; display:flex; flex-direction:column; justify-content:space-between; }
        .ymf-index-label, .ymf-kicker, .ymf-event-month { font:500 10px 'DM Mono', monospace; text-transform:uppercase; letter-spacing:.16em; color:#7c8291; }
        .ymf-index-list { display:grid; gap:18px; margin-top:32px; }
        .ymf-index-list button { text-align:left; background:transparent; border:0; padding:0; color:#8c909b; font:500 12px 'DM Mono', monospace; cursor:pointer; }
        .ymf-index-list button:hover, .ymf-index-list .active { color:var(--coral); }
        .ymf-index-list .active:before { content:'— '; }
        .ymf-index-foot { font-size:11px; line-height:1.6; color:#8c909b; }
        .ymf-center { padding:clamp(48px,7vw,104px) clamp(28px,7vw,110px) 70px; position:relative; }
        .ymf-center:after { content:''; position:absolute; right:12%; top:8%; width:150px; height:150px; border:1px solid #d9d7d0; border-radius:50%; pointer-events:none; }
        .ymf-hero-kicker { display:flex; align-items:center; gap:12px; margin-bottom:27px; }
        .ymf-kicker-line { width:35px; height:1px; background:var(--coral); }
        .ymf-heading { font-size:clamp(44px,6.2vw,92px); line-height:.96; letter-spacing:-.075em; max-width:760px; margin:0; font-weight:800; }
        .ymf-heading em { color:var(--coral); font-style:normal; }
        .ymf-intro { max-width:490px; margin:32px 0 48px; color:#666e7f; font-size:16px; line-height:1.7; }
        .ymf-paths { display:grid; gap:0; border-top:1px solid var(--ink); }
        .ymf-path { border-bottom:1px solid var(--line); padding:18px 0; display:grid; grid-template-columns:145px 1fr 24px; gap:18px; align-items:center; cursor:pointer; transition:padding .25s ease; }
        .ymf-path:hover, .ymf-path.selected { padding-left:12px; padding-right:12px; background:#eeeae1; }
        .ymf-path-eyebrow { color:#7c8291; font:500 10px 'DM Mono', monospace; text-transform:uppercase; letter-spacing:.1em; }
        .ymf-path-title { font-size:19px; letter-spacing:-.04em; font-weight:700; }
        .ymf-path-desc { display:block; font-size:12px; line-height:1.45; color:#787e8c; margin-top:4px; }
        .ymf-path svg { color:var(--coral); }
        .ymf-selected { margin-top:52px; background:var(--navy); color:var(--cream); padding:25px 28px; display:flex; justify-content:space-between; align-items:flex-end; gap:16px; }
        .ymf-selected p { margin:8px 0 0; color:#c0c6db; font-size:13px; }
        .ymf-selected strong { display:block; font-size:21px; letter-spacing:-.05em; }
        .ymf-selected .ymf-kicker { color:var(--mint); }
        .ymf-selected button { border:0; background:var(--mint); color:var(--navy); border-radius:50%; width:38px; height:38px; display:grid; place-items:center; cursor:pointer; }
        .ymf-rail { border-left:1px solid var(--line); padding:48px 26px; background:#f1ede4; }
        .ymf-rail-head { display:flex; justify-content:space-between; align-items:center; padding-bottom:21px; border-bottom:1px solid var(--line); }
        .ymf-rail-head span:last-child { color:var(--coral); font:500 11px 'DM Mono', monospace; }
        .ymf-event { padding:23px 0; border-bottom:1px solid var(--line); cursor:pointer; }
        .ymf-event-top { display:flex; gap:14px; align-items:flex-start; }
        .ymf-event-date { width:35px; flex:none; font-size:24px; font-weight:800; letter-spacing:-.07em; line-height:.95; }
        .ymf-event-month { color:var(--coral); font-size:9px; margin-top:4px; }
        .ymf-event-name { font-size:14px; line-height:1.3; font-weight:700; }
        .ymf-event-meta { color:#8a8d94; font-size:11px; margin:7px 0 0 49px; }
        .ymf-event-detail { margin:18px 0 2px 49px; color:#707686; font-size:11px; line-height:1.5; }
        .ymf-event-toggle { float:right; color:#7c8291; }
        .ymf-rail-note { margin-top:50px; font-size:12px; color:#757b88; line-height:1.6; }
        .ymf-rail-note strong { display:block; color:var(--ink); font-size:15px; margin-bottom:9px; }
        @media (max-width: 900px) { .ymf-layout { grid-template-columns:1fr; } .ymf-index { display:none; } .ymf-rail { border-left:0; border-top:1px solid var(--line); padding:35px 7vw; } .ymf-center { padding-left:7vw; padding-right:7vw; } .ymf-center:after { display:none; } }
        @media (max-width: 620px) { .ymf-nav { padding:19px 6vw; } .ymf-navlinks, .ymf-nav-cta { display:none; } .ymf-mobile-button { display:block; } .ymf-mobile-menu { display:flex; position:absolute; z-index:5; top:67px; left:0; right:0; background:var(--cream); border-bottom:1px solid var(--line); padding:20px 6vw; flex-direction:column; gap:18px; font-size:13px; font-weight:700; } .ymf-heading { font-size:48px; } .ymf-path { grid-template-columns:1fr 20px; } .ymf-path-eyebrow { grid-column:1 / -1; } .ymf-path-desc { font-size:11px; } .ymf-selected { align-items:flex-start; } }
      `}</style>
      <header className="ymf-nav">
        <div className="ymf-mark"><span className="ymf-mark-dot"><Sparkles /></span> Young Minds Forum</div>
        <nav className="ymf-navlinks" aria-label="Main navigation">
          <a href="#paths">Find your path</a><a href="#calendar">Calendar</a><a href="#about">The forum</a>
        </nav>
        <button className="ymf-nav-cta" onClick={() => setActivePath("learn")}>Join the room <ArrowUpRight size={14} style={{ verticalAlign: "middle" }} /></button>
        <button className="ymf-mobile-button" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        {menuOpen && <nav className="ymf-mobile-menu"><a href="#paths" onClick={() => setMenuOpen(false)}>Find your path</a><a href="#calendar" onClick={() => setMenuOpen(false)}>Calendar</a><a href="#about" onClick={() => setMenuOpen(false)}>The forum</a></nav>}
      </header>
      <div className="ymf-layout">
        <aside className="ymf-index">
          <div><div className="ymf-index-label">Explore / 01</div><div className="ymf-index-list"><button className={activePath === "make" ? "active" : ""} onClick={() => setActivePath("make")}>make</button><button className={activePath === "learn" ? "active" : ""} onClick={() => setActivePath("learn")}>learn</button><button className={activePath === "partner" ? "active" : ""} onClick={() => setActivePath("partner")}>partner</button></div></div>
          <div className="ymf-index-foot">A living network for Pakistan's builders, learners, and people who make space for both.</div>
        </aside>
        <section className="ymf-center" id="paths">
          <div className="ymf-hero-kicker"><span className="ymf-kicker-line" /><span className="ymf-kicker">Young Minds Forum · Islamabad / Pakistan</span></div>
          <h1 className="ymf-heading">The next thing<br />starts <em>here.</em></h1>
          <p className="ymf-intro">YMF is a place to try the hard thing with other people. Pick a direction and we’ll show you where to begin.</p>
          <div className="ymf-paths">{paths.map((path) => <button key={path.id} className={`ymf-path ${activePath === path.id ? "selected" : ""}`} onClick={() => setActivePath(path.id)}><span className="ymf-path-eyebrow">{path.eyebrow}</span><span><span className="ymf-path-title">{path.title}</span><span className="ymf-path-desc">{path.description}</span></span>{activePath === path.id ? <Minus size={17} /> : <Plus size={17} />}</button>)}</div>
          <div className="ymf-selected"><div><div className="ymf-kicker">{selected.eyebrow} / start here</div><strong>{selected.detail}</strong><p>{selected.description}</p></div><button aria-label="Explore selected path" onClick={() => document.getElementById("calendar")?.scrollIntoView({ behavior: "smooth" })}><ArrowUpRight size={19} /></button></div>
        </section>
        <aside className="ymf-rail" id="calendar">
          <div className="ymf-rail-head"><span className="ymf-index-label">Next on the map</span><span>03 live dates</span></div>
          {events.map((event, index) => <div className="ymf-event" key={event.name} onClick={() => setOpenEvent(openEvent === index ? -1 : index)}><div className="ymf-event-top"><div className="ymf-event-date">{event.date}<div className="ymf-event-month">{event.month}</div></div><div className="ymf-event-name">{event.name}<span className="ymf-event-toggle">{openEvent === index ? <Minus size={14} /> : <Plus size={14} />}</span></div></div><div className="ymf-event-meta">{event.meta}</div>{openEvent === index && <div className="ymf-event-detail">Come with a question, a half-formed idea, or just some time. There’s room for all three.</div>}</div>)}
          <div className="ymf-rail-note" id="about"><strong>Not sure where to start?</strong>Come to an open studio. No pitch, no experience required — just bring your curiosity.</div>
        </aside>
      </div>
    </main>
  );
}
