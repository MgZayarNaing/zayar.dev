'use client';

import { useState } from 'react';

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', projectType: 'Custom Web', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Action Server Logic သို့မဟုတ် API သို့ ဤနေရာတွင် ချိတ်ဆက်နိုင်သည်
    console.log("Form Submitted:", formData);
  };

  const contactChannels = [
    {
      title: "Direct Secure Email",
      value: "zayarnaing@dynamixwave.com", // အစ်ကို့ Email အစစ် ပြောင်းထည့်ပါရန်
      textColor: "text-cyan-400",
      icon: <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>
    },
    {
      title: "Telegram Encrypted",
      value: "@zayarnaing_dw", // အစ်ကို့ Telegram Username ပြောင်းထည့်ပါရန်
      textColor: "text-sky-400",
      icon: <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21.13 2.92a2.16 2.16 0 0 1 .44 2.11l-3.3 16.19a2.16 2.16 0 0 1-2.9 1.63l-4.52-1.74-2.5 2.5a1 1 0 0 1-1.63-.73v-3.79l9.31-9.31a.5.5 0 0 0-.7-.71l-11.53 7.21-4.07-1.56a2.16 2.16 0 0 1 .09-4L18.4 3.05a2.16 2.16 0 0 1 2.73-.13z" /></svg>
    },
    {
      title: "Location Matrix",
      value: "Yangon, Myanmar",
      textColor: "text-emerald-400",
      icon: <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
    }
  ];

  return (
    <main className="min-h-screen w-full py-24 px-6 md:px-16 bg-[#010103] relative overflow-hidden">
      
      {/* 🌌 High-Performance Background Radial Gradients */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/3 right-1/4 w-[800px] h-[800px] bg-gradient-radial from-emerald-500/5 to-transparent blur-[120px] opacity-40" />
        <div className="absolute bottom-1/3 left-1/4 w-[800px] h-[800px] bg-gradient-radial from-cyan-500/5 to-transparent blur-[120px] opacity-30" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#111115_1px,transparent_1px),linear-gradient(to_bottom,#111115_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30" />
      </div>

      <div className="max-w-[1400px] mx-auto relative z-10">
        
        {/* --- Header Section --- */}
        <div className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-12 border-b border-white/[0.04] pb-16">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
            </div>
            <h1 className="text-6xl md:text-9xl font-black tracking-tighter text-white leading-none">
              START A <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-100 via-gray-400 to-gray-800">PROJECT</span>
            </h1>
          </div>
          <div className="max-w-md border-l-2 border-cyan-500/20 pl-6">
            <p className="text-gray-500 text-xs md:text-sm leading-relaxed font-mono">
              // Signal Portal: သင်၏ စီးပွားရေးလုပ်ငန်းလိုအပ်ချက်များကို ဖြည့်စွက်ပြီး Encrypted Node မှတစ်ဆင့် ကျွန်ုပ်ထံ တိုက်ရိုက် ပေးပို့နိုင်ပါသည်။ ၂၄ နာရီအတွင်း တုံ့ပြန်ပေးပါမည်။
            </p>
          </div>
        </div>

        {/* --- Main 2-Column Responsive Layout --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* 🏛️ LEFT COLUMN: Core Communication Channels (5 Columns Wide) */}
          <div className="lg:col-span-5 space-y-12">
            <div className="space-y-2">
              <h3 className="text-xs font-mono font-black text-gray-500 tracking-[0.3em] uppercase">DIRECT_COMMS</h3>
              <p className="text-sm text-gray-400 font-mono">အောက်ပါ စနစ်များမှတစ်ဆင့် ကျွန်ုပ်ထံ စာတိုများ တိုက်ရိုက်ပေးပို့၍လည်း ဆွေးနွေးနိုင်ပါသည်။</p>
            </div>

            <div className="space-y-4">
              {contactChannels.map((channel, idx) => (
                <div 
                  key={idx} 
                  className="group relative flex items-center p-6 rounded-3xl bg-white/[0.01] border border-white/[0.04] transition-all duration-300 hover:border-white/10 hover:bg-white/[0.02]"
                >
                  <div className="flex items-center gap-5">
                    <div className={`p-3 rounded-xl bg-white/[0.02] border border-white/5 ${channel.textColor} transition-transform duration-500 group-hover:scale-110`}>
                      {channel.icon}
                    </div>
                    <div>
                      <h4 className="text-xs font-mono text-gray-500 uppercase tracking-wider">{channel.title}</h4>
                      <p className="text-sm font-semibold text-white mt-0.5 select-all">{channel.value}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 📬 RIGHT COLUMN: Cyberpunk Transmission Form (7 Columns Wide) */}
          <div className="lg:col-span-7 bg-[#050508]/80 border border-white/[0.05] p-8 md:p-12 rounded-[2.5rem] backdrop-blur-xl relative">
            
            <form onSubmit={handleSubmit} className="space-y-8">
              
              {/* Row 1: Name and Email */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] font-mono font-bold text-gray-400 tracking-widest uppercase">01 // YOUR_NAME</label>
                  <input 
                    type="text" 
                    required
                    placeholder="e.g. Ko Phyo"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full bg-white/[0.02] border border-white/10 rounded-2xl px-5 py-4 text-sm text-white font-mono placeholder:text-gray-600 focus:outline-none focus:border-cyan-500/50 focus:bg-white/[0.04] transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-mono font-bold text-gray-400 tracking-widest uppercase">02 // EMAIL_ADDRESS</label>
                  <input 
                    type="email" 
                    required
                    placeholder="name@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full bg-white/[0.02] border border-white/10 rounded-2xl px-5 py-4 text-sm text-white font-mono placeholder:text-gray-600 focus:outline-none focus:border-cyan-500/50 focus:bg-white/[0.04] transition-all"
                  />
                </div>
              </div>

              {/* Row 2: Service Selection Selector */}
              <div className="space-y-2">
                <label className="text-[10px] font-mono font-bold text-gray-400 tracking-widest uppercase">03 // PROJECT_ARCHITECTURE</label>
                <select 
                  value={formData.projectType}
                  onChange={(e) => setFormData({...formData, projectType: e.target.value})}
                  className="w-full bg-[#050508] border border-white/10 rounded-2xl px-5 py-4 text-sm text-gray-300 font-mono focus:outline-none focus:border-cyan-500/50 focus:bg-white/[0.04] transition-all appearance-none cursor-pointer"
                >
                  <option value="Custom Web">Custom Web & API Architecture</option>
                  <option value="Mobile App">Cross-Platform Mobile App</option>
                  <option value="Odoo ERP">Odoo ERP Customization</option>
                  <option value="E-Commerce / LMS">E-Commerce & LMS Platform</option>
                  <option value="Corporate / WordPress">Corporate WordPress CMS</option>
                </select>
              </div>

              {/* Row 3: Message Core Area */}
              <div className="space-y-2">
                <label className="text-[10px] font-mono font-bold text-gray-400 tracking-widest uppercase">04 // BRIEF_PROJECT_SUMMARY</label>
                <textarea 
                  rows="4"
                  required
                  placeholder="လုပ်ငန်းအကြောင်းနှင့် လိုအပ်ချက်များကို ဤနေရာတွင် အကျဉ်းချုပ် ရေးသားနိုင်ပါသည်။"
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full bg-white/[0.02] border border-white/10 rounded-3xl px-5 py-4 text-sm text-white font-mono placeholder:text-gray-600 focus:outline-none focus:border-cyan-500/50 focus:bg-white/[0.04] transition-all resize-none leading-relaxed"
                />
              </div>

              {/* Submit Transmit Button */}
              <button 
                type="submit"
                className="w-full relative group overflow-hidden rounded-2xl p-[1px] font-mono font-bold tracking-widest text-xs uppercase transition-transform active:scale-[0.99]"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-blue-500 to-emerald-500 transition-all duration-500 group-hover:rotate-180" />
                <div className="relative bg-[#050508] text-white rounded-[15px] py-4 transition-colors group-hover:bg-[#050508]/10 flex items-center justify-center gap-2">
                  <span>TRANSMIT SIGNAL</span>
                  <svg className="h-4 w-4 transform transition-transform group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
                </div>
              </button>

            </form>

            {/* Glowing Accent Ring for Form */}
            <div className="absolute -inset-px z-[-1] rounded-[2.6rem] bg-gradient-to-b from-white/10 to-transparent opacity-50" />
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