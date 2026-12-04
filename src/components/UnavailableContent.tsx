import Link from "next/link";

export function UnavailableContent({ type }: { type: "property" | "article" }) {
  const isProperty = type === "property";
  return (
    <main className="mx-auto w-full max-w-[1360px] flex-1 px-5 py-20 sm:px-8 lg:px-12">
      <h1 className="font-serif text-4xl text-ink">
        {isProperty ? "Property unavailable" : "Article unavailable"}
      </h1>
      <p className="mt-4 text-sm text-ink-muted">This content is no longer available in this browser.</p>
      <Link href={isProperty ? "/properties" : "/news"} className="mt-6 inline-block text-sm text-ink underline">
        {isProperty ? "Back to properties" : "Back to Insights"}
      </Link>
    </main>
  );
}
