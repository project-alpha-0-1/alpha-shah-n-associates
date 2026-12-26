/** 24 x 24 outline icons, drawn with a 1.6px stroke. */
export const ICON_PATHS = {
  arrow: 'M5 12h14M13 6l6 6-6 6',
  briefcase: 'M3 8h18v11H3zM9 8V5h6v3M3 13h18M12 12v2',
  clock: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3.5 2',
  close: 'M6 6l12 12M18 6L6 18',
  document: 'M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6',
  gavel: 'M13 4l7 7M10 7l7 7M12 5l-3 3 7 7 3-3M12.5 11.5L4 20M13 21h8',
  home: 'M3 11l9-7 9 7M5.5 9.5V20h13V9.5M10 20v-6h4v6',
  landmark: 'M3 9l9-5 9 5zM5 9v8M10 9v8M14 9v8M19 9v8M3 20h18M4 17h16',
  mail: 'M3 6h18v12H3zM3 7l9 7 9-7',
  menu: 'M4 7h16M4 12h16M4 17h16',
  message: 'M4 20l1.3-4A8 8 0 1 1 8 18.8zM9 10.5h6M9 13.5h4',
  phone:
    'M6 3h3l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v3a3 3 0 0 1-3 3A15 15 0 0 1 3 6a3 3 0 0 1 3-3z',
  pin: 'M12 21s7-6.2 7-11.5a7 7 0 0 0-14 0C5 14.8 12 21 12 21zM12 7a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z',
  ruler: 'M3 15L15 3l6 6L9 21zM7 11l2 2M10 8l3 3M13 5l2 2',
  scales: 'M12 3v18M7 21h10M4 7h16M6 7l-3 7a3 3 0 0 0 6 0zM18 7l-3 7a3 3 0 0 0 6 0z',
  stamp: 'M5 21h14M5 17h14v-3h-5c0-3 2-4 2-7a4 4 0 0 0-8 0c0 3 2 4 2 7H5z',
  users:
    'M9 5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zM2.5 20a6.5 6.5 0 0 1 13 0M16 5.5a3.2 3.2 0 0 1 0 6M18 14.5a6 6 0 0 1 3.5 5.5',
} as const;

export type IconName = keyof typeof ICON_PATHS;
