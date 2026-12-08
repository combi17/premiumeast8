import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactFormClient } from "@/components/ContactFormClient";
import { getAdvisor } from "@/server/content";

export const metadata: Metadata = {
  title: "Private Consultation & Contact",
  description:
    "Contact Elena Miu for private real estate advisory in Romania, the UAE, and Spain.",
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
      <ContactForm />
    </Suspense>
  );
}

async function ContactForm() {
  return <ContactFormClient advisor={await getAdvisor()} />;
}
