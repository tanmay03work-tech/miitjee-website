import Link from 'next/link';
import { Sparkles, Globe, ExternalLink, ArrowRight, BookOpen, Monitor, Award } from 'lucide-react';

export const metadata = {
  title: 'Test Series & CBT Portal | MIITJEE',
  description: 'Join the MIITJEE Online CBT Portal and Mock Test Series for JEE and NEET preparation.',
};

export default function TestSeriesHubPage() {
  const cbtMainUrl = "https://miitjee-mobile.vercel.app";
  const cbtNavigatorUrl = "https://miitjee-mobile.vercel.app/exam/NAVIGTR1";
  const cbtBoosterUrl = "https://miitjee-mobile.vercel.app/exam/BOOSTER1";

  return (
    <div className="min-h-screen bg-slate-50 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-blue-100 text-[#1C1CA5] rounded-full text-xs font-bold font-sans uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#1C1CA5]" />
            <span>Official MIITJEE Testing Portal</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#23205D] font-heading mb-4">
            MIITJEE Test Series & CBT
          </h1>
          <p className="text-base sm:text-lg text-slate-600 font-sans">
            Evaluate your real exam readiness with our NTA-pattern Computer-Based Tests (CBT) and faculty-curated mock papers.
          </p>
        </div>

        {/* Featured Card: Live CBT Online Portal */}
        <div className="bg-gradient-to-br from-[#0A1128] via-[#101B3B] to-[#0A1128] rounded-3xl p-6 sm:p-10 text-white shadow-xl border border-blue-900/40 relative overflow-hidden">
          <div 
            className="absolute top-0 right-0 w-96 h-96 bg-yellow-400/10 rounded-full blur-3xl pointer-events-none"
          />
          <div 
            className="absolute bottom-0 left-0 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl pointer-events-none"
          />

          <div className="relative z-10 grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <span className="px-3 py-1 bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-bold rounded-full inline-flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Live Online Testing
              </span>
              <h2 className="text-2xl sm:text-3xl font-black font-heading text-white">
                Official CBT Exam Simulator
              </h2>
              <p className="text-sm text-gray-300 font-sans leading-relaxed">
                Take timed Computer-Based Tests designed exactly like real NTA JEE Main and NEET examinations. Instant AIR ranking, detailed subject analytics, and time-tracking included.
              </p>
              
              <div className="pt-2">
                <a
                  href={cbtMainUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-gradient-to-r from-[#FEFD12] via-yellow-400 to-amber-500 hover:from-yellow-300 hover:to-amber-400 text-slate-950 font-black font-heading text-sm rounded-xl transition-all shadow-lg shadow-yellow-500/20 hover:scale-[1.02]"
                >
                  <Globe className="w-4 h-4 text-slate-950" />
                  <span>Enter Main CBT Portal</span>
                  <ExternalLink className="w-4 h-4 text-slate-950" />
                </a>
              </div>
            </div>

            {/* Direct Exam Cards */}
            <div className="lg:col-span-6 grid sm:grid-cols-2 gap-4">
              {/* Navigator Batch */}
              <div className="p-5 rounded-2xl bg-white/5 border border-yellow-400/30 hover:border-yellow-400 backdrop-blur-md flex flex-col justify-between transition-all">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="px-2 py-0.5 rounded bg-yellow-400 text-black text-[10px] font-black uppercase">
                      JEE (75 Qs)
                    </span>
                    <Sparkles className="w-4 h-4 text-yellow-300" />
                  </div>
                  <h3 className="font-bold text-base text-white font-heading">
                    Navigator Batch
                  </h3>
                  <p className="text-xs text-gray-300 mt-1">
                    75 Questions • Full Length JEE Main Mock Test
                  </p>
                </div>
                <div className="mt-4">
                  <a
                    href={cbtNavigatorUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-1.5 py-2 px-3 bg-yellow-400 hover:bg-yellow-300 text-black text-xs font-bold rounded-lg transition-colors"
                  >
                    <span>Start Exam</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Booster Batch */}
              <div className="p-5 rounded-2xl bg-white/5 border border-red-400/30 hover:border-red-400 backdrop-blur-md flex flex-col justify-between transition-all">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="px-2 py-0.5 rounded bg-rose-500 text-white text-[10px] font-black uppercase">
                      NEET (180 Qs)
                    </span>
                    <Sparkles className="w-4 h-4 text-rose-300" />
                  </div>
                  <h3 className="font-bold text-base text-white font-heading">
                    Booster Batch
                  </h3>
                  <p className="text-xs text-gray-300 mt-1">
                    180 Questions • Full Length NEET Mock Test
                  </p>
                </div>
                <div className="mt-4">
                  <a
                    href={cbtBoosterUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-1.5 py-2 px-3 bg-rose-500 hover:bg-rose-400 text-white text-xs font-bold rounded-lg transition-colors"
                  >
                    <span>Start Exam</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Offline & PDF Practice Papers */}
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-[#23205D] font-heading mb-6">
            Downloadable Mock Papers & PDF Tests
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {/* Active NEET Test Series */}
            <Link href="/test-series/neet" className="block group">
              <div className="bg-white rounded-2xl shadow-sm border-2 border-[#1C1CA5] p-6 sm:p-8 h-full transition-all hover:shadow-md hover:-translate-y-1 relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-[#FEFD12] text-[#23205D] text-xs font-bold px-3 py-1 rounded-bl-lg">
                  FREE PDF PAPERS
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-[#1C1CA5] font-heading mb-2 group-hover:text-blue-800 transition-colors">
                  NEET Mock Test Series (PDF)
                </h3>
                <p className="text-slate-600 text-sm mb-6 font-sans">
                  Download full-syllabus mock papers with answer keys for NEET aspirants. Prepared by expert MIITJEE faculty.
                </p>
                <div className="flex items-center text-[#1C1CA5] text-sm font-bold">
                  <span>Download Papers</span>
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>

            {/* General CBT Portal Info */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8 h-full flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1 block">
                  Desktop & Mobile Friendly
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-[#23205D] font-heading mb-2">
                  Practice Anytime, Anywhere
                </h3>
                <p className="text-slate-600 text-sm font-sans">
                  Log into the web portal on any browser without downloads. Track your accuracy, time per question, and rank progression.
                </p>
              </div>
              <div className="pt-4">
                <a
                  href={cbtMainUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1C1CA5] hover:underline"
                >
                  <span>Open CBT Portal</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}