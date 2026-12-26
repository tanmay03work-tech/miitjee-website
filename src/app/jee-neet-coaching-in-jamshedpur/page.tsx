import type { Metadata } from "next";
import Link from "next/link";
import { Phone, MapPin, CheckCircle2, ArrowRight, Trophy, Users, ClipboardCheck, MessageCircle } from "lucide-react";
import { pageMeta, JsonLd, faqJsonLd, breadcrumbJsonLd } from "@/lib/seo";
import { PRIMARY_PHONE, PRIMARY_PHONE_DISPLAY, WHATSAPP_LINK } from "@/lib/constants/site";

export const metadata: Metadata = pageMeta({
  title: "Best JEE & NEET Coaching Institute in Jamshedpur",
  description:
    "Looking for the best IIT-JEE & NEET coaching in Jamshedpur? MIITJEE (since 2001): JEE Main 2026 2nd rank city topper, NEET 2025 1st rank city topper. Centres in Sakchi, Bistupur, Sundarnagar & Baridih.",
  path: "/jee-neet-coaching-in-jamshedpur",
});

const HIGHLIGHTS = [
  { icon: Trophy, title: "City-topper results", text: "JEE Main 2026 · 2nd Rank City Topper and NEET 2025 · 1st Rank City Topper from Jamshedpur." },
  { icon: Users, title: "Small batches", text: "Typically 30–40 students per batch, so every student gets personal attention and doubt support." },
  { icon: ClipboardCheck, title: "Regular testing", text: "Weekly / fortnightly tests, part-syllabus and full mock tests on an NTA-style CBT portal, with analysis shared with parents." },
  { icon: CheckCircle2, title: "25+ years in Jamshedpur", text: "Preparing engineering and medical aspirants in Jamshedpur since 2001, with 10,000+ students taught." },
];

const COURSES = [
  { name: "Elevator", exam: "JEE Main + Advanced", who: "Class 11 (2-year)", text: "Integrated program for Class 11 + 12 Boards cum JEE Main & Advanced.", href: "/programs/jee" },
  { name: "Propeller", exam: "JEE Main + Advanced", who: "Class 12 (1-year)", text: "Intensive program for Class 12 Boards cum JEE Main & Advanced.", href: "/programs/jee" },
  { name: "Navigator", exam: "JEE Main + Advanced", who: "12th pass / dropper", text: "1-year extensive classroom program for JEE Main & Advanced.", href: "/programs/jee" },
  { name: "PMT Genesis", exam: "NEET", who: "Class 11 (2-year)", text: "Integrated program for Class 11 + 12 Boards cum NEET.", href: "/programs/neet" },
  { name: "PMT Synchronizer", exam: "NEET", who: "Class 12 (1-year)", text: "Intensive program for Class 12 Boards cum NEET.", href: "/programs/neet" },
  { name: "PMT Booster", exam: "NEET", who: "12th pass / dropper", text: "1-year extensive classroom program for NEET.", href: "/programs/neet" },
  { name: "Prodigy & Exceller", exam: "Foundation", who: "Class 7–10", text: "Board (CBSE, ICSE, JAC) + Olympiad foundation for an early start towards JEE & NEET.", href: "/programs/foundation" },
];

const CENTRES = [
  { name: "Sakchi — Main Centre", address: "H.No 40, SNP Area, Near Sakchi Golchakkar, Jamshedpur – 831001", near: "Sakchi, Sakchi Bazar, Golmuri, Kasidih, Mango, Jugsalai" },
  { name: "Bistupur Centre", address: "Bistupur, Jamshedpur", near: "Bistupur, Northern Town, Kadma, Sonari, Circuit House Area" },
  { name: "Sundarnagar Centre", address: "Little Heart School, Sundarnagar, Jamshedpur – 832111", near: "Sundarnagar, Parsudih, Karandih, Bagbera" },
  { name: "Baridih Centre", address: "Sai Saraswati English School, Baridih, Jamshedpur – 831019", near: "Baridih, Birsanagar, Sidhgora, Telco" },
];

