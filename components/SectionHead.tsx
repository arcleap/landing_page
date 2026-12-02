import type { ReactNode } from "react";

// The Swiss frame every section opens with: a hairline rule, the name as a
// small uppercase label, and optionally a number before it and a running
// label on the right.
export function SectionHead({
  number,
  name,
  aside,
  id,
}: {
  number?: string;
  name: ReactNode;
  aside?: ReactNode;
  id?: string;
}) {
  return (
    <div className={number ? "sec-head" : "sec-head sec-head-plain"} data-reveal>
      {number ? <span className="sec-num">{number}</span> : null}
      <span className="sec-name" id={id}>{name}</span>
      {aside ? <span className="sec-aside">{aside}</span> : null}
    </div>
  );
}
