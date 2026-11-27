// NusaStat data: public figures for Indonesia, compiled from public releases
// (BPS, Bank Indonesia, World Bank). Values are rounded; the latest year is
// 2024 unless a row says otherwise. All figures live in this file so the site
// works with no network request at all.
export const META = {
  country: "Indonesia",
  siteName: "NusaStat",
  updated: "November 2026",
  note: "Figures compiled from public releases (BPS, Bank Indonesia, World Bank); rounded to the precision shown. Latest year 2024 unless noted.",
};

export const KPI = [
  { id: "pop", label: "Population", value: "283.5 jt", sub: "2024 · +1.0% / year", change: "+1.0%" },
  { id: "gdp", label: "GDP (nominal)", value: "US$ 1.37 T", sub: "Rp 22,139 T · 2024", change: "+5.03%" },
  { id: "gdppc", label: "GDP per capita", value: "US$ 4,815", sub: "2024 · nominal", change: "-2.5%" },
  { id: "unemp", label: "Unemployment", value: "4.91%", sub: "Aug 2024 · open unemployment", change: "-0.41 pt" },
  { id: "poverty", label: "Poverty rate", value: "8.57%", sub: "Sep 2024 · of population", change: "-0.79 pt" },
  { id: "infl", label: "Inflation (CPI)", value: "1.57%", sub: "2024 · year on year", change: "-1.04 pt" },
  { id: "life", label: "Life expectancy", value: "74.2 yrs", sub: "2024 · at birth", change: "+0.2" },
  { id: "hdi", label: "Human Dev. Index", value: "0.728", sub: "2023 · UNDP, high", change: "+0.015" },
];

// Yearly series, 2015-2024. `change` is only used where the chart needs it.
export const SERIES = {
  years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
  gdpGrowth: [4.88, 5.03, 5.07, 5.17, 5.02, -2.07, 3.7, 5.31, 5.05, 5.03],
  population: [255.6, 258.7, 261.9, 265.0, 268.1, 270.2, 273.9, 275.8, 278.7, 283.5],
  inflation: [3.35, 3.02, 3.61, 3.13, 2.72, 1.68, 1.87, 5.51, 2.61, 1.57],
  poverty: [11.22, 10.86, 10.64, 9.82, 9.41, 10.19, 9.71, 9.57, 9.36, 8.57],
  unemployment: [6.18, 5.61, 5.5, 5.34, 5.28, 7.07, 6.49, 5.86, 5.32, 4.91],
};

// Share of GDP by sector, 2024 (%). Rounded; sums to 100.
export const SECTORS = [
  { name: "Manufacturing", share: 18.9 },
  { name: "Trade & repair", share: 12.9 },
  { name: "Agriculture & fishing", share: 12.5 },
  { name: "Construction", share: 10.0 },
  { name: "Mining & quarrying", share: 8.9 },
  { name: "Transport & storage", share: 5.4 },
  { name: "Finance & insurance", share: 4.2 },
  { name: "Information & comm.", share: 4.1 },
  { name: "Other services", share: 23.1 },
];

// Age structure 2024: share of population by band, split male / female (%).
export const AGE_BANDS = [
  { band: "0–14", male: 12.3, female: 11.8 },
  { band: "15–29", male: 12.6, female: 12.2 },
  { band: "30–44", male: 11.4, female: 11.2 },
  { band: "45–59", male: 8.6, female: 8.7 },
  { band: "60+", male: 5.1, female: 5.9 },
];

// Largest provinces, 2024. Population in millions, density per km2.
export const PROVINCES = [
  { name: "Jawa Barat", pop: 49.94, density: 1412, share: 17.6 },
  { name: "Jawa Timur", pop: 41.81, density: 874, share: 14.7 },
  { name: "Jawa Tengah", pop: 38.05, density: 1100, share: 13.4 },
  { name: "Sumatera Utara", pop: 15.59, density: 214, share: 5.5 },
  { name: "Banten", pop: 12.43, density: 1288, share: 4.4 },
  { name: "DKI Jakarta", pop: 10.68, density: 15328, share: 3.8 },
  { name: "Sulawesi Selatan", pop: 9.45, density: 202, share: 3.3 },
  { name: "Lampung", pop: 9.32, density: 269, share: 3.3 },
  { name: "Sumatera Selatan", pop: 8.85, density: 96, share: 3.1 },
  { name: "Riau", pop: 6.88, density: 79, share: 2.4 },
  { name: "Sumatera Barat", pop: 5.76, density: 137, share: 2.0 },
  { name: "Nusa Tenggara Timur", pop: 5.66, density: 117, share: 2.0 },
  { name: "Kalimantan Barat", pop: 5.65, density: 38, share: 2.0 },
  { name: "Nusa Tenggara Barat", pop: 5.6, density: 283, share: 2.0 },
  { name: "Aceh", pop: 5.55, density: 95, share: 2.0 },
];

export const TRADE = [
  { label: "Exports of goods", value: "US$ 264.7 bn", sub: "2024 · coal, palm oil, nickel" },
  { label: "Imports of goods", value: "US$ 233.7 bn", sub: "2024 · machinery, fuels, steel" },
  { label: "Trade balance", value: "+US$ 31.0 bn", sub: "2024 · surplus, 5th year running" },
  { label: "Rupiah / US$ (avg)", value: "Rp 15,840", sub: "2024 average" },
];

export const PEOPLE = [
  { label: "Literacy, age 15+", value: "97.3%", sub: "2024 · can read and write" },
  { label: "Mean years of schooling", value: "9.2 yrs", sub: "2024 · age 25+" },
  { label: "Stunting, under-5s", value: "19.8%", sub: "2024 · down from 21.5% in 2023" },
  { label: "Infant mortality", value: "16.5 / 1,000", sub: "2023 · live births" },
  { label: "Labour force", value: "152.1 m", sub: "Aug 2024 · participation 70.5%" },
  { label: "Informal workers", value: "57.9%", sub: "Aug 2024 · of employed" },
];

export const RELEASES = [
  { date: "Nov 2026", title: "Labour force survey, August 2026 round", tag: "Employment" },
  { date: "Oct 2026", title: "Consumer prices, September 2026: inflation 1.6% yoy", tag: "Prices" },
  { date: "Sep 2026", title: "Poverty profile, March 2026: 8.4% of population", tag: "Welfare" },
  { date: "Aug 2026", title: "GDP, Q2 2026: economy grows 5.1% yoy", tag: "Economy" },
];
