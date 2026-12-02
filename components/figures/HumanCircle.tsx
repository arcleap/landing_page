"use client";

import { useEffect, useState } from "react";

// Fig. 01: sixteen people standing around a circle, with AI at its centre and
// dashed lines out to three of them. While the pointer is over the figure the
// ring ticks clockwise one person a second, like a clock's second hand, and it
// stays where it stopped when the pointer leaves. No motion under reduced motion.

const PEOPLE = 16;
const STEP = 360 / PEOPLE;
const LIT = new Set([2, 8, 13]);
const TICK_MS = 1000;

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function HumanCircle({ caption }: { caption: string }) {
  const [ticks, setTicks] = useState(0);
  const [near, setNear] = useState(false);

  useEffect(() => {
    if (!near) return;
    const id = window.setInterval(() => setTicks((t) => t + 1), TICK_MS);
    return () => window.clearInterval(id);
  }, [near]);

  function enter() {
    if (prefersReducedMotion()) return;
    setTicks((t) => t + 1);
    setNear(true);
  }

  return (
    <figure
      className="circle-figure"
      onPointerEnter={enter}
      onPointerLeave={() => setNear(false)}
    >
      <svg className="circle-fig" viewBox="0 0 600 580" aria-hidden="true">
        <circle className="orbit" cx="300" cy="290" r="200" />
        <circle className="orbit-faint dash" cx="300" cy="290" r="128" />
        <circle className="orbit-faint" cx="300" cy="290" r="64" />

        <g className="circle-ring" style={{ transform: `rotate(${ticks * STEP}deg)` }}>
          <line className="spoke" x1="311.3" y1="278.7" x2="438.6" y2="151.4" />
          <line className="spoke" x1="300" y1="306" x2="300" y2="486" />
          <line className="spoke" x1="285.2" y1="283.9" x2="118.9" y2="215" />
          {Array.from({ length: PEOPLE }, (_, i) => (
            <g
              key={i}
              className={LIT.has(i) ? "person lit" : "person"}
              transform={`rotate(${i * STEP} 300 290)`}
            >
              <rect x="293" y="66" width="14" height="24" rx="7" />
              <circle cx="300" cy="59" r="5.5" />
            </g>
          ))}
        </g>

        <circle className="node" cx="300" cy="290" r="16" />
        <circle className="node-dot" cx="300" cy="290" r="5" />
      </svg>
      <figcaption className="circle-caption">{caption}</figcaption>
    </figure>
  );
}
