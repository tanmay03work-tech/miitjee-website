import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import AdmissionForm from "@/components/home/AdmissionForm";

export const metadata: Metadata = pageMeta({
  title: "Admission Open — JEE, NEET & Foundation Batches in Jamshedpur",
  description:
    "Apply for admission to MIITJEE JEE, NEET and Foundation batches in Jamshedpur (Sakchi, Bistupur, Sundarnagar, Baridih). Book free counselling today.",
  path: "/apply",
});

export default function ApplyPage() {
  return (
    <main className="min-h-screen bg-gray-50 pt-[104px]">
      <AdmissionForm />
    </main>
  );
}