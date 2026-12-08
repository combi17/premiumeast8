"use client";

import { useRef, useState } from "react";

export function useInquiry() {
  const previous = useRef<{ body: string; id: string } | null>(null);
  const inFlight = useRef(false);
  const [submitted, setSubmitted] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function submit(fields: Record<string, string>) {
    if (inFlight.current) return;
    inFlight.current = true;
    setPending(true);
    setError("");

    try {
      const body = JSON.stringify(fields);
      if (previous.current?.body !== body) previous.current = { body, id: crypto.randomUUID() };
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...fields, id: previous.current.id }),
      });
      if (!response.ok) {
        const result = await response.json();
        setError(result.error || "Your inquiry could not be saved. Try again.");
      } else {
        setSubmitted(true);
      }
    } catch {
      setError("Your inquiry could not be saved. Try again.");
    } finally {
      inFlight.current = false;
      setPending(false);
    }
  }

  function reset() {
    previous.current = null;
    setSubmitted(false);
    setError("");
  }

  return { submit, reset, submitted, pending, error };
}
