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
    crops: <><path d="M12 21V4" /><path d="M12 9c-4.2 0-6-2.1-6-5 3.8 0 6 1.8 6 5ZM12 14c4.2 0 6-2.1 6-5-3.8 0-6 1.8-6 5ZM12 18c-3.4 0-5-1.7-5-4 3.2 0 5 1.4 5 4Z" /></>,
    livestock: <><path d="M5 10 3 7l4 1 5-2 5 2 4-1-2 4v5l-3 2H8l-3-2v-6Z" /><path d="M9 13h.01M15 13h.01M10 17h4" /></>,
    horticulture: <><path d="M12 21v-8" /><path d="M12 15c-5 0-8-2.5-8-7 5 0 8 2.5 8 7ZM12 12c0-5 2.5-8 7-8 0 5-2.5 8-7 8Z" /><circle cx="12" cy="7" r="1" /></>,
    processing: <><path d="M4 7h16v13H4zM7 4h10v3M8 11h8M8 15h5" /><path d="M2.5 10v7M21.5 10v7" /></>,
    irrigation: <><path d="M4 20V8M12 20V4M20 20V8M2 20h20" /><path d="M2 8h4M10 4h4M18 8h4M4 11l-1 2M12 8l-1 2M20 11l-1 2" /></>,
    aquaculture: <><path d="M3 12c2.3-3 5.3-4.5 9-4.5s6.7 1.5 9 4.5c-2.3 3-5.3 4.5-9 4.5S5.3 15 3 12Z" /><path d="m3 12-2-2v4l2-2ZM12 10v.01M7 19c1.5 1 2.7 1.5 5 1.5s3.5-.5 5-1.5" /></>,
    inputs: <><path d="M4 4h16v16H4zM8 8h8M8 12h8M8 16h4" /><path d="m17 14 2 2-2 2" /></>,
    forestry: <><path d="m12 2 6 8h-3l5 7h-6v5h-4v-5H4l5-7H6l6-8Z" /></>,
    commercial: <><path d="M4 21V5l8-3 8 3v16M2 21h20" /><path d="M8 8h1M15 8h1M8 12h1M15 12h1M10 21v-4h4v4" /></>,
    warehouse: <><path d="m3 9 9-6 9 6v12H3V9Z" /><path d="M7 21v-8h10v8M7 9h10" /></>,
    hospitality: <><path d="M3 19V8M3 15h18v4M21 19V11a3 3 0 0 0-3-3h-5v7" /><path d="M7 12h2M7 8V6a2 2 0 0 1 4 0v2" /></>,
    healthcare: <><path d="M4 4h16v16H4z" /><path d="M12 7v10M7 12h10" /></>,
    education: <><path d="m2 9 10-5 10 5-10 5L2 9Z" /><path d="M6 11v5c3.7 2.8 8.3 2.8 12 0v-5M22 9v6" /></>,
    energy: <path d="m13 2-9 12h7l-1 8 10-13h-7l1-7Z" />,
    food: <><path d="M12 21c-4.5-2.2-7-6-7-10.2C5 7.5 7 5 10 5c1 0 1.7.4 2 1 .3-.6 1-1 2-1 3 0 5 2.5 5 5.8 0 4.2-2.5 8-7 10.2Z" /><path d="M12 6c0-2 1.2-3.5 3.5-4" /></>,
    materials: <><path d="M3 6h8v5H3zM13 6h8v5h-8zM3 13h8v5H3zM13 13h8v5h-8z" /></>,
    consumer: <><path d="M5 8h14l-1 13H6L5 8Z" /><path d="M9 8a3 3 0 0 1 6 0M12 12v5M9.5 14.5h5" /></>,
    packaging: <><path d="m3 7 9-4 9 4v10l-9 4-9-4V7Z" /><path d="m3 7 9 4 9-4M12 11v10M8 5l9 4" /></>,
    textiles: <><path d="M5 3h14v18H5zM8 3v18M12 3v18M16 3v18" /><path d="M5 8h14M5 13h14M5 18h14" /></>,
    machinery: <><circle cx="12" cy="12" r="3" /><path d="m19.4 15 .1.1 1.4 1.1-1.5 2.6-1.7-.7a8 8 0 0 1-1.7 1l-.3 1.9h-3l-.3-1.9a8 8 0 0 1-1.7-1l-1.7.7-1.5-2.6 1.5-1.1a7 7 0 0 1 0-2L5.5 12l1.5-2.6 1.7.7a8 8 0 0 1 1.7-1l.3-1.9h3l.3 1.9a8 8 0 0 1 1.7 1l1.7-.7 1.5 2.6-1.5 1.1a7 7 0 0 1 0 2Z" /></>,
  };

  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round">{paths[type]}</svg>;
}

export function ArrowIcon({ direction = "right" }: { direction?: "left" | "right" }) {
  return <svg aria-hidden="true" className={direction === "left" ? "icon-left" : undefined} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}
