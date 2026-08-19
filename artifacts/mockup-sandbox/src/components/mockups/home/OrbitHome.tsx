import { useState } from "react";
import { ArrowDownRight, ArrowUpRight, ChevronDown, Menu, Minus, Plus, Sparkles, X } from "lucide-react";

type Path = {
  id: string;
  label: string;
  title: string;
  description: string;
  detail: string;
  color: string;
};

const paths: Path[] = [
  {
    id: "make",
    label: "01 / MAKE",
    title: "Make something real",
    description: "Short, rigorous programs for people who would rather ship than spectate.",
    detail: "AI Bootcamp · YMF Buildathon · Launchpad",
    color: "#ff765f",
  },
  {
    id: "learn",
    label: "02 / LEARN",
    title: "Find your next edge",
    description: "A generous room for students, professionals, and first-time AI explorers.",
    detail: "Summer Camp · Tools Workshops · Community Labs",
    color: "#9fe6d1",
  },
  {
    id: "partner",
    label: "03 / PARTNER",
    title: "Back the people building",
    description: "Bring practical AI literacy and better opportunities to your team or campus.",
    detail: "Team training · University programs · Event partnerships",
    color: "#f4c75b",
  },
];

const events = [
  { date: "18", month: "JUN", name: "AI & Automation Meetup", meta: "Islamabad · In person" },
  { date: "27", month: "JUN", name: "YMF Buildathon", meta: "DHA-2 · Teams of 2–4" },
  { date: "05", month: "JUL", name: "Community Open Studio", meta: "Online · Free to join" },
];