const FAQS = [
  {
    q: "Which is the best JEE and NEET coaching institute in Jamshedpur?",
    a: "The best institute is the one whose results, faculty, batch size and test system suit your child. MIITJEE has coached JEE and NEET aspirants in Jamshedpur since 2001, with results such as JEE Main 2026 2nd rank city topper and NEET 2025 1st rank city topper, small batches of about 30–40 students, and regular NTA-pattern tests. We recommend attending a free counselling session and a demo class before deciding.",
  },
  {
    q: "Where is MIITJEE located in Jamshedpur?",
    a: "The main centre is at H.No 40, SNP Area, near Sakchi Golchakkar, Jamshedpur – 831001. MIITJEE also has centres in Bistupur, Sundarnagar and Baridih in Jamshedpur, and in Lalpur, Ranchi.",
  },
  {
    q: "Does MIITJEE offer both JEE and NEET coaching?",
    a: "Yes. MIITJEE offers JEE Main + Advanced programs (Elevator, Propeller, Navigator), NEET programs (PMT Genesis, PMT Synchronizer, PMT Booster) and Foundation programs for Class 7–10.",
  },
  {
    q: "Is there a course for droppers (12th pass students) in Jamshedpur?",
    a: "Yes. Navigator is a 1-year program for JEE Main + Advanced and PMT Booster is a 1-year program for NEET, designed for students who have passed Class 12.",
  },
  {
    q: "How do I get admission or a scholarship at MIITJEE?",
    a: "Admission is through the MANTHAN scholarship cum admission test or a regular admission test; direct admission is available for some foundation batches. You can book free counselling on the website or call 89060 00160.",
  },
  {
    q: "Are classes taught in English or Hindi?",
    a: "The primary medium of instruction is English, but faculty explain difficult concepts bilingually in English and Hindi so every student understands.",
  },
];

