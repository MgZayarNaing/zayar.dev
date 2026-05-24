'use client';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#010103] text-white selection:bg-cyan-500">

      {/* 1. HERO SECTION: Typography & Portrait */}
      <section className="min-h-screen flex flex-col justify-center px-12 md:px-24 relative overflow-hidden">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Typography Focus */}
          <div>
            <h1 className="text-[12vw] font-bold leading-[0.8] tracking-[-0.05em] mb-12">
              ZAYAR<br />
              <span className="text-transparent stroke-white" style={{ WebkitTextStroke: '1px white' }}>NAING</span>
            </h1>
            <div className="flex gap-12 text-[10px] font-mono uppercase tracking-[0.4em] text-gray-500">
              <span>Software Engineer</span>
              <span>System Architect</span>
            </div>
          </div>

          {/* Right Portrait */}
          <div className="relative aspect-[3/4] w-full max-w-md ml-auto border border-white/10 p-2">
            <img
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80"
              alt="Zayar Naing"
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
            />
          </div>
        </div>
      </section>

      {/* 2. ENGINEERING PHILOSOPHY */}
      <section className="px-12 md:px-24 py-32 border-t border-white/10">
        <h2 className="text-[10px] uppercase tracking-[0.5em] text-gray-600 mb-20 text-center">Engineering Philosophy</h2>
        <div className="grid md:grid-cols-3 gap-12 max-w-6xl mx-auto">
          {[
            { title: "Stability First", desc: "Architecture တစ်ခုမှာ လှပမှုထက် ခိုင်ခံ့မှု (Robustness) က အဓိကပါ။ မည်သည့် Load အောက်တွင်မဆို စနစ်တကျ လည်ပတ်နိုင်မည့် Backend ကို တည်ဆောက်ပါတယ်။" },
            { title: "Clean Efficiency", desc: "ကုဒ်တွေက ရှင်းလင်းနေရမယ်။ Performance ကို ထိခိုက်စေမည့် မလိုအပ်သော Logic များကို ဖယ်ရှားပြီး အမြန်ဆုံး Response Time ရရှိအောင် လုပ်ဆောင်ပါတယ်။" },
            { title: "Growth Ready", desc: "ယနေ့တည်ဆောက်လိုက်သော စနစ်သည် နောင်တစ်ချိန်တွင် အလွယ်တကူ Scale လုပ်နိုင်ရမည်။ Modular Design စနစ်ဖြင့် ရေရှည်အတွက် ပြင်ဆင်ထားပါတယ်။" }
          ].map((item, i) => (
            <div key={i} className="text-center space-y-4">
              <div className="text-cyan-500 font-mono text-[10px]">0{i + 1}</div>
              <h3 className="text-xl font-bold">{item.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. TECHNICAL FOCUS */}
      <section className="px-12 md:px-24 py-32 border-t border-white/10">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-24 items-center">
          <div className="space-y-8">
            <h2 className="text-4xl font-bold">Technical <br /> Focus</h2>
            <p className="text-gray-400 font-mono text-sm">လက်ရှိ နည်းပညာနယ်ပယ်တွင် အလေးပေး လုပ်ဆောင်နေသော အဓိက ကဏ္ဍများ။</p>
          </div>

          <div className="space-y-12">
            {[
              { title: "System Architecture", desc: "High-traffic platform များအတွက် Scalable ဖြစ်သော Backend စနစ်များကို ဒီဇိုင်းထုတ်ခြင်း။" },
              { title: "UI/UX Engineering", desc: "မြန်ဆန်ပြီး အသုံးပြုရ လွယ်ကူသော Premium Digital Experience များကို Next.js ဖြင့် ဖန်တီးခြင်း။" },
              { title: "Strategic Mentorship", desc: "Next Generation Software Engineer များကို နည်းပညာပိုင်းဆိုင်ရာ လမ်းညွှန်မှုများ ပေးခြင်း။" }
            ].map((item, i) => (
              <div key={i} className="group border-b border-white/10 pb-8 hover:border-cyan-500 transition-colors">
                <span className="text-[10px] text-gray-600 font-mono italic">NODE_0{i + 1}</span>
                <h3 className="text-2xl font-bold mt-2 group-hover:text-cyan-400 transition-colors">{item.title}</h3>
                <p className="mt-4 text-gray-500 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>



    </main>
  );
}