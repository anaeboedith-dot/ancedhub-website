"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

function dayKey(d: Date, timeZone: string) {
  return new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).format(d);
}

/** Shows the next open review slot, in the visitor's own time zone. */
export default function NextSlot({ iso }: { iso: string | null }) {
  const [label, setLabel] = useState("");

  useEffect(() => {
    if (!iso) return;
    let zone = "UTC";
    try { zone = Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC"; } catch { /* keep UTC */ }
    const at = new Date(iso);
    const now = new Date();
    const tomorrow = new Date(now.getTime() + 86400000);
    const time = new Intl.DateTimeFormat("en-US", { timeZone: zone, hour: "numeric", minute: "2-digit", hour12: true })
      .format(at).replace(" ", "").toLowerCase();
    let day = new Intl.DateTimeFormat("en-GB", { timeZone: zone, weekday: "long", day: "numeric", month: "long" }).format(at);
    if (dayKey(at, zone) === dayKey(now, zone)) day = "Today";
    else if (dayKey(at, zone) === dayKey(tomorrow, zone)) day = "Tomorrow";
    setLabel(`${day}, ${time} your time`);
  }, [iso]);

  if (!iso) return null;
  return (
    <p className="mt-6 min-h-6 text-[15px] text-muted" aria-live="polite">
      {label && (
        <Link href="/book" className="group inline-flex items-center gap-2.5 no-underline">
          <span className="pulse inline-block h-2.5 w-2.5 rounded-full bg-[#12A27A]" aria-hidden="true" />
          <span>
            Next free review: <span className="font-bold text-white underline decoration-gold decoration-2 underline-offset-4 group-hover:decoration-white">{label}</span>
          </span>
        </Link>
      )}
    </p>
  );
}
