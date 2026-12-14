import type { Metadata } from "next";
import { LegalDocumentView } from "@/components/LegalDocumentView";

export const metadata: Metadata = {
  title: "ANPC — Consumer Protection",
  description:
    "Consumer protection information, trader identification, and ANPC SAL channels for PREMIUM EAST8 GROUP SRL.",
};

export default function AnpcPage() {
  return <LegalDocumentView slug="anpc" />;
}
