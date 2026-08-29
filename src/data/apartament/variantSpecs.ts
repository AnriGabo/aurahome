
export interface VariantSpace {
  label: string;
  area: number; // მ²
}

export interface VariantSpec {
  spaces: VariantSpace[];
  livingArea: number; // საცხოვრებელი ფართი, მ²
  totalArea: number; // ჯამური ფართი, მ²
}

export const VARIANT_SPECS: VariantSpec[] = [
  // ── სლოტი 0 · ფურცელი apart10 — 1 საძინებელი ──
  {
   spaces: [
      { label: 'ჰოლი', area: 4.46 },
      { label: 'მისაღები', area: 17.19 },
      { label: 'საძინებელი', area: 12.09 },
      { label: 'WC', area: 4.38 },
      { label: 'ტერასა', area: 5.4 },
    ],
    livingArea: 38.1,
    totalArea: 43.5,
  },
  // ── სლოტი 1 · ფურცელი apart13 — 3 საძინებელი, 2 WC ──
  {
     spaces: [ 
      { label: 'ჰოლი', area: 15.53 },
      { label: 'მისაღები', area: 20.09 },
      { label: 'საძინებელი 1', area: 12.92 },
      { label: 'საძინებელი 2', area: 12.79 },
      { label: 'საძინებელი 3', area: 12.81 },
      { label: 'WC 1', area: 4.97 },
      { label: 'WC 2', area: 4.98 },
      { label: 'ტერასა', area: 11.18 },
      { label: 'აივანი', area: 7.25 },
    ],
    livingArea: 84.2,
    totalArea: 102.6,
  },
  // ── სლოტი 2 · ფურცელი apart11 — 1 საძინებელი ──
  {
    spaces: [
      { label: 'ჰოლი', area: 4.86 },
      { label: 'მისაღები', area: 18.06 },
      { label: 'საძინებელი', area: 12.09 },
      { label: 'WC', area: 4.38 },
      { label: 'ტერასა', area: 5.7 },
    ],
    livingArea: 39.4,
    totalArea: 45.1,
  },
  // ── სლოტი 3 · ფურცელი apart12 — 2 საძინებელი ──
  {
    spaces: [
      { label: 'ჰოლი', area: 7.79 },
      { label: 'მისაღები', area: 24.53 },
      { label: 'საძინებელი 1', area: 12.2 },
      { label: 'საძინებელი 2', area: 9.75 },
      { label: 'WC', area: 5.55 },
      { label: 'ტერასა', area: 10.82 },
    ],
    livingArea: 59.8,
    totalArea: 70.6,
  },
  // ── სლოტი 4 · ფურცელი apart14 — 2 საძინებელი ──
  {
    spaces: [
      { label: 'ჰოლი', area: 6.74 },
      { label: 'მისაღები', area: 23.92 },
      { label: 'საძინებელი 1', area: 12.1 },
      { label: 'საძინებელი 2', area: 9.65 },
      { label: 'WC', area: 4.41 },
      { label: 'ტერასა', area: 12.05 },
    ],
    livingArea: 56.8,
    totalArea: 68.9,
  },
];
