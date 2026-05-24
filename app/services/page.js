'use client';

// --- Custom Service Card Component (Pure CSS Premium Engine) ---
const ServiceCard = ({ service }) => {
  return (
    <div
      style={{ '--hover-glow': service.glowColor }}
      className="group relative min-h-[290px] w-full rounded-[2.5rem] bg-white/[0.02] border border-white/[0.05] p-1 
                 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]
                 hover:-translate-y-2 hover:scale-[1.01] hover:border-white/20 hover:bg-[var(--hover-glow)]"
    >
      <div className="flex h-full w-full flex-col justify-between rounded-[2.3rem] bg-[#050508]/90 p-8 backdrop-blur-xl 
                      transition-colors duration-500 group-hover:bg-[#07070d]/60">
        
        {/* Top Section: Icon & Accent Badge */}
        <div className="flex items-start justify-between">
          <div className={`p-4 rounded-2xl bg-white/[0.03] border border-white/5 
                          transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]
                          group-hover:scale-110 group-hover:bg-white/[0.06] ${service.textColor}`}>
            {service.icon}
          </div>
          <span className="text-[9px] font-mono font-bold text-gray-600 border border-white/5 rounded-full px-3 py-1 bg-white/[0.01]">
            {service.tag}
          </span>
        </div>

        {/* Middle Section: Content Area */}
        <div className="mt-8 space-y-3">
          <h3 className="text-xl font-bold tracking-tight text-white transition-colors duration-300 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-400">
            {service.title}
          </h3>
          <p className="text-xs text-gray-400 leading-relaxed font-mono">
            {service.description}
          </p>
        </div>

        {/* Bottom Section: Core Tech Specs Stack */}
        <div className="mt-8 pt-5 border-t border-white/[0.04] flex flex-wrap gap-2">
          {service.stack.map((tech, idx) => (
            <span 
              key={idx} 
              className="text-[9px] font-mono font-semibold px-2.5 py-1 rounded-md bg-white/[0.03] border border-white/[0.05] text-gray-400 transition-colors duration-300 group-hover:border-white/10 group-hover:text-gray-300"
            >
              {tech}
            </span>
          ))}
        </div>

      </div>

      {/* Glow Backing Shadow Frame */}
      <div className={`absolute -inset-1 z-[-1] rounded-[2.7rem] bg-gradient-to-br ${service.color} 
                      opacity-0 blur-2xl transition-all duration-500 group-hover:opacity-10`} />
    </div>
  );
};

