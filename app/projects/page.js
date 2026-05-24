'use client';

import { useState } from 'react';

export default function ProjectsPage() {
  const [activeTab, setActiveTab] = useState("All");
  const categories = ["All", "Business", "E-commerce", "Infrastructure", "FinTech", "Web3", "AI-Systems"];
  
  const projects = [
    { title: "E-Commerce Microservices Engine", category: "E-commerce", desc: "High-Traffic စနစ်များအတွက် Microservices Engine။", image: "/p1.jpg", demo: "#", github: "#", tech: ["Node.js", "RabbitMQ"] },
  ];

  const filteredProjects = activeTab === "All" ? projects : projects.filter(p => p.category === activeTab);

  return (
    <main className="min-h-screen bg-[#010103] text-white">
      
      {/* 1. HERO SECTION (With Cyberpunk Grid) */}
      <section className="relative py-32 px-12 md:px-24 border-b border-white/10 overflow-hidden">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff10_1px,transparent_1px),linear-gradient(to_bottom,#ffffff10_1px,transparent_1px)] bg-[size:4rem_4rem]" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#010103]" />
        </div>

        <div className="relative z-10">
          <h1 className="text-[12vw] font-black leading-[0.8] tracking-[-0.05em] mb-12">
            ENGINEERED<br/>
            <span className="text-transparent stroke-white" style={{WebkitTextStroke: '1px white'}}>MASTERPIECES</span>
          </h1>
          <p className="max-w-xl text-gray-400 border-l border-white/10 pl-6">
            Frontend Visual Artistry မျှသာမဟုတ်ဘဲ ပမာဏကြီးမားလှသော Data စီးဆင်းမှုများကို 
            ထိန်းကျောင်းနိုင်သည့် Full-Stack Architecture များ။
          </p>
        </div>
      </section>

      {/* 2. FILTER SECTION (Scrollbar Hidden) */}
      <section className="py-20 px-6">
        <style jsx global>{`
          .hide-scroll::-webkit-scrollbar { display: none; }
          .hide-scroll { -ms-overflow-style: none; scrollbar-width: none; }
        `}</style>
        <div className="flex gap-3 overflow-x-auto pb-4 max-w-full justify-start md:justify-center hide-scroll">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-8 py-3 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] whitespace-nowrap transition-all border ${
                activeTab === cat 
                ? "bg-white text-black border-white" 
                : "border-white/10 hover:border-white/30 text-gray-500"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* 3. SHOWCASE */}
      <div className="max-w-7xl mx-auto px-6 md:px-24 py-10 space-y-32">
        {filteredProjects.map((p, i) => (
          <div key={i} className="grid md:grid-cols-2 gap-16 items-center">
            <div className="group relative aspect-video bg-white/5 rounded-2xl overflow-hidden border border-white/10">
              <img src={p.image} alt={p.title} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="space-y-6">
              <span className="text-[10px] font-mono text-cyan-500 uppercase tracking-[0.3em]">{p.category}</span>
              <h3 className="text-4xl font-bold">{p.title}</h3>
              <p className="text-gray-400 leading-relaxed font-light">{p.desc}</p>
              <div className="flex gap-8 pt-4">
                <a href={p.demo} className="text-[10px] uppercase tracking-widest hover:text-cyan-400 border-b border-white/10 hover:border-cyan-400">Live Demo</a>
                <a href={p.github} className="text-[10px] uppercase tracking-widest hover:text-cyan-400 border-b border-white/10 hover:border-cyan-400">Source Code</a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}