// Keep the voyage controls legible over both bright water and the night sky.
const paths = {
  close: 'M5 5l14 14M19 5 5 19',
  expand: 'm5 15 7-7 7 7',
  compact: 'm5 9 7 7 7-7',
  info: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM12 11v6m0-10v.5',
  menu: 'M3 5h18M3 12h18M3 19h18',
  sun: 'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5',
  twilight: 'M2 16h20M5 20h14M6 16a6 6 0 0 1 12 0M12 3v3M3 7l2 2M21 7l-2 2',
  moon: 'M21 14A9.5 9.5 0 0 1 10 3a9.5 9.5 0 1 0 11 11Z',
  map: 'M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3ZM9 3v15m6 3V6',
  sound: 'M3 9h4l5-4v14l-5-4H3ZM16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12',
  muted: 'M3 9h4l5-4v14l-5-4H3ZM16 10l5 5m0-5-5 5',
  search: 'M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Zm-2.3 5.7L22 22',
  rudder: 'M20 12a8 8 0 1 1-16 0 8 8 0 0 1 16 0ZM12 1v22M1 12h22M4 4l16 16M4 20 20 4',
  logbook: 'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5Q16 3 12 6Zm0 0v14',
  compass: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM17 7l-3 7-7 3 3-7Z',
  anchor: 'M15 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM12 8v13M8 11h8M3 14q1 6 9 7 8-1 9-7M2 17l1-3 3 1m12 0 3-1 1 3',
  ship: 'M12 2v14M12 3 3 13h9m3-7 5 7h-5M2 16h20l-4 5H6Z',
  balloon: 'M9 16C7 14 4 12 4 9a8 7 0 1 1 16 0c0 3-3 5-5 7ZM12 2q-6 6-1 14m1-14q6 6 1 14M10 19v3h4v-3',
  plane: 'M22 2q-2-1-4 1l-5 5-9-2-2 2 8 4-4 5-3-1-1 2 3 1 1 3 2-1-1-3 5-4 4 8 2-2-2-9 5-5q2-2 1-4Z',
  satellite: 'm4 9 7-7 3 3-7 7Zm6 10 7-7 3 3-7 7ZM9 10l4 4m-2-6 4 4M3 15a6 6 0 0 1 6 6M3 19a2 2 0 0 1 2 2M17 3l4 4',
  globe: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM2 12h20M12 2q-8 10 0 20 8-10 0-20Z'
};

export function voyageIcon(name, size = 20) {
  return `<svg class="v-line-icon" aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24"
    fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`;
}
