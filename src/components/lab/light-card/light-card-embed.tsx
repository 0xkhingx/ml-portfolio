"use client";

import dynamic from "next/dynamic";

/** Client only: the card reads the viewer's clock, which the server can't know. The placeholder keeps the demo's size. */
export const LightCardEmbed = dynamic(() => import("./light-card-demo"), {
  ssr: false,
  loading: () => (
    <div aria-hidden className="bg-[#07090f] px-6 py-8 sm:px-10">
      <div className="mx-auto w-full max-w-[22rem]">
        <div className="aspect-[544/613] w-full" />
        <div className="mt-6 h-[92px]" />
      </div>
    </div>
  ),
});
