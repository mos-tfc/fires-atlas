// The World tab: armies grouped by region, and conflicts that group existing entries from every army.
// An army appears once it has entries (a country topic gives it a page with lessons; the US opens the Library,
// since the core course in Learn is built on it). A conflict lists entry ids, newest lessons first; an id that
// no longer exists is skipped. Add a new army to its region here, and a new case study as a conflict.
export const REGIONS = [
  { name: 'Americas', armies: ['United States'], centre: [-98, 30], zoom: 1.5 },
  { name: 'Europe', armies: ['Russia', 'Ukraine'], centre: [32, 52], zoom: 1.3 },
  { name: 'Northeast Asia', armies: ['China', 'Japan', 'North Korea', 'South Korea'], centre: [122, 37], zoom: 2.2 },
  { name: 'South Asia', armies: ['India'], centre: [79, 20], zoom: 1.9 },
  { name: 'Southeast Asia', armies: ['Indonesia', 'Malaysia', 'Singapore', 'Thailand'], centre: [108, 6], zoom: 2.0 },
  { name: 'Oceania', armies: ['Australia'], centre: [134, -24], zoom: 1.7 }
];

// zoom: how far the globe zooms in when the region is chosen (1 = whole globe).
// The globe: one tappable dot per army [longitude, latitude] (a capital or the country's middle; Singapore is too small
// to draw at this scale, so its dot is all it has), and the world outline's name where it differs from the army's.
// Outline: Natural Earth 1:110m via world-atlas (public domain), public/world-110m.json. Borders are simplified.
export const ARMY_POINTS = {
  'United States': [-98, 39], Russia: [37.6, 55.8], Ukraine: [31, 49.2], China: [104, 34], Japan: [138.5, 36.5],
  'North Korea': [126.9, 40.1], 'South Korea': [127.9, 36.4], India: [78.9, 22], Indonesia: [113, -2.5],
  Malaysia: [101.9, 4.2], Singapore: [103.82, 1.35], Thailand: [100.9, 15.5], Australia: [134, -25.5]
};
export const OUTLINE_NAMES = { 'United States': 'United States of America' };

export const CONFLICTS = [
  {
    id: 'russia-ukraine', name: 'Russia–Ukraine War', when: '2014–present (full-scale from 2022)',
    blurb: 'The largest artillery war in decades: drones over the guns, jamming against guided rounds, counter-fire in minutes and the return of mass.',
    entries: ['ukr-les-lessons', 'les-ta-ukraine', 'les-cannon-drones-gps', 'les-amm-ukraine', 'les-rkt-ukraine', 'les-c2-ukraine-stack', 'les-c2-ukraine-ew',
      'les-tfd-gps-jamming', 'les-lm-ukraine-apps', 'les-cf-three-minute', 'les-sus-ukraine', 'les-sus-stocks', 'ukr-sus-maintenance', 'ukr-les-chmr', 'rus-les-loac',
      'les-ukraine-uas', 'les-ukraine-ew', 'les-ukraine-cb', 'ukr-eq-himars', 'ukr-eq-neptune', 'ukr-ttp-met', 'kpa-les-kursk-drones', 'kpa-eq-koksan',
      'chn-les-ukraine', 'jpn-les-ukraine', 'kor-les-drones']
  },
  {
    id: 'thai-cambodia-2025', name: 'Thai–Cambodian Border Fighting', when: '2025',
    blurb: 'Fighting in July and December 2025 tested Thai artillery against rocket fire, with drones used ahead of strike aircraft.',
    entries: ['tha-les-border-2025', 'tha-les-drones']
  },
  {
    id: 'sindoor-2025', name: 'Operation Sindoor (India–Pakistan)', when: 'May 2025',
    blurb: 'Counter-battery fire on the Line of Control, loitering munitions and missile exchanges, and the changes India made afterwards.',
    entries: ['ind-les-sindoor-guns', 'ind-les-sindoor-drones', 'ind-les-after-sindoor']
  },
  {
    id: 'gaza-2023', name: 'Gaza', when: '2023–2024',
    blurb: 'Fire support at close range in dense urban terrain, at company and battalion level.',
    entries: ['les-gaza-2023']
  },
  {
    id: 'nagorno-karabakh-2020', name: 'Nagorno-Karabakh', when: '2020',
    blurb: 'Persistent drone observation stripped concealment from dug-in artillery and shortened the time to strike.',
    entries: ['les-ta-nk-2020', 'les-nk-2020', 'les-cf-three-minute']
  },
  {
    id: 'iraq-afghanistan', name: 'Iraq and Afghanistan', when: '2003–2021',
    blurb: 'Weapon-locating radars defending static bases against rockets and mortars.',
    entries: ['les-ta-iraq-afghanistan', 'sgp-les-counterfire']
  },
  {
    id: 'yeonpyeong-2010', name: 'Yeonpyeong Shelling', when: '2010',
    blurb: 'North Korean shelling of a South Korean island, and what Seoul changed afterwards.',
    entries: ['kor-les-yeonpyeong']
  },
  {
    id: 'kargil-1999', name: 'Kargil', when: '1999',
    blurb: 'Massed guns in high mountains, and the cost of having no weapon-locating radars.',
    entries: ['ind-les-kargil']
  }
];

// The side of its dot where each army's name sits on the globe, matching the map (north above, west to the left...):
// [1, 0] east, [-1, 0] west, [0, -1] north, [0, 1] south. If that side is taken, the name moves to the nearest free spot.
export const LABEL_SIDES = {
  'North Korea': [0, -1], 'South Korea': [1, 0], Japan: [1, 0], China: [-1, 0], Russia: [0, -1], Ukraine: [-1, 0],
  India: [-1, 0], Thailand: [0, -1], Malaysia: [-1, 0], Singapore: [0, 1], Indonesia: [1, 0], Australia: [0, 1], 'United States': [1, 0]
};