// --- Main Services Page Component ---
export default function ServicesPage() {
  const serviceTiers = [
    {
      title: "SOFTWARE ENGINEERING & CORE DEVELOPMENT",
      services: [
        {
          title: "Custom Web Architecture",
          tag: "NEXT_GEN_WEB",
          description: "// React 19 နှင့် Next.js တို့ကို အသုံးပြုပြီး စွမ်းဆောင်ရည် အမြင့်မားဆုံးနှင့် လုံခြုံမှုအရှိဆုံး လုပ်ငန်းသုံး Custom Web Application များကို အောက်ခြေမှစတင်၍ ရေးဆွဲပေးခြင်း။",
          color: "from-cyan-500 to-blue-500",
          textColor: "text-cyan-400",
          glowColor: "rgba(6,182,212,0.02)",
          stack: ["Next.js", "React 19", "Tailwind CSS", "UX Architecture"],
          icon: <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><polygon points="12 2 2 7 12 12 22 7 12 2" /><polygon points="2 17 12 22 22 17" /><polygon points="2 12 12 17 22 12" /></svg>
        },
        {
          title: "Django API Gateways",
          tag: "BACKEND_LOGIC",
          description: "// လုပ်ငန်းသုံး Mobile App များနှင့် Web Frontends များအတွက် ခိုင်မာတောင့်တင်းပြီး ပမာဏကြီးမားသော ဒေတာများကို သယ်ယူပို့ဆောင်ပေးနိုင်မည့် Django REST API စနစ်များ တည်ဆောက်ခြင်း။",
          color: "from-emerald-400 to-teal-500",
          textColor: "text-emerald-400",
          glowColor: "rgba(16,185,129,0.02)",
          stack: ["Django Python", "REST Framework", "PostgreSQL", "JWT Auth"],
          icon: <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><ellipse cx="12" cy="5" rx="9" ry="3" /><path d="M3 5V19A9 3 0 0 0 21 19V5" /><path d="M3 12A9 3 0 0 0 21 12" /></svg>
        },
        {
          title: "Cross-Platform Mobile Apps",
          tag: "MOBILE_ENGINES",
          description: "// iOS ရော Android စက်နှစ်ခုစလုံးတွင် Native စွမ်းဆောင်ရည်အတိုင်း ချောမွေ့စွာ လည်ပတ်နိုင်ပြီး Push Notifications နှင့် GPS Features များပါဝင်မည့် Mobile Apps များ ဖန်တီးပေးခြင်း။",
          color: "from-sky-500 to-indigo-500",
          textColor: "text-sky-400",
          glowColor: "rgba(14,165,233,0.02)",
          stack: ["Android App", "iOS App", "Mobile UI/UX", "App Store Ready"],
          icon: <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="5" y="2" width="14" height="20" rx="2" ry="2" /><line x1="12" y1="18" x2="12.01" y2="18" /></svg>
        },
        {
          title: "Odoo ERP Solutions",
          tag: "BUSINESS_LOGIC",
          description: "// လုပ်ငန်းခွင်တွင်း စာရင်းဇယားများ၊ ကုန်ပစ္စည်းများနှင့် HR Logic များ တစ်နေရာတည်းတွင် အချိတ်အဆက်မိမိ လည်ပတ်နိုင်ရန် Odoo Ecosystem ကို Custom ရေးဆွဲပြင်ဆင်ပေးခြင်း။",
          color: "from-indigo-500 to-purple-500",
          textColor: "text-indigo-400",
          glowColor: "rgba(99,102,241,0.02)",
          stack: ["Odoo ERP", "Python Core", "Custom Modules", "Database Sync"],
          icon: <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" /><polyline points="14 2 14 8 20 8" /><path d="M16 13H8" /><path d="M16 17H8" /></svg>
        }
      ]
    },
    {
      title: "ENTERPRISE PLATFORMS & CMS SOLUTIONS",
      services: [
        {
          title: "Corporate Business Websites",
          tag: "BRAND_IDENTITY",
          description: "// ကုမ္ပဏီများနှင့် လုပ်ငန်းကြီးများ၏ Brand Profile ကို ကမ္ဘာ့အဆင့်မီ ခန့်ညားထည်ဝါပြီး လူယုံကြည်မှု တက်လာစေမည့် Corporate ဝဘ်ဆိုက်ကြီးများကို စိတ်ကြိုက်ပုံဖော်ပေးခြင်း။",
          color: "from-violet-500 to-purple-500",
          textColor: "text-violet-400",
          glowColor: "rgba(139,92,246,0.02)",
          stack: ["Corporate UI", "SEO Optimization", "Lead Generation", "Speed Core"],
          icon: <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" /></svg>
        },
        {
          title: "Advanced E-Commerce Platforms",
          tag: "DIGITAL_STORE",
          description: "// ပစ္စည်းစာရင်းထိန်းချုပ်စနစ် (Inventory)၊ စျေးဝယ်ခြင်းတောင်း (Cart) နှင့် မြန်မာပြည်တွင်း Payment Gateways များ အပြည့်အစုံပါဝင်မည့် ကုန်အရောင်းအဝယ် ဝဘ်ဆိုက်များ။",
          color: "from-fuchsia-500 to-pink-500",
          textColor: "text-fuchsia-400",
          glowColor: "rgba(217,70,239,0.02)",
          stack: ["Shopping Cart", "Payment Gateways", "Order Tracking", "Invoice Engine"],
          icon: <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" /><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" /></svg>
        },
        {
          title: "Learning Management Systems (LMS)",
          tag: "EDU_TECH",
          description: "// ကျောင်းများနှင့် သင်န်းကျောင်းများအတွက် ကိုယ်ပိုင် Video Lessons ဗီဒီယိုသင်ခန်းစာများ၊ Quizzes မေးခွန်းများနှင့် အောင်လက်မှတ်ထုတ်ပေးနိုင်မည့် ပညာရေး Portal များ တည်ဆောက်ခြင်း။",
          color: "from-rose-500 to-orange-500",
          textColor: "text-rose-400",
          glowColor: "rgba(244,63,94,0.02)",
          stack: ["Video Streaming", "Student Portal", "Quiz Engines", "Certification"],
          icon: <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" /></svg>
        },
        {
          title: "WordPress Cloud CMS Solutions",
          tag: "FAST_DEPLOYMENT",
          description: "// အချိန်တိုအတွင်း သပ်သပ်ရပ်ရပ်နှင့် ကုန်ကျစရိတ် သက်သာစွာဖြင့် လုပ်ငန်းသုံး အချက်အလက်များကို ပိုင်ရှင်ကိုယ်တိုင် လွယ်ကူစွာ Update လုပ်နိုင်မည့် WordPress စနစ်များ။",
          color: "from-amber-500 to-orange-500",
          textColor: "text-amber-400",
          glowColor: "rgba(245,158,11,0.02)",
          stack: ["WordPress CMS", "Elementor Pro", "SEO Framework", "Secure Cloud"],
          icon: <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="10" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg>
        }
      ]
    }
  ];

  const workingSteps = [
    {
      num: "01",
      title: "Discovery & Blueprint",
      description: "လုပ်ငန်းလိုအပ်ချက်များကို သေသေချာချာ ဆွေးနွေးပြီး Architecture ဒီဇိုင်းနှင့် ပရောဂျက် Blueprint လမ်းပြမြေပုံကို စတင်အချောသတ်ပါတယ်။",
      borderGlow: "group-hover:border-cyan-500/30",
      textAccent: "text-cyan-400"
    },
    {
      num: "02",
      title: "Development & Engine Sync",
      description: "သတ်မှတ်ထားတဲ့ Tech Stack (Next.js, Django သို့မဟုတ် Odoo) ကို အသုံးပြုပြီး သန့်ရှင်းမြန်ဆန်တဲ့ High-Quality ကုဒ်များကို စတင်ရေးသားပါတယ်။",
      borderGlow: "group-hover:border-emerald-500/30",
      textAccent: "text-emerald-400"
    },
    {
      num: "03",
      title: "Strict Quality Assurance",
      description: "စနစ်တစ်ခုလုံးတွင် ချို့ယွင်းချက် (Bugs) မရှိစေရန်နှင့် Speed စွမ်းဆောင်ရည် အကောင်းဆုံးရစေရန် အဆင့်ဆင့် စစ်ဆေးမှုများ ပြုလုပ်ပါတယ်။",
      borderGlow: "group-hover:border-indigo-500/30",
      textAccent: "text-indigo-400"
    },
    {
      num: "04",
      title: "Secure Deployment",
      description: "အချောသတ်စနစ်ကို Cloud Production Servers (သို့မဟုတ် VPS) ပေါ်သို့ စိတ်ချရစွာ တင်ပေးပြီး ရေရှည်ထိန်းသိမ်းမှုများ စတင်ပါတယ်။",
      borderGlow: "group-hover:border-purple-500/30",
      textAccent: "text-purple-400"
    }
  ];

  return (
    <main className="min-h-screen w-full py-24 px-6 md:px-16 bg-[#010103] relative overflow-hidden">
      
      {/* 🌌 High-Performance Background Radial Gradients */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/3 w-[1000px] h-[1000px] bg-gradient-radial from-blue-500/5 to-transparent blur-[140px] opacity-40" />
        <div className="absolute bottom-1/4 right-1/3 w-[1000px] h-[1000px] bg-gradient-radial from-purple-500/5 to-transparent blur-[140px] opacity-30" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#111115_1px,transparent_1px),linear-gradient(to_bottom,#111115_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30" />
      </div>

      <div className="max-w-[1400px] mx-auto relative z-10">
        
        {/* --- Header Section --- */}
        <div className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-12 border-b border-white/[0.04] pb-16">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
            </div>
            <h1 className="text-6xl md:text-9xl font-black tracking-tighter text-white leading-none">
              EXPERT <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-100 via-gray-400 to-gray-800">SERVICES</span>
            </h1>
          </div>
          <div className="max-w-md border-l-2 border-emerald-500/20 pl-6">
            <p className="text-gray-500 text-xs md:text-sm leading-relaxed font-mono">
              // Solutions Registry: ကုန်ထုတ်လုပ်မှု လုပ်ငန်းခွင်သုံး ERP စနစ်များ၊ စွမ်းဆောင်ရည်မြင့် စိတ်ကြိုက်ဝဘ်ဆိုက်များနှင့် ခိုင်မာတောင့်တင်းသော Backend Cloud Infrastructure ဗိသုကာပညာရပ်များကို ထိရောက်စွာ ပံ့ပိုးပေးနိုင်သည်။
            </p>
          </div>
        </div>

        {/* --- Premium 2-Tier 4-Column Matrix Grid --- */}
        <div className="space-y-28">
          {serviceTiers.map((tier, tierIdx) => (
            <div key={tierIdx} className="space-y-10">
              
              {/* Category Line Tracking Header */}
              <div className="flex items-center gap-6">
                <span className="text-xs font-mono font-black text-gray-500 tracking-[0.4em] uppercase">
                  {tier.title}
                </span>
                <div className="h-[1px] flex-1 bg-gradient-to-r from-white/10 via-white/[0.02] to-transparent" />
              </div>

              {/* 4 Columns Matrix Grid per Tier */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-8">
                {tier.services.map((service, index) => (
                  <ServiceCard key={index} service={service} />
                ))}
              </div>

            </div>
          ))}
        </div>

        {/* --- 🛠️ WORKING PROCESS SECTION (NEW) --- */}
        <div className="mt-40 space-y-14">
          
          {/* Section Divider Line & Title */}
          <div className="flex items-center gap-6">
            <span className="text-xs font-mono font-black text-gray-500 tracking-[0.4em] uppercase">
              EXECUTION_ENGINE // WORKING PROCESS
            </span>
            <div className="h-[1px] flex-1 bg-gradient-to-r from-white/10 via-white/[0.02] to-transparent" />
          </div>

          {/* 4 Steps Timeline Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8 relative">
            {workingSteps.map((step, idx) => (
              <div 
                key={idx} 
                className={`group relative p-8 rounded-[2rem] bg-white/[0.01] border border-white/[0.03] transition-all duration-500 ${step.borderGlow}`}
              >
                {/* Step Counter Badge */}
                <div className="flex justify-between items-start">
                  <span className={`text-4xl font-black font-mono tracking-tighter ${step.textAccent} opacity-40 group-hover:opacity-100 transition-opacity duration-500`}>
                    {step.num}
                  </span>
                  <div className="h-1.5 w-1.5 rounded-full bg-white/10 group-hover:bg-white/40 transition-colors" />
                </div>

                {/* Step Content */}
                <div className="mt-8 space-y-2">
                  <h4 className="text-md font-bold text-white tracking-tight group-hover:text-gray-200 transition-colors">
                    {step.title}
                  </h4>
                  <p className="text-xs text-gray-500 leading-relaxed font-mono group-hover:text-gray-400 transition-colors">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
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