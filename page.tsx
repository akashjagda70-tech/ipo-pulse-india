"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, CalendarDays, ChartNoAxesCombined, CircleHelp, Clock3, Search, ShieldCheck, Sparkles } from "lucide-react";
import type { Ipo, IpoFeed, IpoStatus } from "@/lib/types";

const money = (n?: number) => typeof n === "number" ? `₹${n.toLocaleString("en-IN")}` : "—";
const date = (s?: string) => s ? new Date(s).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) : "—";
const pct = (ipo: Ipo) => {
  if (typeof ipo.gmp !== "number" || !ipo.priceMax) return null;
  return (ipo.gmp / ipo.priceMax) * 100;
};
const statuses: { label: string; value: "all" | IpoStatus }[] = [
  { label: "All IPOs", value: "all" }, { label: "Open", value: "open" },
  { label: "Upcoming", value: "upcoming" }, { label: "Closed", value: "closed" }, { label: "Listed", value: "listed" },
];

function IpoCard({ ipo }: { ipo: Ipo }) {
  const gain = pct(ipo);
  const estimated = typeof ipo.gmp === "number" && ipo.priceMax ? ipo.priceMax + ipo.gmp : null;
  return <article className="ipo-card">
    <div className="card-top">
      <div><span className="company-mark">{ipo.category === "SME" ? "SME" : "IPO"}</span><h3>{ipo.name}</h3><p>{ipo.category}{ipo.symbol ? ` · ${ipo.symbol}` : ""}</p></div>
      <span className={`status status-${ipo.status}`}>{ipo.status}</span>
    </div>
    <div className="gmp-panel">
      <div><span className="muted small">Grey Market Premium</span><strong className={typeof ipo.gmp === "number" ? (ipo.gmp >= 0 ? "positive" : "negative") : ""}>{typeof ipo.gmp === "number" ? `${ipo.gmp >= 0 ? "+" : ""}${money(ipo.gmp)}` : "Not available"}</strong></div>
      <div className="gmp-right"><span className="muted small">Estimated listing*</span><strong>{estimated !== null ? money(estimated) : "—"}</strong></div>
    </div>
    <div className="metrics">
      <div><span>Price band</span><b>{ipo.priceMin && ipo.priceMax ? `${money(ipo.priceMin)} – ${money(ipo.priceMax)}` : "—"}</b></div>
      <div><span>Lot size</span><b>{ipo.lotSize ?? "—"}</b></div>
      <div><span>GMP %*</span><b>{gain !== null ? `${gain.toFixed(1)}%` : "—"}</b></div>
    </div>
    <div className="dates"><span><CalendarDays size={14}/> {date(ipo.openDate)} – {date(ipo.closeDate)}</span><span><Clock3 size={14}/> Updated {ipo.gmpUpdatedAt ? new Date(ipo.gmpUpdatedAt).toLocaleString("en-IN") : "—"}</span></div>
    <div className="card-foot"><span className="source">Source: {ipo.gmpSource || "Not supplied"}</span>{ipo.registrarUrl && <a href={ipo.registrarUrl} target="_blank" rel="noreferrer">Registrar <ArrowUpRight size={14}/></a>}</div>
  </article>;
}

