import type { Metadata } from "next";
import { Suspense } from "react";
import { desc } from "drizzle-orm";
import { adminSession } from "@/server/auth";
import { articleRecord, getAdvisor, propertyRecord } from "@/server/content";
import { db } from "@/server/db";
import { articles, inquiries, properties } from "@/server/db/schema";
import { AdminDashboard, AdminLogin } from "./AdminDashboard";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return <Suspense fallback={<main className="flex-1 bg-canvas" aria-busy="true" />}><AdminContent /></Suspense>;
}

async function AdminContent() {
  if (!await adminSession()) return <AdminLogin />;

  const [propertyRows, articleRows, inquiryRows, advisor] = await Promise.all([
    db().select().from(properties).orderBy(desc(properties.createdAt)),
    db().select().from(articles).orderBy(desc(articles.updatedAt)),
    db().select().from(inquiries).orderBy(desc(inquiries.createdAt)),
    getAdvisor(),
  ]);
  return <AdminDashboard
    properties={propertyRows.map((row) => ({ ...propertyRecord(row), published: row.published }))}
    articles={articleRows.map((row) => ({ ...articleRecord(row), published: row.published }))}
    inquiries={inquiryRows}
    advisor={advisor}
  />;
}
