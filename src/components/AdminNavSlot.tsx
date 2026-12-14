import { cache, Suspense } from "react";
import { unstable_rethrow } from "next/navigation";
import { adminSession } from "@/server/auth";
import { AdminNavButton } from "./AdminNavButton";

const hasAdminSession = cache(async () => {
  try {
    return Boolean(await adminSession());
  } catch (error) {
    unstable_rethrow(error);
    return false;
  }
});

async function AdminNavGate({ variant }: { variant: "bar" | "drawer" }) {
  if (!await hasAdminSession()) return null;
  return <AdminNavButton variant={variant} />;
}

export function AdminNavSlot({ variant }: { variant: "bar" | "drawer" }) {
  return (
    <Suspense fallback={null}>
      <AdminNavGate variant={variant} />
    </Suspense>
  );
}
