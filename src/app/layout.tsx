import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";
import { Plane } from "lucide-react";

export const metadata: Metadata = {
  title: "British Airways | Roblox Aviation",
  description: "British Airways Roblox airline information, flight board and support centre."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>
    <header className="site-header">
      <Link href="/" className="brand"><span className="brand-mark"><Plane size={19}/></span><span>BRITISH AIRWAYS<br/><small style={{fontSize:9,letterSpacing:1,color:"#778398"}}>ROBLOX AVIATION</small></span></Link>
      <nav className="nav"><Link href="/#about">About</Link><Link href="/flights">Flight board</Link><Link href="/status">System status</Link><Link href="/support">Support</Link><Link href="/login" className="btn btn-primary" style={{padding:"9px 14px",color:"white"}}>Member login</Link></nav>
    </header>
    {children}
    <footer className="footer"><span>© {new Date().getFullYear()} British Airways Roblox. Independent Roblox group.</span><span>Not affiliated with British Airways plc.</span></footer>
  </body></html>;
}