'use client';

export default function AboutPage() {
  const coreStats = [
    { value: "5+", label: "Years Engineering" },
    { value: "100+", label: "Students Mentored" },
    { value: "50+", label: "Systems Deployed" },
    { value: "100%", label: "Architecture Control" }
  ];

  const techStackGroups = [
    {
      category: "Software Engineering & ERP",
      techs: ["Python 3.13", "Django REST API", "Odoo ERP", "PostgreSQL"]
    },
    {
      category: "Frontend & Mobile Logic",
      techs: ["Next.js", "React 19", "Tailwind CSS", "Cross-Platform Apps"]
    },
    {
      category: "Architecture & Containers",
      techs: ["Docker Engine", "Cloud VPS", "Git Workflows", "Linux Servers"]
    }
  ];

  return (
    <main className="min-h-screen w-full py-24 px-6 md:px-16 bg-[#010103] relative overflow-hidden">
      
      {/* 🌌 High-Performance Background Radial Gradients */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[1000px] h-[1000px] bg-gradient-radial from-blue-500/5 to-transparent blur-[140px] opacity-40" />
        <div className="absolute bottom-1/4 right-1/4 w-[1000px] h-[1000px] bg-gradient-radial from-purple-500/5 to-transparent blur-[140px] opacity-30" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#111115_1px,transparent_1px),linear-gradient(to_bottom,#111115_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30" />
      </div>

      <div className="max-w-[1400px] mx-auto relative z-10">
        
        {/* --- Header Section --- */}
        <div className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-12 border-b border-white/[0.04] pb-16">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
            </div>
            <h1 className="text-6xl md:text-9xl font-black tracking-tighter text-white leading-none">
              ABOUT <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-100 via-gray-400 to-gray-800">MYSELF</span>
            </h1>
          </div>
          <div className="max-w-md border-l-2 border-purple-500/20 pl-6">
            <p className="text-gray-500 text-xs md:text-sm leading-relaxed font-mono">
              // Execution Mindset: ကုဒ်ရေးသားခြင်းသည် စနစ်တစ်ခု တည်ဆောက်ခြင်းသက်သက် မဟုတ်ပါ။ လုပ်ငန်းခွင်ပြဿနာများကို ထိရောက်ခိုင်မာစွာ ဖြေရှင်းပေးနိုင်မည့် ခေတ်မီ ဒစ်ဂျစ်တယ် ဗိသုကာလက်ရာများ ဖန်တီးခြင်း ဖြစ်သည်။
            </p>
          </div>
        </div>

        {/* --- 2-Column Story & Stats Split Section --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Narrative Biography */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-2">
              <h3 className="text-xs font-mono font-black text-gray-500 tracking-[0.3em] uppercase">THE_FOUNDATION</h3>
              <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
                Zayar Naing — Founder & Instructor
              </h2>
            </div>
            
            <div className="space-y-6 text-sm text-gray-400 leading-relaxed font-mono">
              <p>
                ကျွန်တော်သည် <span className="text-white">DynamixWave Programming School</span> ၏ Founder နှင့် Lead Instructor တစ်ဦး ဖြစ်ပါသည်။ ခိုင်မာတောင့်တင်းသော Backend Stack များ၊ လုပ်ငန်းသုံး Odoo ERP Solution များနှင့် စွမ်းဆောင်ရည်မြင့် Web UI ဗိသုကာပညာရပ်များကို အထူးပြု ရေးဆွဲလေ့ရှိပြီး၊ နည်းပညာမျိုးဆက်သစ်ကျောင်းသားများကိုလည်း အောက်ခြေမှစတင်ကာ ထိရောက်စွာ လေ့ကျင့်သင်ကြားပေးလျက် ရှိပါသည်။
              </p>
              <p>
                ဆော့ဖ်ဝဲလ်အင်ဂျင်နီယာပိုင်းဆိုင်ရာ တည်ဆောက်မှုများအပြင်၊ စီးပွားရေးလုပ်ငန်းသုံး ထုတ်ကုန်များနှင့် အမှတ်တံဆိပ် ဖန်တီးမှုလုပ်ငန်းစဉ်များကိုလည်း စိတ်ဝင်စားကာ ကုန်ထုတ်လုပ်မှုအကွက်စေ့စေမည့် Automation Logic များနှင့် အဆင့်မြင့် Solutions များကို စဉ်ဆက်မပြတ် ပေါင်းစပ်ပုံဖော်နေသူ ဖြစ်ပါသည်။
              </p>
            </div>

            {/* Micro Stats Counter Box Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-8">
              {coreStats.map((stat, idx) => (
                <div key={idx} className="p-6 rounded-2xl bg-white/[0.01] border border-white/[0.03]">
                  <div className="text-2xl font-black font-mono text-white tracking-tight">{stat.value}</div>
                  <div className="text-[10px] font-mono text-gray-500 mt-1 uppercase tracking-wider">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Premium Technology Control Matrix */}
          <div className="lg:col-span-5 bg-[#050508]/80 border border-white/[0.05] p-8 md:p-10 rounded-[2.5rem] backdrop-blur-xl relative space-y-8">
            <div className="space-y-1">
              <h3 className="text-xs font-mono font-black text-gray-500 tracking-[0.3em] uppercase">ENGINE_STACKS</h3>
              <p className="text-xs text-gray-400 font-mono">လက်ရှိ ပရောဂျက်များနှင့် စနစ်များ တည်ဆောက်ရာတွင် အဓိက အသုံးပြုသည့် နည်းပညာများဖြစ်ပါသည်။</p>
            </div>

            <div className="space-y-6">
              {techStackGroups.map((group, groupIdx) => (
                <div key={groupIdx} className="space-y-3">
                  <h4 className="text-[11px] font-mono font-bold text-gray-500 uppercase tracking-widest flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-500/40" />
                    {group.category}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {group.techs.map((tech, techIdx) => (
                      <span 
                        key={techIdx}
                        className="text-xs font-mono text-gray-300 px-3.5 py-1.5 rounded-xl bg-white/[0.02] border border-white/[0.06] transition-colors hover:border-purple-500/30 hover:text-white"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Glowing Accent Ring Backing */}
            <div className="absolute -inset-px z-[-1] rounded-[2.6rem] bg-gradient-to-b from-white/5 to-transparent opacity-50" />
          </div>

        </div>

      </div>

      <style jsx global>{`
        .bg-gradient-radial {
          background-image: radial-gradient(var(--tw-gradient-stops));
        }
      `}</style>
    </main>
  );
}