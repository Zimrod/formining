import type { MiningCategory } from "./definitions";

export function MineralIcon({ type }: { type: MiningCategory["icon"] }) {
  const paths: Record<MiningCategory["icon"], React.ReactNode> = {
    gold: <path d="m12 2.5 6.7 6.7L12 21.5 5.3 9.2 12 2.5Zm0 4.1L9.5 9.2 12 11.7l2.5-2.5L12 6.6Z" />,
    lithium: <><path d="M12 2.5 4.5 7v10L12 21.5l7.5-4.5V7L12 2.5Z" /><path d="m8.5 11.3 2.1 2.1 4.8-4.8M12 6.7v10.6" /></>,
    pgm: <><circle cx="12" cy="12" r="7.5" /><path d="M8.8 12h6.4M12 8.8v6.4" /></>,
    copper: <><path d="M12 2.8 20 7.4v9.2l-8 4.6-8-4.6V7.4l8-4.6Z" /><path d="m7.5 9.3 4.5 2.6 4.5-2.6M12 11.9v5.3" /></>,
    diamond: <path d="m7 4.5h10l3 5.2L12 20 4 9.7l3-5.2Zm0 5.2h10M9 4.5l3 5.2 3-5.2" />,
    coal: <><path d="M6 18.5 3.8 12 7 5.5l7-3 6.2 4.2L20.5 14l-5.3 6.8L6 18.5Z" /><path d="m8.3 8.3 3.3-1.5 2.8 1.8-1.2 3.8-4 .8-1.5-2.6 1.4-2.3Z" /></>,
    chrome: <><path d="M4.5 6.5 12 2.8l7.5 3.7v11L12 21.2l-7.5-3.7v-11Z" /><path d="m4.5 6.5 7.5 3.7 7.5-3.7M12 10.2v11" /></>,
    nickel: <path d="m12 2.5 3 6.1 6.7 1-4.8 4.7 1.1 6.7-6-3.2-6 3.2 1.1-6.7-4.8-4.7 6.7-1 3-6.1Z" />,
    other: <><circle cx="8" cy="8" r="3" /><circle cx="16" cy="8" r="3" /><circle cx="12" cy="16" r="3" /><path d="m10.2 10.2 1.6 3M13.8 10.2l-1.6 3" /></>,
  };

  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round">{paths[type]}</svg>;
}

export function ArrowIcon({ direction = "right" }: { direction?: "left" | "right" }) {
  return <svg aria-hidden="true" className={direction === "left" ? "icon-left" : undefined} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}
