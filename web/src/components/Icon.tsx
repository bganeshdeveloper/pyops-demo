const paths: Record<string, string> = {
  "mobile-layers":"M12 2l9 5-9 5-9-5 9-5zM3 11l9 5 9-5M3 15l9 5 9-5",
  "mobile-phone":"M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM10 5h4M11 19h2",
  "mobile-spark":"M12 2l2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6L12 2zM20 2v4m-2-2h4",
  "mobile-speed":"M3 19v-3a9 9 0 0 1 18 0v3H3zM12 16l5-6M12 16h.01",
  "mobile-checklist":"M5 3h14v18H5zM8 11l3 3 5-6M8 17h8",
  "mobile-video":"M4 4h16v16H4zM10 8l6 4-6 4z",
  "mobile-pin":"M12 22s-8-8-8-13a8 8 0 1 1 16 0c0 5-8 13-8 13zM12 6a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
  "mobile-refresh":"M20 7a9 9 0 0 0-15-2L2 8m0-6v6h6M4 17a9 9 0 0 0 15 2l3-3m0 6v-6h-6",

  database: "M3 6a9 3 0 1 0 18 0 9 3 0 1 0-18 0zM3 6v12a9 3 0 0 0 18 0V6M3 12a9 3 0 0 0 18 0",
  gauge: "M3 19v-4a9 9 0 0 1 18 0v4zM12 15l4-5M7 15h.01M12 6v2M17 15h.01",
  network: "M12 2a3 3 0 1 0 0 6 3 3 0 1 0 0-6zM4 16a3 3 0 1 0 0 6 3 3 0 1 0 0-6zM20 16a3 3 0 1 0 0 6 3 3 0 1 0 0-6zM10.5 8 5.5 16M13.5 8l5 8M7 19h10",
  key: "M8 3a5 5 0 1 0 3.5 8.5L21 21l-2-2 2-2-2-2-2 2-3-3M7 7h.01",

  target:"M12 3a9 9 0 1 0 9 9M12 7a5 5 0 1 0 5 5M12 12l9-9m-5 0h5v5", eye:"M2 12s3.8-7 10-7 10 7 10 7-3.8 7-10 7-10-7-10-7zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z", message:"M21 11a9 9 0 0 1-9 9c-1.7 0-3.4-.5-4.7-1.2L3 21l1.3-4.5A9 9 0 1 1 21 11zM8 11h.01M12 11h.01M16 11h.01", file:"M5 3h9l5 5v13H5zM14 3v6h5M8 13h8m-8 4h8", monitor:"M3 4h18v13H3zM8 21h8m-4-4v4",
 calendar:"M3 5h18v16H3zM7 2v6m10-6v6M3 10h18", flask:"M9 3h6m-5 0v7L4 20h16l-6-10V3M7 15h10", building:"M4 21V3h12v18M16 9h4v12M8 7h4m-4 4h4m-4 4h4", graduation:"M2 9l10-5 10 5-10 5zM6 11v6l6 3 6-3v-6", heart:"M12 21S2 14 2 7a5 5 0 0110-1 5 5 0 0110 1c0 7-10 14-10 14zM5 12h4l2-4 3 7 2-3h3", factory:"M3 21V10l6 4V8l6 5V3h5v18zM7 18h1m4 0h1m4 0h1", truck:"M2 5h13v13H2zM15 10h4l3 4v4h-7M5 18a2 2 0 104 0m8 0a2 2 0 104 0", home:"M2 11L12 3l10 8M5 10v11h14V10M10 21v-7h4v7", briefcase:"M3 7h18v14H3zM8 7V3h8v4M3 13h18",
  search: "M15 15l6 6M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z",
  rocket: "M8 16l-3 3 1-5 4-4c3-5 7-7 11-7 0 4-2 8-7 11l-4 4-5 1M15 9h.01M10 10l-5 1-3 4 5 1M14 14l-1 5-4 3-1-5",
  cube: "M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10",
  shield: "M12 3l8 3v6c0 5-4 8-8 10-4-2-8-5-8-10V6zM8 12l3 3 5-6",
  code: "M8 6l-6 6 6 6m8-12 6 6-6 6M14 3l-4 18",
  people: "M9 11a4 4 0 100-8 4 4 0 000 8zM2 21v-3a7 7 0 0114 0v3zM17 4a4 4 0 010 8m1 2a5 5 0 014 5v2",
  headset: "M3 14v-3a9 9 0 0118 0v7a3 3 0 01-3 3h-5M3 12h4v7H3zM17 12h4v7h-4z",
  bolt: "M13 2L4 14h7l-1 8 10-13h-7z",
  handshake: "M2 8l5-4 5 2 5-2 5 4-3 8-4 4-8-5zM7 4l-3 9m13-9 3 9M12 6l-4 5 3 2 4-3 5 6",
  globe: "M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18",
  layout: "M4 4h16v16H4zM4 9h16M10 9v11", server: "M4 4h16v7H4zM4 13h16v7H4zM8 7.5h.01M8 16.5h.01",
  phone: "M7 3h10v18H7zM11 18h2", game: "M6 8h12a4 4 0 010 8l-3-2H9l-3 2a4 4 0 010-8zM8 10v3M6.5 11.5h3M16 11h.01",
  cloud: "M7 18a4 4 0 010-8 5.5 5.5 0 0110.6 1.5A3.3 3.3 0 0117 18z", pen: "M4 20l4-1L19 8l-3-3L5 16zM14 7l3 3",
  design: "M4 4h7v7H4zM16.5 4a3.5 3.5 0 110 7 3.5 3.5 0 010-7zM4 20l3.5-6 3.5 6zM13 13h7v7h-7z",
  cart: "M3 4h2l2.5 11h10L20 8H6M9 19h.01M17 19h.01", spark: "M12 3l2 7 7 2-7 2-2 7-2-7-7-2 7-2z",
  chart: "M4 20V4M4 20h16M8 16v-4M12 16V8M16 16v-6", stack: "M12 3l9 5-9 5-9-5zM3 13l9 5 9-5",
};
export function Icon({ name }: { name: string }) {
  return <svg aria-hidden viewBox="0 0 24 24" className="h-8 w-8 text-cobalt" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name] || paths.stack} /></svg>;
}
