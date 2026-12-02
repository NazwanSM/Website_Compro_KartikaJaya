interface OrganizationRole {
  id: string;
  title: string;
  name: string;
  x: number;
  y: number;
  tall?: boolean;
  dividerY?: number;
  titleBaseline?: number;
  nameBaseline?: number;
  titleOffset?: number;
  nameOffset?: number;
  titleSize?: number;
}

export const organogramSize = { width: 1362, height: 681.6 };

// Positions and text baselines use unscaled diagram coordinates.
export const organizationRoles: OrganizationRole[] = [
  {
    id: "direktur-utama",
    title: "Direktur Utama",
    name: "Andi Kurniawan",
    x: 541,
    y: 1,
    tall: true,
    dividerY: 59.37,
    titleBaseline: 35.48,
    nameBaseline: 100.06,
    titleOffset: 0.5,
    nameOffset: -1.5,
  },
  {
    id: "komisaris",
    title: "Komisaris",
    name: "Kartika",
    x: 901,
    y: 1,
    tall: true,
    dividerY: 59.37,
    titleBaseline: 40.48,
    nameBaseline: 100.48,
    nameOffset: 1.84,
  },
  {
    id: "wakil-direktur",
    title: "Wakil Direktur",
    name: "M. Arya Valentino F.",
    x: 761,
    y: 184.3,
    tall: true,
  },
  {
    id: "hse",
    title: "Health, Safety and\nEnvironment",
    name: "Sopiana",
    x: 361,
    y: 235.2,
    tall: true,
    titleBaseline: 27.68,
    titleSize: 20,
    nameOffset: 0.43,
  },
  {
    id: "administration",
    title: "Administration",
    name: "Serly Viviani",
    x: 1,
    y: 440.6,
    titleOffset: 0.44,
    nameBaseline: 68.48,
  },
  {
    id: "quality",
    title: "Quality",
    name: "Suhendri",
    x: 281,
    y: 440.6,
  },
  {
    id: "operational",
    title: "Operational",
    name: "Hafid Kurnaen",
    x: 561,
    y: 440.6,
    titleBaseline: 28.48,
    nameBaseline: 68.48,
    nameOffset: 0.25,
  },
  {
    id: "quantity",
    title: "Quantity",
    name: "Nabila Febyanti",
    x: 841,
    y: 440.6,
    titleBaseline: 28.48,
    nameBaseline: 68.48,
    nameOffset: 0.25,
  },
  {
    id: "engineering",
    title: "Engineering",
    name: "M. Wahayu",
    x: 1121,
    y: 441,
    dividerY: 39.6,
    titleBaseline: 30.49,
    nameBaseline: 68.08,
  },
  {
    id: "logistic",
    title: "Logistic",
    name: "Ari Rachmadi",
    x: 421,
    y: 600.6,
    nameOffset: -2,
  },
  {
    id: "supervisor",
    title: "Supervisor",
    name: "M. Roni",
    x: 701,
    y: 600.6,
    nameOffset: -2,
  },
];

type Point = [x: number, y: number];

export interface OrganogramConnector {
  points: [Point, Point, ...Point[]];
  radius?: number;
}

export const organogramConnectors: OrganogramConnector[] = [
  // Direktur Utama, Wakil Direktur, dan HSE
  { points: [[681, 122.17], [681, 440.6]] },
  { points: [[681, 244.85], [761, 244.85]] },
  { points: [[621, 295.77], [681, 295.77]] },

  // Cabang pada deret unit kerja
  {
    points: [[121, 440.6], [121, 402.72], [1241, 402.72], [1241, 441]],
    radius: 6,
  },
  { points: [[401, 440.6], [401, 402.72], [410, 402.72]], radius: 6 },
  { points: [[961, 440.6], [961, 402.72], [952, 402.72]], radius: 6 },

  // Operational, Logistic, dan Supervisor
  { points: [[681, 520.6], [681, 554.6]] },
  {
    points: [[681, 554.6], [681, 560.6], [541, 560.6], [541, 600.6]],
    radius: 6,
  },
  {
    points: [[681, 554.6], [681, 560.6], [821, 560.6], [821, 600.6]],
    radius: 6,
  },
];

export const commissionerConnectors: (OrganogramConnector & {
  dash: [length: number, gap: number];
  dashOffset: number;
})[] = [
  { points: [[801, 60.37], [901, 60.37]], dash: [9.44, 4.72], dashOffset: 4.72 },
];
