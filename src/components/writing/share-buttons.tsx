"use client";

import { useState, useSyncExternalStore } from "react";
import { LinkIcon } from "@/components/ui/text-link";

interface ShareButtonsProps {
  title: string;
}

const noopSubscribe = () => () => {};

export function ShareButtons({ title }: ShareButtonsProps) {
  // Browser-only values: empty/false during SSR, real once hydrated.
  const url = useSyncExternalStore(
    noopSubscribe,
    () => window.location.href,
    () => "",
  );
  const canNativeShare = useSyncExternalStore(
    noopSubscribe,
    () => "share" in navigator,
    () => false,
  );
  const [copied, setCopied] = useState(false);

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  async function copyLink() {
    if (!url) return;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  async function nativeShare() {
    try {
      await navigator.share({ title, url });
    } catch {
      // user dismissed: no-op
    }
  }

  const linkClasses = "text-link cursor-pointer disabled:cursor-not-allowed disabled:opacity-50";

  return (
    <div className="mt-16 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-ink">
      <p>Share</p>
      <a
        href={url ? `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}` : undefined}
        target="_blank"
        rel="noreferrer noopener"
        aria-label={`Share "${title}" on X`}
        className={linkClasses}
      >
        x
        <LinkIcon name="x" />
      </a>
      <a
        href={url ? `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}` : undefined}
        target="_blank"
        rel="noreferrer noopener"
        aria-label={`Share "${title}" on LinkedIn`}
        className={linkClasses}
      >
        linkedin
        <LinkIcon name="linkedin" />
      </a>
      <button type="button" onClick={copyLink} disabled={!url} aria-live="polite" className={linkClasses}>
        {copied ? "copied" : "copy link"}
      </button>
      {canNativeShare && (
        <button type="button" onClick={nativeShare} className={linkClasses}>
          share
          <LinkIcon name="external" />
        </button>
      )}
    </div>
  );
}
