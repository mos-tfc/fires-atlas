// The World tab: armies grouped by region, and conflicts that group existing entries from every army.
// An army appears once it has entries (a country topic gives it a page with lessons; the US opens the Library,
// since the core course in Learn is built on it). A conflict lists entry ids, newest lessons first; an id that
// no longer exists is skipped. Add a new army to its region here, and a new case study as a conflict.
export const REGIONS = [
  { name: 'Americas', armies: ['United States'] },
  { name: 'Europe', armies: ['Russia', 'Ukraine'] },
  { name: 'Northeast Asia', armies: ['China', 'Japan', 'North Korea', 'South Korea'] },
  { name: 'South Asia', armies: ['India'] },
  { name: 'Southeast Asia', armies: ['Indonesia', 'Malaysia', 'Singapore', 'Thailand'] },
  { name: 'Oceania', armies: ['Australia'] }
];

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
