"use client";

import dynamic from "next/dynamic";

/** Client only: the card reads the viewer's clock, which the server can't know. Its parent sets the size. */
export const LightCardEmbed = dynamic(() => import("./light-card-demo"), {
  ssr: false,
  loading: () => <div aria-hidden className="h-full bg-[#07090f]" />,
});
