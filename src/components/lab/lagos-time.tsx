"use client";

import { isDay, subsolarPoint } from "@/lib/sun";
import { useNow } from "@/lib/use-now";

/** "It's 14:02 in Lagos, the sun is up." Renders nothing until the client knows the time. */
export function LagosTime() {
  const now = useNow();
  if (now === null) return null;
  const date = new Date(now);
  const time = date.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Africa/Lagos" });
  const day = isDay(6.52, 3.38, subsolarPoint(date));
  return (
    <p className="mt-6 text-ink">
      It&rsquo;s {time} in Lagos, {day ? "the sun is up" : "the sun is down"}, so{" "}
      {day ? "I’ll likely reply today." : "expect a reply in the morning."}
    </p>
  );
}
