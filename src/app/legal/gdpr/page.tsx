import type { Metadata } from "next";
import { LegalDocumentView } from "@/components/LegalDocumentView";

export const metadata: Metadata = {
  title: "GDPR — Personal Data Processing",
  description:
    "Personal data processing and GDPR privacy notice for PREMIUM EAST8 GROUP SRL (Premium East8).",
};

export default function GdprPage() {
  return <LegalDocumentView slug="gdpr" />;
}