export function OrbitHome() {
  const [activePath, setActivePath] = useState("make");
  const [openEvent, setOpenEvent] = useState<number | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const selected = paths.find((path) => path.id === activePath) ?? paths[0];

  return (
    <main className="orbit-shell">
      <style>{`
        .orbit-shell { --ink:#162144; --navy:#17275e; --cream:#f7f3ec; --muted:#747a88; --line:#d8d5cd; --coral:#ff765f; min-height:100vh; background:var(--cream); color:var(--ink); font-family:Manrope,ui-sans-serif,sans-serif; overflow:hidden; }
        .orbit-shell * { box-sizing:border-box; }
        .orbit-shell a,.orbit-shell button { color:inherit; }
        .orbit-top { max-width:1420px; margin:auto; display:flex; align-items:center; justify-content:space-between; padding:23px 5.5vw; border-bottom:1px solid var(--line); }
        .orbit-brand { display:flex; gap:10px; align-items:center; font-weight:800; letter-spacing:-.05em; font-size:17px; }
        .orbit-spark { width:27px; height:27px; border-radius:50%; background:var(--coral); display:grid; place-items:center; color:var(--navy); }
        .orbit-spark svg { width:14px; }
        .orbit-nav { display:flex; gap:28px; align-items:center; font:700 11px 'DM Mono',monospace; text-transform:uppercase; letter-spacing:.06em; color:#777d8a; }
        .orbit-nav a { text-decoration:none; transition:color .2s ease; }
        .orbit-nav a:hover { color:var(--coral); }
        .orbit-join { background:var(--navy); color:var(--cream) !important; border:0; padding:12px 18px; font:700 11px 'DM Mono',monospace; cursor:pointer; }
        .orbit-mobile { display:none; border:0; background:none; cursor:pointer; }
        .orbit-intro { max-width:1420px; margin:auto; display:grid; grid-template-columns:1fr 1.55fr; min-height:410px; border-bottom:1px solid var(--line); }
        .orbit-note { padding:52px 5.5vw 42px; border-right:1px solid var(--line); display:flex; flex-direction:column; justify-content:space-between; }
        .orbit-kicker { color:#7c8291; font:500 10px 'DM Mono',monospace; text-transform:uppercase; letter-spacing:.15em; }
        .orbit-note p { max-width:205px; color:var(--muted); font-size:12px; line-height:1.7; margin:0; }
        .orbit-count { color:var(--coral); font:500 10px 'DM Mono',monospace; }
        .orbit-hero { padding:56px 6vw 48px; position:relative; }
        .orbit-hero:after { content:''; position:absolute; width:230px; height:230px; border:1px solid #dedbd3; border-radius:50%; right:7%; top:21%; pointer-events:none; }
        .orbit-hero:before { content:''; position:absolute; width:7px; height:7px; border-radius:50%; background:var(--coral); right:18%; top:28%; }
        .orbit-hero h1 { position:relative; z-index:1; margin:0; max-width:700px; font-size:clamp(52px,8vw,112px); letter-spacing:-.09em; line-height:.86; font-weight:800; }
        .orbit-hero h1 em { font-style:normal; color:var(--coral); }
        .orbit-subline { display:flex; align-items:center; gap:12px; margin-top:34px; color:var(--muted); font-size:13px; }
        .orbit-subline i { width:35px; height:1px; background:var(--coral); }
        .orbit-map { max-width:1420px; margin:auto; display:grid; grid-template-columns:1.55fr 1fr; border-bottom:1px solid var(--line); }
        .orbit-paths { padding:44px 5.5vw 48px; border-right:1px solid var(--line); }
        .orbit-section-head { display:flex; justify-content:space-between; align-items:end; padding-bottom:17px; border-bottom:1px solid var(--ink); }
        .orbit-section-head h2 { margin:0; font-size:24px; letter-spacing:-.06em; }
        .orbit-section-head span { color:var(--coral); font:500 10px 'DM Mono',monospace; }
        .orbit-path { display:grid; grid-template-columns:90px 1fr 22px; gap:18px; text-align:left; align-items:start; width:100%; padding:23px 0; border:0; border-bottom:1px solid var(--line); background:transparent; cursor:pointer; transition:padding .25s ease,background .25s ease; }
        .orbit-path:hover,.orbit-path.is-active { padding-left:15px; padding-right:12px; background:#eeeae1; }
        .orbit-path-label { font:500 10px 'DM Mono',monospace; color:#858a95; letter-spacing:.04em; }
        .orbit-path h3 { margin:0; font-size:19px; letter-spacing:-.05em; }
        .orbit-path p { margin:7px 0 0; max-width:450px; color:var(--muted); font-size:12px; line-height:1.5; }
        .orbit-path svg { color:var(--coral); margin-top:2px; }
        .orbit-focus { margin-top:26px; padding:23px 24px; background:var(--navy); color:var(--cream); display:flex; gap:20px; justify-content:space-between; align-items:end; }
        .orbit-focus .orbit-kicker { color:#9fe6d1; }
        .orbit-focus strong { display:block; margin-top:8px; font-size:18px; letter-spacing:-.04em; }
        .orbit-focus p { margin:6px 0 0; color:#c2c8dc; font-size:11px; }
        .orbit-focus button { width:36px; height:36px; flex:none; border:0; border-radius:50%; background:#9fe6d1; color:var(--navy); display:grid; place-items:center; cursor:pointer; }
        .orbit-calendar { padding:44px 5.5vw; background:#f1ede4; }
        .orbit-calendar-head { display:flex; justify-content:space-between; padding-bottom:17px; border-bottom:1px solid var(--line); }
        .orbit-calendar-head strong { font-size:24px; letter-spacing:-.06em; }
        .orbit-calendar-head span { color:var(--coral); font:500 10px 'DM Mono',monospace; }
        .orbit-event { padding:22px 0; border-bottom:1px solid var(--line); cursor:pointer; }
        .orbit-event-row { display:grid; grid-template-columns:57px 1fr 15px; gap:14px; align-items:start; }
        .orbit-date { font-size:29px; line-height:.8; font-weight:800; letter-spacing:-.08em; }
        .orbit-date small { display:block; margin-top:8px; color:var(--coral); font:500 9px 'DM Mono',monospace; letter-spacing:.12em; }
        .orbit-event-name { font-size:14px; font-weight:700; line-height:1.3; }
        .orbit-event-meta { margin:7px 0 0 71px; color:#858a94; font-size:11px; }
        .orbit-event-detail { margin:15px 0 0 71px; color:#737986; font-size:11px; line-height:1.5; }
        .orbit-calendar-note { margin-top:37px; padding-top:21px; border-top:1px solid var(--line); color:var(--muted); font-size:12px; line-height:1.6; }
        .orbit-calendar-note strong { display:block; color:var(--ink); margin-bottom:6px; font-size:14px; }
        @media (max-width:800px) { .orbit-intro,.orbit-map { grid-template-columns:1fr; } .orbit-note { border-right:0; border-bottom:1px solid var(--line); min-height:190px; padding:32px 7vw; flex-direction:row; gap:30px; } .orbit-hero { padding:45px 7vw 52px; } .orbit-hero:after,.orbit-hero:before { display:none; } .orbit-paths { border-right:0; } .orbit-calendar { border-top:1px solid var(--line); } }
        @media (max-width:600px) { .orbit-top { padding:18px 6vw; } .orbit-nav,.orbit-join { display:none; } .orbit-mobile { display:block; } .orbit-menu { position:absolute; z-index:4; left:0; right:0; top:63px; background:var(--cream); border-bottom:1px solid var(--line); padding:20px 6vw; display:flex; flex-direction:column; gap:16px; font:700 11px 'DM Mono',monospace; text-transform:uppercase; } .orbit-hero h1 { font-size:57px; } .orbit-note { padding:28px 6vw; } .orbit-paths,.orbit-calendar { padding-left:6vw; padding-right:6vw; } .orbit-path { grid-template-columns:70px 1fr 17px; gap:10px; } .orbit-path h3 { font-size:17px; } }
      `}</style>
      <header className="orbit-top">
        <div className="orbit-brand"><span className="orbit-spark"><Sparkles /></span> Young Minds Forum</div>
        <nav className="orbit-nav" aria-label="Main navigation"><a href="#paths">Find your path</a><a href="#calendar">Calendar</a><a href="#about">The forum</a></nav>
        <button className="orbit-join" onClick={() => setActivePath("learn")}>Join the room <ArrowUpRight size={13} style={{ verticalAlign: "middle" }} /></button>
        <button className="orbit-mobile" aria-label="Toggle navigation" onClick={() => setMenuOpen((open) => !open)}>{menuOpen ? <X /> : <Menu />}</button>
        {menuOpen && <nav className="orbit-menu"><a href="#paths" onClick={() => setMenuOpen(false)}>Find your path</a><a href="#calendar" onClick={() => setMenuOpen(false)}>Calendar</a><a href="#about" onClick={() => setMenuOpen(false)}>The forum</a></nav>}
      </header>
      <section className="orbit-intro">
        <div className="orbit-note"><div><div className="orbit-kicker">YMF / 2024—25</div><div className="orbit-count" style={{ marginTop: 18 }}>Islamabad · Pakistan</div></div><p>A living network for Pakistan’s builders, learners, and people who make space for both.</p></div>
        <div className="orbit-hero"><div className="orbit-kicker">A place to begin</div><h1>The next thing<br />starts <em>here.</em></h1><div className="orbit-subline"><i />Pick a direction. We’ll show you where to begin.</div></div>
      </section>
      <section className="orbit-map">
        <div className="orbit-paths" id="paths">
          <div className="orbit-section-head"><h2>Choose your orbit</h2><span>03 ways in</span></div>
          {paths.map((path) => <button key={path.id} className={`orbit-path ${activePath === path.id ? "is-active" : ""}`} onClick={() => setActivePath(path.id)}><span className="orbit-path-label" style={{ color: activePath === path.id ? path.color : undefined }}>{path.label}</span><span><h3>{path.title}</h3><p>{path.description}</p></span>{activePath === path.id ? <Minus size={16} /> : <Plus size={16} />}</button>)}
          <div className="orbit-focus"><div><div className="orbit-kicker">{selected.label} / start here</div><strong>{selected.detail}</strong><p>{selected.description}</p></div><button aria-label="See upcoming dates" onClick={() => document.getElementById("calendar")?.scrollIntoView({ behavior: "smooth" })}><ArrowDownRight size={18} /></button></div>
        </div>
        <aside className="orbit-calendar" id="calendar">
          <div className="orbit-calendar-head"><strong>On the map</strong><span>03 live dates</span></div>
          {events.map((event, index) => <div className="orbit-event" key={event.name} onClick={() => setOpenEvent(openEvent === index ? null : index)}><div className="orbit-event-row"><div className="orbit-date">{event.date}<small>{event.month}</small></div><div className="orbit-event-name">{event.name}</div>{openEvent === index ? <Minus size={14} /> : <ChevronDown size={14} />}</div><div className="orbit-event-meta">{event.meta}</div>{openEvent === index && <div className="orbit-event-detail">Come with a question, a half-formed idea, or just some time. There’s room for all three.</div>}</div>)}
          <div className="orbit-calendar-note" id="about"><strong>Not sure where to start?</strong>Come to an open studio. No pitch, no experience required — just bring your curiosity.</div>
        </aside>
      </section>
    </main>
  );
}