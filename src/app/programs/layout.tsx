import { pageMeta } from "@/lib/seo";
import { Metadata } from "next";

const base = pageMeta({
  title: "JEE, NEET & Foundation Courses in Jamshedpur",
  description:
    "Explore MIITJEE courses in Jamshedpur: 2-year and 1-year IIT-JEE programs, NEET programs, 12th-pass batches and Foundation (Class 7–10) courses.",
  path: "/programs",
});

// Keep the "| MIITJEE" suffix for child pages (/programs/jee etc.)
export const metadata: Metadata = {
  ...base,
  title: {
    default: "JEE, NEET & Foundation Courses in Jamshedpur | MIITJEE",
    template: "%s | MIITJEE",
  },
};

export default function ProgramsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
