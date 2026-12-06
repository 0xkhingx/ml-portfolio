"use client";

import { useEffect } from "react";
import { TextLink } from "@/components/ui/text-link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <>
      <h1 className="text-foreground">Something went wrong</h1>
      <p className="mt-2 text-pretty text-ink">
        An unexpected error occurred. Try again, or head back home.
      </p>
      <p className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
        <button type="button" onClick={reset} className="text-link cursor-pointer">
          Try again
        </button>
        <TextLink href="/">Home</TextLink>
      </p>
      {error.digest ? (
        <p className="mt-6 text-[13px] text-ink">Digest: {error.digest}</p>
      ) : null}
    </>
  );
}
