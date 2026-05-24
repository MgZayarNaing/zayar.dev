'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();

  // Active ဖြစ်နေတဲ့ Link ကို စစ်ပေးမယ့် Helper
  const linkStyle = (path) => 
    `relative text-sm uppercase tracking-widest transition-all duration-300 hover:text-cyan-400 ${
      pathname === path ? "text-cyan-400 font-medium" : "text-gray-400"
    }`;

  return (
    <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-8 md:px-24 py-5 bg-[#030014]/70 backdrop-blur-md border-b border-white/10">
      {/* Logo */}
      <div className="text-xl font-black uppercase tracking-wider bg-gradient-to-r from-cyan-400 to-fuchsia-500 bg-clip-text text-transparent">
        Zayar.Dev
      </div>

      {/* Nav Links */}
      <ul className="hidden md:flex items-center gap-8">
        <li>
          <Link href="/" className={linkStyle("/")}>
            Home
            {pathname === "/" && <span className="absolute bottom-[-6px] left-0 w-full h-[2px] bg-cyan-400 shadow-[0_0_10px_#22d3ee]" />}
          </Link>
        </li>
        <li>
          <Link href="/about" className={linkStyle("/about")}>
            About
            {pathname === "/about" && <span className="absolute bottom-[-6px] left-0 w-full h-[2px] bg-cyan-400 shadow-[0_0_10px_#22d3ee]" />}
          </Link>
        </li>
        <li>
          <Link href="/skills" className={linkStyle("/skills")}>
            Skills
            {pathname === "/skills" && <span className="absolute bottom-[-6px] left-0 w-full h-[2px] bg-cyan-400 shadow-[0_0_10px_#22d3ee]" />}
          </Link>
        </li>
        <li>
          <Link href="/services" className={linkStyle("/services")}>
            Services
            {pathname === "/services" && <span className="absolute bottom-[-6px] left-0 w-full h-[2px] bg-cyan-400 shadow-[0_0_10px_#22d3ee]" />}
          </Link>
        </li>
        <li>
          <Link href="/projects" className={linkStyle("/projects")}>
            Projects
            {pathname === "/projects" && <span className="absolute bottom-[-6px] left-0 w-full h-[2px] bg-cyan-400 shadow-[0_0_10px_#22d3ee]" />}
          </Link>
        </li>
        <li>
          <Link href="/contact" className={linkStyle("/contact")}>
            Contact
            {pathname === "/contact" && <span className="absolute bottom-[-6px] left-0 w-full h-[2px] bg-cyan-400 shadow-[0_0_10px_#22d3ee]" />}
          </Link>
        </li>
      </ul>
    </nav>
  );
}