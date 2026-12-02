import type { BeliefFigure } from "@/content/beliefs";

// Small line drawings for "What we believe", in the brand's figure style:
// people as outlined pictograms with a pale racing-green fill and a ground
// ring, the world in greys, and racing green only for the one thing that
// matters in each picture.

function Person({ x, foot, small, lit }: { x: number; foot: number; small?: boolean; lit?: boolean }) {
  const w = small ? 12 : 14;
  const h = small ? 26 : 30;
  const r = small ? 5 : 6;
  return (
    <g className={lit ? "person lit" : "person"}>
      <ellipse className="ring" cx={x} cy={foot} rx={w * 0.8} ry={w * 0.25} />
      <rect x={x - w / 2} y={foot - h} width={w} height={h} rx={w / 2} />
      <circle cx={x} cy={foot - h - r - 2} r={r} />
    </g>
  );
}

function Wild() {
  return (
    <>
      <path className="world" d="M0 170 C 60 150, 120 182, 180 166 S 262 150, 300 160" />
      <circle className="world" cx="242" cy="52" r="18" />
      <line className="world" x1="70" y1="168" x2="70" y2="122" />
      <circle className="world plate" cx="70" cy="104" r="22" />
      <Person x={150} foot={171} lit />
      <Person x={190} foot={167} small />
      <circle className="signal" cx="150" cy="114" r="3" />
    </>
  );
}

function Judge() {
  const people = [70, 110, 150, 190, 230];
  return (
    <>
      <line className="world-faint" x1="20" y1="180.5" x2="280" y2="180.5" />
      {people
        .filter((x) => x !== 150)
        .map((x) => (
          <line key={x} className="world dash" x1={150 + Math.sign(x - 150) * 5} y1="56" x2={x} y2="128" />
        ))}
      <line className="signal-line" x1="150" y1="57" x2="150" y2="128" />
      <circle className="signal-ring plate" cx="150" cy="48" r="9" />
      <circle className="signal" cx="150" cy="48" r="3" />
      {people.map((x) => (
        <Person key={x} x={x} foot={180} lit={x === 150} />
      ))}
    </>
  );
}

function Change() {
  return (
    <>
      <ellipse className="world-faint" cx="150" cy="172" rx="62" ry="13" />
      <ellipse className="world" cx="150" cy="172" rx="36" ry="7.5" />
      <line className="signal-line" x1="150" y1="48" x2="150" y2="122" />
      <circle className="signal" cx="150" cy="42" r="5" />
      <Person x={89} foot={172} small />
      <Person x={211} foot={172} small />
      <Person x={150} foot={172} lit />
    </>
  );
}

const drawings: Record<BeliefFigure, () => React.JSX.Element> = {
  wild: Wild,
  judge: Judge,
  change: Change,
};

export function BeliefDrawing({ figure }: { figure: BeliefFigure }) {
  const Drawing = drawings[figure];
  return (
    <svg className="belief-fig" viewBox="0 0 300 200" aria-hidden="true">
      <Drawing />
    </svg>
  );
}
