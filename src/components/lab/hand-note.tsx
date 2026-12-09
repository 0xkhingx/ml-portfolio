import type { ReactNode } from "react";

/** A handwritten aside in coral, tilted a touch like it was jotted in. */
export function HandNote({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span className={`inline-block -rotate-2 font-hand text-[17px] leading-tight text-coral ${className}`}>
      {children}
    </span>
  );
}
