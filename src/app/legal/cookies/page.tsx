import type { Metadata } from "next";
import { LegalDocumentView } from "@/components/LegalDocumentView";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description:
    "Cookie and browser storage disclosure for PREMIUM EAST8 GROUP SRL (Premium East8).",
};

export default function CookiesPage() {
  return <LegalDocumentView slug="cookies" />;
}
