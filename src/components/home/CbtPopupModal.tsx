"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Monitor, Smartphone, Sparkles, Download, ArrowRight, ShieldCheck, CheckCircle2 } from "lucide-react";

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

  const winDownloadUrl = "/cbt/MIITJEE-CBT-Exam-Setup.exe";
  const apkDownloadUrl = "/cbt/MIITJEE-CBT-Exam.apk";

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
                <span>NEW RELEASE • LIVE TODAY (2ND AUGUST 2026)</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-black font-heading leading-tight text-white">
                MIITJEE Digital <br />
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 via-amber-400 to-yellow-500">
                  CBT Exam Software Live!
                </span>
              </h3>

              <p className="text-gray-300 font-sans text-xs sm:text-sm leading-relaxed max-w-sm mx-auto">
                Official Computer-Based Test Series launched for MIITJEE students. Take live NTA JEE & NEET exams on your PC or Mobile device.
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
                <span>Available for Windows 10/11 Desktop PC & Android Smartphones</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3 relative z-10">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Windows Download */}
                <a
                  href={winDownloadUrl}
                  download="MIITJEE-CBT-Exam-Setup.exe"
                  className="flex items-center justify-center gap-2 px-4 py-3 bg-[#1C1CA5] hover:bg-[#2828c2] text-white text-xs font-bold font-heading rounded-xl transition-all shadow-lg border border-blue-400/30 hover:scale-[1.02] active:scale-[0.98]"
                >
                  <Monitor className="w-4 h-4 text-yellow-300" />
                  <span>Windows (.exe)</span>
                  <Download className="w-3.5 h-3.5 ml-auto text-blue-200" />
                </a>

                {/* Android Download */}
                <a
                  href={apkDownloadUrl}
                  download="MIITJEE-CBT-Exam.apk"
                  className="flex items-center justify-center gap-2 px-4 py-3 bg-[#00875A] hover:bg-[#00a36c] text-white text-xs font-bold font-heading rounded-xl transition-all shadow-lg border border-emerald-400/30 hover:scale-[1.02] active:scale-[0.98]"
                >
                  <Smartphone className="w-4 h-4 text-yellow-300" />
                  <span>Android (.apk)</span>
                  <Download className="w-3.5 h-3.5 ml-auto text-emerald-200" />
                </a>
              </div>

              {/* View Section CTA */}
              <button
                onClick={scrollToCbtSection}
                className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-yellow-400 to-amber-500 hover:from-yellow-300 hover:to-amber-400 text-slate-950 text-sm font-black font-heading rounded-xl transition-all shadow-lg shadow-yellow-500/20 hover:scale-[1.01]"
              >
                <span>Go to CBT Software Page</span>
                <ArrowRight className="w-4 h-4" />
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
