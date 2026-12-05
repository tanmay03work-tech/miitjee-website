"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Sparkles, ArrowRight, CheckCircle2, Globe, ExternalLink, Download } from "lucide-react";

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

  const cbtWebPortalUrl = "https://miitjee-mobile.vercel.app";
  const cbtDesktopAppUrl = "/cbt/MIITJEE-CBT-Setup.exe";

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
            <div className="relative z-10 text-center space-y-3 mb-6">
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
                Official Computer-Based Test Series launched for MIITJEE students. Take live NTA JEE & NEET exams directly on your web browser.
              </p>
            </div>

            {/* Features Bullet List */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-4 mb-6 space-y-2.5 text-xs text-gray-200">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Real NTA exam screen simulation with timing & review system</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Instant All India Rank, scorecard & subject-wise speed analysis</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Works smoothly on Desktop PC, Laptop, Tablet & Mobile browsers</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3 relative z-10">
              {/* Primary Join Button */}
              <a
                href={cbtWebPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2.5 px-6 py-4 bg-gradient-to-r from-[#FEFD12] via-yellow-400 to-amber-500 hover:from-yellow-300 hover:to-amber-400 text-slate-950 text-base font-black font-heading rounded-2xl transition-all shadow-xl shadow-yellow-500/25 hover:scale-[1.02] active:scale-[0.98]"
              >
                <Globe className="w-5 h-5 text-slate-950 shrink-0" />
                <span>Click Here to Join MIITJEE CBT</span>
                <ExternalLink className="w-4 h-4 text-slate-950 shrink-0 ml-0.5" />
              </a>

              {/* Desktop App Download */}
              <a
                href={cbtDesktopAppUrl}
                download
                className="w-full flex items-center justify-center gap-2.5 px-6 py-3 bg-white/10 hover:bg-white/15 border border-yellow-400/40 hover:border-yellow-400 text-white text-sm font-bold font-heading rounded-2xl transition-all"
              >
                <Download className="w-4 h-4 text-[#FEFD12] shrink-0" />
                <span>Download Desktop App (Windows)</span>
              </a>

              {/* View Section CTA */}
              <button
                onClick={scrollToCbtSection}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-white/10 hover:bg-white/15 text-gray-300 hover:text-white text-xs font-semibold rounded-xl transition-colors border border-white/10"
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
