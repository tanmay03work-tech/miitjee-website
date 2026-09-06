"use client";

import { motion } from "framer-motion";
import { 
  Globe, 
  Monitor, 
  Smartphone, 
  Sparkles, 
  CheckCircle2, 
  BarChart3, 
  Clock, 
  ShieldCheck, 
  Zap, 
  Laptop,
  ArrowRight,
  ExternalLink
} from "lucide-react";

export default function CbtSoftwareSection() {
  const cbtMainUrl = "https://miitjee-mobile.vercel.app";
  const cbtNavigatorUrl = "https://miitjee-mobile.vercel.app/exam/NAVIGTR1";
  const cbtBoosterUrl = "https://miitjee-mobile.vercel.app/exam/BOOSTER1";

  const features = [
    {
      icon: Monitor,
      title: "Real NTA Exam Interface",
      description: "Exact replica of NTA JEE Main, JEE Advanced & NEET test interface with question palette and section switching.",
      color: "text-[#1C1CA5]",
      bg: "bg-blue-50"
    },
    {
      icon: BarChart3,
      title: "Instant AIR & Deep Analytics",
      description: "Get real-time All India Rank (AIR), subject-wise accuracy, percentile prediction, and time spent per question.",
      color: "text-[#23205D]",
      bg: "bg-indigo-50"
    },
    {
      icon: Globe,
      title: "Instant Web Access",
      description: "No heavy downloads or installation required. Open directly on Chrome, Edge, Safari on any device.",
      color: "text-[#1C1CA5]",
      bg: "bg-sky-50"
    },
    {
      icon: ShieldCheck,
      title: "Secure & Fraud-Proof",
      description: "Proctored test mode with automated time sync and result encryption built specifically for MIITJEE Digital students.",
      color: "text-[#23205D]",
      bg: "bg-purple-50"
    }
  ];

  const questionStats = [
    { label: "Answered", count: 42, color: "bg-emerald-500 text-white" },
    { label: "Not Answered", count: 18, color: "bg-rose-500 text-white" },
    { label: "Marked for Review", count: 8, color: "bg-amber-500 text-white" },
    { label: "Not Visited", count: 7, color: "bg-gray-200 text-gray-700" }
  ];

  return (
    <section id="cbt-software" className="py-24 bg-gradient-to-b from-[#0A1128] via-[#101B3B] to-[#0A1128] text-white relative overflow-hidden">
      {/* Background Glow & Mesh Elements */}
      <div 
        className="absolute top-1/4 left-0 w-[600px] h-[600px] rounded-full blur-[150px] opacity-20 pointer-events-none"
        style={{ background: "radial-gradient(circle, #3B82F6 0%, transparent 70%)" }}
      />
      <div 
        className="absolute bottom-10 right-0 w-[600px] h-[600px] rounded-full blur-[150px] opacity-25 pointer-events-none"
        style={{ background: "radial-gradient(circle, #FEFD12 0%, transparent 70%)" }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Top Header Badge & Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-yellow-400/20 to-amber-500/20 border border-yellow-400/40 text-[#FEFD12] rounded-full text-xs md:text-sm font-bold uppercase tracking-wider mb-6 shadow-lg shadow-yellow-500/10"
          >
            <Sparkles className="w-4 h-4 text-[#FEFD12] animate-pulse" />
            <span>MIITJEE Digital • Live CBT Test Series</span>
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-4xl md:text-5xl font-black font-heading tracking-tight mb-6 text-white leading-tight"
          >
            Official CBT Exam Taking Platform <br className="hidden sm:inline" />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#FEFD12] via-yellow-200 to-amber-400">
              Web Portal for Desktop PC & Mobile
            </span>
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-gray-300 text-base md:text-lg leading-relaxed font-sans"
          >
            Prepare for JEE Main, JEE Advanced & NEET on the exact NTA computer-based testing interface. 
            Access the official web portal or launch your batch test directly on any browser.
          </motion.p>
        </div>

        {/* Main Grid: Content & Software Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          
          {/* Left Column: Download/Access Cards & Quick Setup */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-8"
          >
            {/* Access Container */}
            <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <h3 className="text-xl font-bold font-heading text-white">Live CBT Portal & Exam Batches</h3>
                  <p className="text-sm text-gray-400 font-sans">No installation required — Start test directly in your browser</p>
                </div>
                <span className="px-3 py-1 bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-bold rounded-full flex items-center gap-1.5 shrink-0">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  Live Portal
                </span>
              </div>

              {/* Main Action Button: Click here to join miitjee cbt */}
              <div>
                <a
                  href={cbtMainUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative flex items-center justify-between p-5 sm:p-6 bg-gradient-to-r from-[#1C1CA5] via-[#2424b8] to-[#121278] hover:from-[#2626c9] hover:via-[#3232cf] hover:to-[#18189c] text-white rounded-2xl transition-all duration-300 shadow-xl border border-blue-400/40 hover:border-yellow-400/60 hover:scale-[1.02] active:scale-[0.98]"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-white/10 flex items-center justify-center group-hover:bg-[#FEFD12] group-hover:text-[#0A1128] transition-all shadow-inner shrink-0">
                      <Globe className="w-6 h-6 sm:w-7 sm:h-7" />
                    </div>
                    <div>
                      <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FEFD12] uppercase tracking-wider mb-1">
                        <Sparkles className="w-3.5 h-3.5" />
                        Main Web Portal
                      </div>
                      <div className="font-extrabold text-base sm:text-xl font-heading text-white group-hover:text-yellow-200 transition-colors">
                        Click Here to Join MIITJEE CBT
                      </div>
                      <div className="text-xs text-blue-200 mt-1 flex items-center gap-1.5">
                        <span>Desktop PC</span> • <span>Laptop</span> • <span>Mobile</span>
                      </div>
                    </div>
                  </div>
                  <div className="hidden sm:flex w-10 h-10 rounded-xl bg-white/10 items-center justify-center group-hover:bg-yellow-400 group-hover:text-black transition-all shrink-0">
                    <ExternalLink className="w-5 h-5" />
                  </div>
                </a>
              </div>

              {/* Direct Batch Test Links */}
              <div className="space-y-3 pt-2">
                <div className="flex items-center justify-between text-xs font-bold text-gray-300 uppercase tracking-wider">
                  <span>Direct Batch Test Access</span>
                  <span className="text-yellow-400 font-semibold text-[11px] lowercase">1-click launch</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {/* Navigator Batch (75 Qs) */}
                  <a
                    href={cbtNavigatorUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative p-4 rounded-xl bg-gradient-to-br from-amber-500/15 via-yellow-500/10 to-transparent border border-yellow-400/40 hover:border-yellow-400 hover:bg-yellow-400/20 transition-all flex flex-col justify-between shadow-lg"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="px-2 py-0.5 rounded bg-yellow-400 text-black text-[10px] font-black uppercase">
                          JEE (75 Qs)
                        </span>
                        <ExternalLink className="w-3.5 h-3.5 text-yellow-300 group-hover:translate-x-0.5 transition-transform" />
                      </div>
                      <h4 className="font-bold text-sm text-white font-heading group-hover:text-yellow-200">
                        Navigator Batch
                      </h4>
                      <p className="text-[11px] text-gray-300 mt-0.5">
                        Full Length 75 Questions JEE Mock Exam
                      </p>
                    </div>
                    <div className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-yellow-300 group-hover:text-yellow-200">
                      <span>Start Navigator Test</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </a>

                  {/* Booster Batch (180 Qs) */}
                  <a
                    href={cbtBoosterUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative p-4 rounded-xl bg-gradient-to-br from-red-500/15 via-rose-500/10 to-transparent border border-red-400/40 hover:border-red-400 hover:bg-red-400/20 transition-all flex flex-col justify-between shadow-lg"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="px-2 py-0.5 rounded bg-rose-500 text-white text-[10px] font-black uppercase">
                          NEET (180 Qs)
                        </span>
                        <ExternalLink className="w-3.5 h-3.5 text-rose-300 group-hover:translate-x-0.5 transition-transform" />
                      </div>
                      <h4 className="font-bold text-sm text-white font-heading group-hover:text-rose-200">
                        Booster Batch
                      </h4>
                      <p className="text-[11px] text-gray-300 mt-0.5">
                        Full Length 180 Questions NEET Mock Exam
                      </p>
                    </div>
                    <div className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-rose-300 group-hover:text-rose-200">
                      <span>Start Booster Test</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </a>
                </div>
              </div>

              {/* Access Instructions */}
              <div className="pt-2 text-xs text-gray-400 font-sans space-y-2 border-t border-white/5">
                <div className="flex items-center gap-2 text-gray-300 font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-[#FEFD12]" />
                  <span>How to Join CBT:</span>
                </div>
                <ol className="list-decimal list-inside space-y-1.5 pl-1 text-gray-400">
                  <li>Click on <strong className="text-white">Navigator Batch (75 Qs)</strong> or <strong className="text-white">Booster Batch (180 Qs)</strong> to launch your exam directly.</li>
                  <li>Or click <strong className="text-white">"Click Here to Join MIITJEE CBT"</strong> for the main portal.</li>
                  <li>Log in using your registered <strong className="text-[#FEFD12]">Student ID & Password</strong> and start testing in real NTA mode.</li>
                </ol>
              </div>
            </div>

            {/* Quick Features List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {features.map((feat, idx) => {
                const Icon = feat.icon;
                return (
                  <div key={idx} className="p-4 bg-white/5 border border-white/10 rounded-2xl flex items-start gap-3">
                    <div className={`p-2.5 rounded-xl ${feat.bg} ${feat.color} shrink-0`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white mb-1 font-heading">{feat.title}</h4>
                      <p className="text-xs text-gray-400 font-sans leading-relaxed">{feat.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>

          </motion.div>

          {/* Right Column: Software UI Mockup */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-6 relative"
          >
            {/* Outer Mockup Frame */}
            <div className="relative rounded-3xl p-4 md:p-6 bg-gradient-to-b from-gray-800/80 to-gray-900/90 border border-gray-700/60 shadow-2xl shadow-blue-900/40 backdrop-blur-xl overflow-hidden">
              
              {/* Top Window Bar */}
              <div className="flex items-center justify-between border-b border-gray-700/80 pb-4 mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-3.5 h-3.5 rounded-full bg-rose-500" />
                  <div className="w-3.5 h-3.5 rounded-full bg-amber-500" />
                  <div className="w-3.5 h-3.5 rounded-full bg-emerald-500" />
                  <span className="ml-2 text-xs font-mono text-gray-400">MIITJEE Digital CBT Web — NTA Live Test Simulator</span>
                </div>
                <div className="flex items-center gap-2 px-3 py-1 bg-blue-500/20 border border-blue-400/30 rounded-full text-xs font-mono text-blue-300">
                  <Clock className="w-3.5 h-3.5 animate-spin" />
                  <span>Time Left: 02:45:18</span>
                </div>
              </div>

              {/* Inner CBT Interface Mockup */}
              <div className="bg-[#0D1527] border border-gray-800 rounded-2xl p-4 sm:p-6 text-sans text-xs space-y-5">
                
                {/* Exam Title & Subject Header */}
                <div className="flex flex-wrap items-center justify-between gap-2 bg-[#16223B] p-3 rounded-xl border border-gray-700/50">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-yellow-400">JEE MAIN 2026 FULL MOCK #01</span>
                    <h4 className="text-sm font-bold text-white">Section: Physics (Part A)</h4>
                  </div>
                  <div className="flex gap-2">
                    <span className="px-2.5 py-1 bg-emerald-500/20 text-emerald-300 rounded font-semibold text-[11px]">Marks: +4 / -1</span>
                    <span className="px-2.5 py-1 bg-blue-500/20 text-blue-300 rounded font-semibold text-[11px]">Q. 14 of 75</span>
                  </div>
                </div>

                {/* Sample Question Box */}
                <div className="bg-[#111C33] p-4 rounded-xl border border-gray-800 space-y-3">
                  <div className="text-gray-300 font-medium text-xs sm:text-sm leading-relaxed">
                    <strong className="text-white">Q.14:</strong> A particle executes SHM along a straight line with frequency <code className="text-yellow-300 bg-black/40 px-1 py-0.5 rounded">f = 2 Hz</code>. If its maximum velocity is <code className="text-yellow-300 bg-black/40 px-1 py-0.5 rounded">4π m/s</code>, find the amplitude of oscillation.
                  </div>
                  
                  {/* Options */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                    {[
                      { key: "A", val: "1.0 metre", active: true },
                      { key: "B", val: "2.0 metres", active: false },
                      { key: "C", val: "0.5 metres", active: false },
                      { key: "D", val: "4.0 metres", active: false }
                    ].map((opt) => (
                      <div 
                        key={opt.key}
                        className={`p-2.5 rounded-lg border flex items-center gap-2 cursor-pointer transition-colors ${
                          opt.active 
                            ? "bg-blue-600/30 border-blue-500 text-white font-semibold" 
                            : "bg-white/5 border-gray-800 text-gray-400 hover:bg-white/10"
                        }`}
                      >
                        <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${opt.active ? "bg-blue-500 text-white" : "bg-gray-700 text-gray-300"}`}>
                          {opt.key}
                        </span>
                        <span>{opt.val}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Question Palette Summary */}
                <div className="pt-2 border-t border-gray-800">
                  <div className="text-gray-400 font-semibold mb-2 flex items-center justify-between">
                    <span>NTA Question Palette Status</span>
                    <span className="text-[10px] text-gray-500">Auto-saved to cloud</span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {questionStats.map((st, i) => (
                      <div key={i} className="p-2 bg-[#16223B] rounded-lg flex items-center justify-between">
                        <span className="text-gray-400 text-[10px]">{st.label}</span>
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${st.color}`}>{st.count}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Floating Highlight Banner */}
              <div className="mt-4 p-3 bg-gradient-to-r from-yellow-500/20 to-amber-500/20 border border-yellow-500/30 rounded-xl flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 text-yellow-200">
                  <Sparkles className="w-4 h-4 text-yellow-400 shrink-0 animate-pulse" />
                  <span>Start testing now in your browser!</span>
                </div>
                <a 
                  href={cbtMainUrl} 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-1.5 bg-yellow-400 text-black font-bold font-heading rounded-lg hover:bg-yellow-300 transition-colors text-[11px] flex items-center gap-1 shadow-md"
                >
                  <span>Launch CBT</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
