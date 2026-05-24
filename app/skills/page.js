'use client';

// Skill Tile Component
const SkillTile = ({ skill }) => (
  <div
    style={{ '--hover-glow': skill.glowColor }}
    className="group relative h-[170px] w-full rounded-[2rem] bg-white/[0.02] border border-white/[0.05] p-1 
               transition-all duration-500 hover:-translate-y-1 hover:scale-[1.02] hover:border-white/20 hover:bg-[var(--hover-glow)]"
  >
    <div className="flex h-full w-full flex-col justify-between rounded-[1.8rem] bg-[#050508]/90 p-5 backdrop-blur-xl group-hover:bg-[#07070d]/60 transition-colors">
      <div className="flex items-start justify-between">
        <div className={`p-2.5 rounded-xl bg-white/[0.03] border border-white/5 ${skill.textColor}`}>
          {skill.logo}
        </div>
        <div className="flex flex-col items-end">
          <span className={`text-lg font-black font-mono ${skill.textColor}`}>{skill.level}</span>
          <div className="flex items-center gap-1 mt-1">
            <span className={`h-1 w-1 rounded-full animate-pulse ${skill.dotColor}`} />
            <span className="text-[7px] font-mono font-bold text-gray-500 uppercase tracking-widest">{skill.status}</span>
          </div>
        </div>
      </div>
      <div className="space-y-2.5">
        <h3 className="text-xs font-bold text-gray-400 group-hover:text-white uppercase tracking-tight">{skill.name}</h3>
        <div className="relative h-[2px] w-full rounded-full bg-white/5">
          <div style={{ width: skill.level }} className={`h-full rounded-full bg-gradient-to-r ${skill.color}`} />
        </div>
      </div>
    </div>
  </div>
);

export default function SkillsPage() {
  const skillMatrix = [
    {
      engine: "USER_INTERFACE_RENDER_ENGINES",
      skills: [
        { name: "Next.js & React 19", level: "92%", status: "OPTIMIZED", color: "from-cyan-500 to-blue-500", dotColor: "bg-cyan-400", textColor: "text-cyan-400", glowColor: "rgba(6,182,212,0.03)", logo: <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><ellipse cx="12" cy="12" rx="11" ry="4.2" transform="rotate(30 12 12)" /><ellipse cx="12" cy="12" rx="11" ry="4.2" transform="rotate(90 12 12)" /><ellipse cx="12" cy="12" rx="11" ry="4.2" transform="rotate(150 12 12)" /><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>},
        { name: "Tailwind CSS Layouts", level: "96%", status: "STABLE", color: "from-teal-400 to-emerald-500", dotColor: "bg-teal-400", textColor: "text-teal-400", glowColor: "rgba(20,184,166,0.03)", logo: <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/></svg>},
        { name: "TypeScript Strict Core", level: "88%", status: "TYPE_SAFE", color: "from-blue-500 to-indigo-600", dotColor: "bg-blue-400", textColor: "text-blue-500", glowColor: "rgba(59,130,246,0.03)", logo: <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M3 3h18v18H3V3zm11.344 11.233c0 2.871 2.007 3.767 4.636 3.767 1.488 0 2.7-.271 3.522-.682l-.466-2.112c-.595.297-1.342.493-2.164.493-1.378 0-2.1-.563-2.1-1.745v-4.833h4.266V7.05h-4.266V4.318h-2.433V7.05h-2.181v2.072h2.181v5.111z"/></svg>},
        { name: "Framer Motion Engine", level: "90%", status: "FLUID", color: "from-violet-500 to-purple-600", dotColor: "bg-violet-400", textColor: "text-violet-400", glowColor: "rgba(139,92,246,0.03)", logo: <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>}
      ]
    },
    {
      engine: "BACKEND_DATA_SYSTEMS",
      skills: [
        { name: "Node.js Ecosystem", level: "90%", status: "RUNNING", color: "from-green-500 to-emerald-600", dotColor: "bg-green-400", textColor: "text-green-400", glowColor: "rgba(16,185,129,0.03)", logo: <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" /></svg>},
        { name: "PostgreSQL Database", level: "85%", status: "STABLE", color: "from-indigo-500 to-purple-600", dotColor: "bg-indigo-400", textColor: "text-indigo-400", glowColor: "rgba(99,102,241,0.03)", logo: <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" /><path d="M12 6v12M6 12h12" /></svg>},
        { name: "REST & GraphQL", level: "91%", status: "SECURED", color: "from-fuchsia-500 to-pink-500", dotColor: "bg-fuchsia-400", textColor: "text-fuchsia-400", glowColor: "rgba(217,70,239,0.03)", logo: <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 7h16M4 12h16M4 17h16" /></svg>},
        { name: "Docker Container", level: "82%", status: "SANDBOXED", color: "from-sky-500 to-blue-600", dotColor: "bg-sky-400", textColor: "text-sky-400", glowColor: "rgba(14,165,233,0.03)", logo: <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2" ry="2" /><line x1="2" y1="10" x2="22" y2="10" /><line x1="12" y1="2" x2="12" y2="22" /></svg>}
      ]
    }
  ];

  return (
    <main className="min-h-screen w-full py-20 px-6 md:px-16 bg-[#010103]">
      <style jsx global>{`
        ::-webkit-scrollbar { display: none; }
        html, body { scrollbar-width: none; -ms-overflow-style: none; }
      `}</style>
      
      <div className="max-w-[1400px] mx-auto">
        {/* NEW TECHNICAL HUD HERO */}
        <div className="mb-24 mt-12 grid md:grid-cols-12 gap-8 items-start border border-white/5 bg-white/[0.02] p-8 rounded-3xl">
          <div className="md:col-span-8 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-500/10">
              <div className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
              <span className="text-[9px] font-bold text-cyan-400 uppercase tracking-[0.2em]">System Status: Operational</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight">TECHNICAL <span className="text-gray-600">PROWESS</span></h1>
            <p className="max-w-lg text-gray-400 text-sm font-mono leading-relaxed">
              &gt; Full-stack architecture & scalability.<br/>
              &gt; Performance optimization thresholds met.<br/>
              &gt; System integrity verified.
            </p>
          </div>
          <div className="md:col-span-4 flex flex-col gap-4 border-l border-white/10 pl-8">
            <div className="space-y-1"><p className="text-[10px] uppercase text-gray-500 tracking-widest">Expertise</p><p className="text-2xl font-bold text-white">94%</p></div>
            <div className="space-y-1"><p className="text-[10px] uppercase text-gray-500 tracking-widest">Stability</p><p className="text-2xl font-bold text-white">99.9%</p></div>
          </div>
        </div>

        {/* Matrix Grid */}
        <div className="space-y-28">
          {skillMatrix.map((tier, idx) => (
            <div key={idx} className="space-y-10">
              <div className="flex items-center gap-6">
                <span className="text-xs font-mono font-black text-gray-500 tracking-[0.4em] uppercase">{tier.engine}</span>
                <div className="h-[1px] flex-1 bg-white/5" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
                {tier.skills.map((skill, sIdx) => <SkillTile key={sIdx} skill={skill} />)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}