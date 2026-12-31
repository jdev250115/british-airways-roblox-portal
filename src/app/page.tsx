import Link from "next/link";
import { ArrowRight, Plane, ShieldCheck, Headphones, RadioTower } from "lucide-react";
import { supabaseAdmin } from "@/lib/supabase-admin";

async function getFlights() {
  try {
    const { data } = await supabaseAdmin().from("flights").select("*").gte("departure_at", new Date().toISOString()).order("departure_at").limit(4);
    return data ?? [];
  } catch { return []; }
}
export default async function Home() {
  const flights = await getFlights();
  return <>
    <section className="hero"><div className="eyebrow">British Airways • Roblox Aviation</div><h1>Making every virtual journey matter.</h1><p>Welcome to British Airways Roblox. Explore our airline, check upcoming operations and get help from our support team.</p><div className="actions"><Link className="btn btn-primary" href="/flights">View flight board <ArrowRight size={16}/></Link><Link className="btn btn-light" href="/support">Visit support centre</Link></div></section>
    <main className="container" id="about">
      <div className="section-head"><div><div className="kicker">Discover our airline</div><h2>Welcome aboard</h2><p>A place for our community, crew and passengers.</p></div></div>
      <div className="cards">
        <article className="card"><div className="iconbox"><Plane size={20}/></div><h3>Our airline</h3><p>British Airways Roblox is a virtual airline community focused on organised flights, teamwork and an enjoyable aviation experience.</p></article>
        <article className="card"><div className="iconbox"><ShieldCheck size={20}/></div><h3>Our departments</h3><p>Our operations bring together Flight Deck, Cabin Crew, Ground Crew and management teams.</p></article>
        <article className="card"><div className="iconbox"><Headphones size={20}/></div><h3>Support</h3><p>Members can contact the team through the support centre using their owner-issued access code.</p></article>
      </div>
      <div style={{marginTop:42}} className="section-head"><div><div className="kicker">Operations</div><h2>Upcoming flights</h2><p>The next scheduled departures.</p></div><Link href="/flights" className="status-link">Full flight board <ArrowRight size={14}/></Link></div>
      <div className="flight-wrap"><div className="flight-top"><strong>Flight schedule</strong><span className="pill">LIVE SCHEDULE</span></div>
        <div className="flight-row head"><span>Flight</span><span>Route</span><span>Departure</span><span>Status</span></div>
        {flights.length ? flights.map((f:any)=><div className="flight-row" key={f.id}><span className="flight-no">{f.flight_number}</span><span className="route">{f.departure_airport} → {f.arrival_airport}</span><span>{new Date(f.departure_at).toLocaleString("en-IE",{dateStyle:"medium",timeStyle:"short"})}</span><span><span className="pill">{f.status}</span></span></div>) : <div className="empty">No upcoming flights have been published yet.</div>}
      </div>
    </main>
  </>;
}