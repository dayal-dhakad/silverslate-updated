import type { ReactNode } from "react";

export function Dots() {
  return (
    <span aria-hidden="true" className="inline-flex gap-1 [&>i]:block [&>i]:size-2 [&>i]:rounded-full">
      <i className="bg-blue" />
      <i className="bg-red" />
      <i className="bg-amber" />
      <i className="bg-green" />
    </span>
  );
}

export function Eyebrow({
  children,
  dots = true,
  className = "",
}: {
  children: ReactNode;
  dots?: boolean;
  className?: string;
}) {
  return (
    <p className={`eyebrow ${className}`}>
      {dots && <Dots />} {children}
    </p>
  );
}
