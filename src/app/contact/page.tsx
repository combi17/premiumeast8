import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactFormClient } from "@/components/ContactFormClient";

export const metadata: Metadata = {
  title: "Private Consultation & Contact",
  description:
    "Contact our regional desks in Romania (Bucharest), UAE (Dubai DIFC), and Spain (Marbella & Madrid).",
};

export default function ContactPage() {
  return (
    <Suspense
      fallback={
        <main className="flex-1 bg-surface">
          <div className="mx-auto max-w-[1360px] px-5 py-16 sm:px-8 lg:px-12">
            <div className="h-10 w-80 rounded-[2px] bg-surface-subtle" />
          </div>
        </main>
      }
    >
      <ContactFormClient />
    </Suspense>
  );
}
