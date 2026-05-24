'use client';

export default function Footer() {
  return (
    <footer className="w-full px-12 md:px-24 py-16 border-t border-white/10 bg-[#010103]">
      <div className="flex flex-col md:flex-row justify-between items-center gap-8">
        
        {/* Left Side: Copyright */}
        <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-gray-500">
          © 2026 Zayar Naing. All Rights Reserved.
        </div>

        {/* Right Side: Navigation */}
        <div className="flex gap-8 font-mono text-[10px] uppercase tracking-[0.3em] text-gray-500">
          <a href="#" className="hover:text-cyan-400 transition-colors duration-300">Github</a>
          <a href="#" className="hover:text-cyan-400 transition-colors duration-300">Linkedin</a>
          <a href="#" className="hover:text-cyan-400 transition-colors duration-300">Email</a>
        </div>
      </div>
    </footer>
  );
}