export default function JeeNeetCoachingJamshedpurPage() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <JsonLd data={faqJsonLd(FAQS)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "JEE & NEET Coaching in Jamshedpur", path: "/jee-neet-coaching-in-jamshedpur" },
        ])}
      />

      {/* Hero */}
      <section className="relative bg-[var(--navy)] text-white pt-32 pb-20 px-4 overflow-hidden">
        <div className="absolute inset-0 dot-grid opacity-20 pointer-events-none" />
        <div className="relative z-10 max-w-5xl mx-auto">
          <nav aria-label="Breadcrumb" className="text-sm text-gray-300 mb-6">
            <Link href="/" className="hover:text-white">Home</Link> <span className="mx-1">/</span>
            <span className="text-[var(--gold)]">JEE &amp; NEET Coaching in Jamshedpur</span>
          </nav>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight mb-6 font-heading">
            Best JEE &amp; NEET Coaching Institute in <span className="text-[var(--gold)]">Jamshedpur</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-3xl leading-relaxed mb-8">
            MIITJEE has been preparing Jamshedpur&apos;s students for IIT-JEE (Main &amp; Advanced), NEET and
            Olympiads since 2001 — with classroom programs for Class 7 to 12 and droppers at Sakchi, Bistupur,
            Sundarnagar and Baridih.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/apply" className="btn-primary">Book Free Counselling</Link>
            <a href={`tel:${PRIMARY_PHONE}`} className="btn-secondary inline-flex items-center justify-center gap-2">
              <Phone className="w-5 h-5" /> Call {PRIMARY_PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </section>

      {/* Why */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-black text-[var(--navy)] mb-4 font-heading">
            Why Jamshedpur parents choose MIITJEE
          </h2>
          <p className="text-gray-600 max-w-3xl mb-10">
            Choosing a coaching institute for JEE or NEET is a two-year decision. These are the things that set
            MIITJEE apart in Jamshedpur.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {HIGHLIGHTS.map((h) => (
              <div key={h.title} className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
                <h.icon className="w-8 h-8 text-[#1C1CA5] mb-4" />
                <h3 className="text-lg font-bold text-[var(--navy)] mb-2">{h.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{h.text}</p>
              </div>
            ))}
          </div>
          <p className="text-sm text-gray-500 mt-6">
            Also: 67 students above 95 percentile in JEE Main 2026 and a 77% NEET 2025 success rate.{" "}
            <Link href="/results" className="text-[#1C1CA5] font-semibold hover:underline">See all results →</Link>
          </p>
        </div>
      </section>

      {/* Courses */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-black text-[var(--navy)] mb-4 font-heading">
            IIT-JEE, NEET &amp; Foundation courses in Jamshedpur
          </h2>
          <p className="text-gray-600 max-w-3xl mb-10">
            Classroom programs for every stage — from Class 7 foundation to Class 11–12 and 12th-pass (dropper) batches.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {COURSES.map((c) => (
              <Link key={c.name} href={c.href} className="group block rounded-2xl border border-gray-200 p-6 hover:border-[#1C1CA5] hover:shadow-md transition-all">
                <span className="text-xs font-bold uppercase tracking-wider text-[#1C1CA5] bg-blue-50 px-2 py-1 rounded">{c.exam}</span>
                <h3 className="text-xl font-bold text-[var(--navy)] mt-3">{c.name}</h3>
                <p className="text-sm font-semibold text-gray-500 mb-2">{c.who}</p>
                <p className="text-sm text-gray-600 mb-4">{c.text}</p>
                <span className="inline-flex items-center gap-1 text-sm font-bold text-[#1C1CA5]">
                  View details <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Centres */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-black text-[var(--navy)] mb-4 font-heading">
            MIITJEE centres across Jamshedpur
          </h2>
          <p className="text-gray-600 max-w-3xl mb-10">
            Four centres in Jamshedpur so students don&apos;t lose study hours to travel.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {CENTRES.map((c) => (
              <div key={c.name} className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
                <h3 className="text-xl font-bold text-[var(--navy)] mb-2">{c.name}</h3>
                <p className="flex items-start gap-2 text-gray-700 mb-3">
                  <MapPin className="w-5 h-5 text-[#1C1CA5] shrink-0 mt-0.5" /> {c.address}
                </p>
                <p className="text-sm text-gray-500">Convenient for students from: {c.near}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-gray-600">
            Also in Ranchi (Hari Om Tower, Lalpur).{" "}
            <Link href="/branches" className="text-[#1C1CA5] font-semibold hover:underline">All centres with maps →</Link>
          </p>
        </div>
      </section>

      {/* How to choose */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-black text-[var(--navy)] mb-6 font-heading">
            How to choose the right JEE / NEET coaching in Jamshedpur
          </h2>
          <ol className="space-y-4 text-gray-700 list-decimal list-inside">
            <li><strong>Check verified local results</strong> — ask for city-level ranks and the number of selections, not just national toppers.</li>
            <li><strong>Meet the faculty</strong> — attend a demo class and see how doubts are handled.</li>
            <li><strong>Ask about batch size</strong> — smaller batches mean more personal attention.</li>
            <li><strong>Look at the test system</strong> — regular NTA-pattern CBT tests with analysis are essential for JEE and NEET.</li>
            <li><strong>Consider travel time</strong> — a nearby centre saves hours every week for self-study.</li>
          </ol>
          <p className="mt-6 text-gray-700">
            Try MIITJEE&apos;s free <Link href="/test-series/neet" className="text-[#1C1CA5] font-semibold hover:underline">NEET mock papers</Link>,
            the online <Link href="/test-series" className="text-[#1C1CA5] font-semibold hover:underline">CBT test portal</Link>, or the{" "}
            <Link href="/scholarship" className="text-[#1C1CA5] font-semibold hover:underline">MANTHAN scholarship test</Link>.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-black text-[var(--navy)] mb-8 font-heading">
            Frequently asked questions
          </h2>
          <div className="space-y-4">
            {FAQS.map((f) => (
              <details key={f.q} className="bg-white rounded-xl border border-gray-200 p-5 group">
                <summary className="font-bold text-[var(--navy)] cursor-pointer list-none flex justify-between gap-4">
                  {f.q}
                  <span className="text-[#1C1CA5] group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="mt-3 text-gray-700 leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 bg-[var(--navy)] text-white text-center">
        <h2 className="text-3xl md:text-4xl font-black mb-4 font-heading">Visit MIITJEE Sakchi for free counselling</h2>
        <p className="text-gray-300 mb-8">Talk to our counsellors about the right JEE / NEET batch for your child.</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/apply" className="btn-primary">Book Free Counselling</Link>
          <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn-secondary inline-flex items-center justify-center gap-2">
            <MessageCircle className="w-5 h-5" /> WhatsApp Us
          </a>
        </div>
      </section>
    </div>
  );
}
