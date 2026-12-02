// "What we believe": three beliefs, each a drawing and a one-line headline.
// Keep them general: nothing here says what ArcLeap is building.
export const beliefs = {
  label: "What we believe",
  items: [
    { figure: "wild", title: "The truest signal lives in the wild." },
    { figure: "judge", title: "People are the final judge." },
    { figure: "change", title: "Every change lands on someone." },
  ],
} as const;

export type BeliefFigure = (typeof beliefs.items)[number]["figure"];
