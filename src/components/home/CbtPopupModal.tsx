"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Sparkles, ArrowRight, CheckCircle2, Globe, ExternalLink } from "lucide-react";

export default function CbtPopupModal() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Show popup shortly after entrance if not closed in current session
    const hasSeen = sessionStorage.getItem("miitjee_cbt_modal_dismissed");
    if (!hasSeen) {
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 1200);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    sessionStorage.setItem("miitjee_cbt_modal_dismissed", "true");
  };

  const scrollToCbtSection = () => {
    handleClose();
    const elem = document.getElementById("cbt-software");
    if (elem) {
      elem.scrollIntoView({ behavior: "smooth" });
    }
  };

  const cbtMainUrl = "https://miitjee-mobile.vercel.app";
  const cbtNavigatorUrl = "https://miitjee-mobile.vercel.app/exam/NAVIGTR1";
  const cbtBoosterUrl = "https://miitjee-mobile.vercel.app/exam/BOOSTER1";

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-md transition-opacity"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full max-w-lg bg-gradient-to-b from-[#0F172A] via-[#1E293B] to-[#0F172A] text-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-yellow-400/30 overflow-hidden z-10 my-auto"
          >
            {/* Background Glow */}
            <div 
              className="absolute -top-20 -right-20 w-64 h-64 bg-yellow-400/15 rounded-full blur-3xl pointer-events-none"
            />
            <div 
              className="absolute -bottom-20 -left-20 w-64 h-64 bg-blue-600/20 rounded-full blur-3xl pointer-events-none"
            />

            {/* Close Button */}
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-gray-300 hover:text-white transition-colors z-20"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Content Header */}
            <div className="relative z-10 text-center space-y-3 mb-5">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-yellow-400/20 border border-yellow-400/40 text-[#FEFD12] rounded-full text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 animate-pulse text-[#FEFD12]" />
                <span>ONLINE CBT EXAM PORTAL LIVE</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-black font-heading leading-tight text-white">
                MIITJEE Digital <br />
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 via-amber-400 to-yellow-500">
                  CBT Exam Portal Live!
                </span>
              </h3>

              <p className="text-gray-300 font-sans text-xs sm:text-sm leading-relaxed max-w-sm mx-auto">
                Official Computer-Based Test Series for MIITJEE students. Take live NTA JEE & NEET exams directly in your browser.
              </p>
            </div>

            {/* Direct Batch Test Quick Links */}
            <div className="space-y-2 mb-4 relative z-10">
              <div className="text-[11px] font-bold text-gray-300 uppercase tracking-wider text-center">
                Launch Batch Mock Test Directly:
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                {/* Navigator Batch (75 Qs) */}
                <a
                  href={cbtNavigatorUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-yellow-400/10 border border-yellow-400/40 hover:border-yellow-400 hover:bg-yellow-400/20 transition-all text-left flex flex-col justify-between group"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black uppercase text-yellow-400 bg-yellow-400/20 px-1.5 py-0.5 rounded">
                      JEE • 75 Qs
                    </span>
                    <ExternalLink className="w-3 h-3 text-yellow-300 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                  <div className="font-bold text-xs text-white font-heading mt-2 group-hover:text-yellow-200">
                    Navigator Batch
                  </div>
                </a>

                {/* Booster Batch (180 Qs) */}
                <a
                  href={cbtBoosterUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-rose-500/10 border border-red-400/40 hover:border-red-400 hover:bg-red-400/20 transition-all text-left flex flex-col justify-between group"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black uppercase text-rose-300 bg-rose-500/20 px-1.5 py-0.5 rounded">
                      NEET • 180 Qs
                    </span>
                    <ExternalLink className="w-3 h-3 text-rose-300 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                  <div className="font-bold text-xs text-white font-heading mt-2 group-hover:text-rose-200">
                    Booster Batch
                  </div>
                </a>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2.5 relative z-10">
              {/* Primary Join Button (Main Portal) */}
              <a
                href={cbtMainUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 px-5 py-3.5 bg-gradient-to-r from-[#FEFD12] via-yellow-400 to-amber-500 hover:from-yellow-300 hover:to-amber-400 text-slate-950 text-sm sm:text-base font-black font-heading rounded-2xl transition-all shadow-xl shadow-yellow-500/25 hover:scale-[1.02] active:scale-[0.98]"
              >
                <Globe className="w-4 h-4 sm:w-5 sm:h-5 text-slate-950 shrink-0" />
                <span>Enter Main CBT Portal</span>
                <ExternalLink className="w-4 h-4 text-slate-950 shrink-0 ml-0.5" />
              </a>

              {/* View Section CTA */}
              <button
                onClick={scrollToCbtSection}
                className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/15 text-gray-300 hover:text-white text-xs font-semibold rounded-xl transition-colors border border-white/10"
              >
                <span>Learn More About CBT Features</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Footer note */}
            <div className="mt-4 text-center">
              <button
                onClick={handleClose}
                className="text-[11px] text-gray-400 hover:text-white underline transition-colors"
              >
                Dismiss & Continue to Website
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
