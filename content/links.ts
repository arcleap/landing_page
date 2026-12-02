export const nav = [
  { label: "Median Signal", href: "https://jinmiao.ai/signals" },
  { label: "Beliefs", href: "#beliefs" },
] as const;

export const site = {
  running: "ARCLEAP AI",
} as const;

export const footer = {
  email: "contact@arcleap.ai",
  founder: { label: "Founded by", name: "Jin Miao" },
  rights: `© ${new Date().getFullYear()} ArcLeap AI, Inc.`,
  place: "Silicon Valley, California",
} as const;