export default function Home() {
  const [feed, setFeed] = useState<IpoFeed | null>(null);
  const [filter, setFilter] = useState<"all" | IpoStatus>("all");
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/ipos").then(r => r.json()).then(setFeed).catch(() => setFeed(null)).finally(() => setLoading(false));
  }, []);

  const ipos = useMemo(() => (feed?.ipos || []).filter(ipo =>
    (filter === "all" || ipo.status === filter) &&
    (category === "All" || ipo.category === category) &&
    ipo.name.toLowerCase().includes(query.toLowerCase())
  ), [feed, filter, category, query]);

  const counts = { total: feed?.ipos.length || 0, open: feed?.ipos.filter(i => i.status === "open").length || 0, upcoming: feed?.ipos.filter(i => i.status === "upcoming").length || 0 };
  return <main>
    <header className="topbar"><a className="brand" href="#"><span className="brand-icon"><ChartNoAxesCombined size={20}/></span> IPO<span>Pulse</span><small>INDIA</small></a><nav><a href="#ipos">IPO Dashboard</a><a href="#calendar">Calendar</a><a href="#about">About GMP</a></nav><a className="top-cta" href="#ipos">Explore IPOs <ArrowUpRight size={15}/></a></header>
    <section className="hero">
      <div className="hero-copy"><div className="eyebrow"><span className="live-dot"/> INDIAN PRIMARY MARKET TRACKER</div><h1>Make smarter moves<br/><em>before the listing.</em></h1><p>Track IPO grey market premium indicators, issue timelines, subscription data and allotment updates — all in one place.</p><div className="hero-actions"><a className="primary-btn" href="#ipos">Explore IPOs <ArrowUpRight size={16}/></a><a className="text-btn" href="#about">Understand GMP <CircleHelp size={16}/></a></div><div className="trust"><ShieldCheck size={16}/> Independent information dashboard · Not investment advice</div></div>
      <div className="hero-art"><div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/><div className="market-card"><div className="market-head"><span>MARKET SNAPSHOT</span><span className="market-live">● DATA FEED</span></div><div className="market-number">{counts.total.toString().padStart(2,"0")}<small> IPOs tracked</small></div><div className="market-bars"><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/></div><div className="market-bottom"><span>{counts.open} Open</span><span>{counts.upcoming} Upcoming</span></div></div><div className="float-chip"><Sparkles size={15}/> IPO insights, simplified</div></div>
    </section>
    <section className="stats">
      <div><span>IPOs tracked</span><strong>{counts.total}</strong><small>Across mainboard & SME</small></div><div><span>Currently open</span><strong>{counts.open}</strong><small>Accepting applications</small></div><div><span>Coming soon</span><strong>{counts.upcoming}</strong><small>Upcoming issues</small></div><div><span>Data refreshed</span><strong className="refresh">{feed?.updatedAt ? new Date(feed.updatedAt).toLocaleTimeString("en-IN", {hour:"2-digit",minute:"2-digit"}) : "—"}</strong><small>{feed?.source || "Connecting to feed"}</small></div>
    </section>
    <section className="section" id="ipos">
      <div className="section-heading"><div><div className="eyebrow">THE IPO WATCHLIST</div><h2>IPO <em>Dashboard</em></h2><p>Explore current, upcoming and recently closed public issues.</p></div><div className="search-box"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search company..."/></div></div>
      <div className="filters"><div className="tabs">{statuses.map(s=><button key={s.value} className={filter===s.value?"active":""} onClick={()=>setFilter(s.value)}>{s.label}</button>)}</div><select value={category} onChange={e=>setCategory(e.target.value)}><option>All</option><option>Mainboard</option><option>SME</option></select></div>
      {loading ? <div className="empty"><div className="loader"/>Loading IPO data…</div> : ipos.length ? <div className="ipo-grid">{ipos.map(ipo=><IpoCard key={ipo.id} ipo={ipo}/>)}</div> : <div className="empty"><div className="empty-icon"><ChartNoAxesCombined size={24}/></div><h3>{feed?.source === "No data provider configured" ? "Connect your IPO data feed" : "No IPOs match this view"}</h3><p>{feed?.source === "No data provider configured" ? "The website is ready, but no data provider is connected yet. Add an authorized provider endpoint in your hosting environment to populate automatic IPO and GMP updates." : "Try another filter or check back when new IPO data is available."}</p></div>}
      <p className="data-note">Data provider: {feed?.source || "Not connected"} · Last feed update: {feed?.updatedAt ? new Date(feed.updatedAt).toLocaleString("en-IN") : "—"}</p>
    </section>
    <section className="lower-grid" id="calendar"><div className="info-panel"><div className="eyebrow">PLAN AHEAD</div><h2>IPO <em>Calendar</em></h2><p>Opening, closing, allotment and listing dates appear here when supplied by the connected data provider.</p><div className="calendar-empty"><CalendarDays size={24}/><span>IPO calendar will populate automatically with your feed.</span></div></div><div className="info-panel" id="about"><div className="eyebrow">KNOW THE INDICATOR</div><h2>What is <em>GMP?</em></h2><p>Grey Market Premium is an unofficial, off-exchange indication of the premium at which an IPO share may be quoted before listing.</p><ul><li>It is not an exchange-traded or SEBI-verified price.</li><li>It can change quickly and may be based on limited market activity.</li><li>It does not guarantee the actual listing price or return.</li></ul><div className="disclaimer"><ShieldCheck size={18}/><span><b>Use GMP as context, not a recommendation.</b><br/>Always review the offer document, valuation, financials and your own risk tolerance.</span></div></div></section>
    <footer><a className="brand" href="#"><span className="brand-icon"><ChartNoAxesCombined size={18}/></span> IPO<span>Pulse</span><small>INDIA</small></a><span>© {new Date().getFullYear()} IPO Pulse India. For information only.</span><span>GMP is unofficial and speculative.</span></footer>
  </main>;
}