// "Artillery in Context": a plain-English introduction for the general public (owner's public-level guide, Dec 2026).
// Encyclopedia-level only: history, weapon families, roles, news debates, law and concepts. No operating instructions.
// cards: { id, title, minutes, lead, paras [], sources [ {title, publisher, year, url} ], videos [ {v, t, ch} ] (exactly one: the clip that best shows what the card explains), diagram?, hook (question the card answers),
//   didYouKnow [ {text, source {title, publisher, url}} ] (filled only from a checked research report) }
export const CONTEXT = {
  title: 'Artillery in Context',
  intro: 'New to artillery? Start here. Seven short reads explain what artillery is, where it came from, why armies have it, why it is in the news, the laws that limit it, and how modern militaries connect it to drones and sensors. No military background needed.',
  cards: [
    {
      id: 'ctx-what', title: 'What Artillery Is', minutes: 3,
      lead: 'Artillery means an army’s heavy, crew-served weapons that strike far beyond the reach of rifles and machine guns.',
      hook: 'What makes a weapon “artillery”, and not just a big gun?',
      didYouKnow: [{"text": "The “rockets’ red glare” in the United States national anthem refers to real artillery rockets. Britannica says Congreve rockets bursting during the 1814 battle at Fort McHenry inspired the line.", "source": {"title": "Congreve rocket", "publisher": "Encyclopaedia Britannica", "url": "https://www.britannica.com/technology/Congreve-rocket"}}],
      paras: [
        'Britannica defines artillery as crew-served big guns, howitzers or mortars with a calibre larger than infantry small arms. Today the word also covers rocket launchers and many missiles.',
        'Guns and howitzers fire shells from a heavy barrel. A howitzer traditionally sends its shells in a high arc, over hills and other obstacles. A well-known example is the M777 towed howitzer, often seen in reporting from Ukraine.',
        'Mortars are short, simple tubes that fire at steep angles over shorter distances. Light mortars are small enough for infantry to carry. Most modern mortars descend from the Stokes mortar of 1915.',
        'Rocket launchers fire rockets that carry their own motor, so a single truck can launch several in quick succession. The US-made M142 HIMARS is a widely reported example.',
        'Missiles are guided: they can correct their course in flight. Ballistic missiles coast on a high arc after their motor burns out; cruise missiles fly under power the whole way, like a small unmanned aircraft.'
      ],
      sources: [
        { title: 'artillery', publisher: 'Encyclopaedia Britannica', year: 'undated', url: 'https://www.britannica.com/technology/artillery' },
        { title: 'Royal Artillery', publisher: 'National Army Museum (UK)', year: 'undated', url: 'https://www.nam.ac.uk/explore/royal-artillery' }
      ],
      videos: [
        { v: 'b60E3yEubAg', t: 'Germany to send self-propelled howitzer artillery to Ukraine | DW News', ch: 'DW News' }
      ]
    },
    {
      id: 'ctx-history', title: 'A Short History', minutes: 4, diagram: 'timeline',
      lead: 'Artillery has shaped warfare for about seven centuries, and each new technology changed how armies fought and built defences.',
      hook: 'How did a powder from China end up redesigning castles?',
      didYouKnow: [{"text": "In the First World War, Germany’s long-range “Paris Gun” sent shells about 39 km up into the stratosphere. The air there is so thin that it barely slowed them, so they flew far beyond the earlier range limit.", "source": {"title": "Paris Gun", "publisher": "Encyclopaedia Britannica", "url": "https://www.britannica.com/technology/Paris-Gun"}}],
      paras: [
        'Gunpowder came from China. By the 15th and 16th centuries, cast bronze and iron cannons could break medieval castle walls, so engineers rebuilt fortresses low, thick and angled.',
        'In the late 19th century, rifled barrels, breech loading, smokeless powder and stronger explosives transformed guns. France’s 75mm field gun of 1897 absorbed its own recoil, so it could keep firing without being moved back into place.',
        'In the First World War, massed artillery, machine guns and barbed wire drove armies into trenches. Guns fired from hidden positions, and armies used balloons, aircraft and the sound of enemy guns to find their targets.',
        'The Second World War brought artillery on a vast scale: the British Royal Artillery alone grew to 960 regiments and over a million men.',
        'During the Cold War, missiles took over many roles, and both superpowers even built nuclear artillery shells. Guided weapons became reliable from the 1990s.',
        'In recent wars, especially in Ukraine, artillery works alongside mass-produced drones and long-range missiles rather than being replaced by them.'
      ],
      sources: [
        { title: 'artillery', publisher: 'Encyclopaedia Britannica', year: 'undated', url: 'https://www.britannica.com/technology/artillery' },
        { title: 'Royal Artillery', publisher: 'National Army Museum (UK)', year: 'undated', url: 'https://www.nam.ac.uk/explore/royal-artillery' },
        { title: 'Proliferation of Precision Strike: Issues for Congress (R42539)', publisher: 'Congressional Research Service', year: 'undated', url: 'https://www.everycrsreport.com/reports/R42539.html' }
      ],
      videos: [
        { v: '1pjY9W-S3cI', t: 'Sound Ranging and the End of The War', ch: 'Imperial War Museums' }
      ]
    },
    {
      id: 'ctx-why', title: 'Why Armies Have It', minutes: 3,
      lead: 'Modern armies fight with “combined arms”: infantry, armour, artillery, engineers and air power working together so each covers the others’ weaknesses.',
      hook: 'If armies have drones and jets, why do they still need big guns?',
      didYouKnow: [{"text": "At British ceremonies such as Trooping the Colour, the King’s Troop Royal Horse Artillery takes the lead when parading with its guns, even though the Household Cavalry normally ranks first in the Army.", "source": {"title": "Royal Horse Artillery", "publisher": "National Army Museum (UK)", "url": "https://www.nam.ac.uk/explore/royal-horse-artillery"}}],
      paras: [
        'Infantry hold and clear ground; armour moves and fights under protection; air power reaches far and fast but depends on weather and air defences.',
        'Artillery gives steady, all-weather firepower from behind the front line. It cannot hold ground by itself, and it depends on others to find targets, supply it and protect it.',
        'RUSI notes that in Ukraine, howitzers and mortars keep working in bad weather and when electronic jamming makes small drones less effective.',
        'Most armies keep artillery as its own branch. The British Army’s Royal Regiment of Artillery dates from 1716. Its basic unit, the battery, is about the size of an infantry company.'
      ],
      sources: [
        { title: 'Army organisation', publisher: 'National Army Museum (UK)', year: 'undated', url: 'https://www.nam.ac.uk/explore/army-organisation' },
        { title: 'Royal Artillery', publisher: 'National Army Museum (UK)', year: 'undated', url: 'https://www.nam.ac.uk/explore/royal-artillery' },
        { title: 'Emergent Approaches to Combined Arms Manoeuvre in Ukraine', publisher: 'Royal United Services Institute', year: '2025', url: 'https://www.rusi.org/explore-our-research/publications/insights-papers/emergent-approaches-combined-arms-manoeuvre-ukraine' }
      ],
      videos: [
        { v: 'PLW9QVf9JYw', t: 'The very first tanks of the First World War', ch: 'Imperial War Museums' }
      ]
    },
    {
      id: 'ctx-news', title: 'Artillery in the News', minutes: 3,
      lead: 'Since 2022, artillery has been in the news almost every day, mainly because of the war in Ukraine.',
      hook: 'Why did a plain artillery shell become front-page news?',
      paras: [
        'Neither side has controlled the air over the battlefield, so ground-launched weapons have done much of the long-range work that aircraft might otherwise do. An Italian research institute (IAI) notes that this has made long-range fires vital for hitting targets far behind the front.',
        'Ammunition became a policy story. After the Cold War many countries closed shell factories, expecting short wars; a long, high-intensity war used shells far faster than factories could make them. Governments in Europe, the United States and Asia have since been expanding production.',
        'Long-range rockets and missiles raised two debates: how far into enemy territory donated weapons should be allowed to strike, and whether expensive precision missiles or larger numbers of cheaper drones give better value.',
        'The app’s Developments page follows these stories month by month, with a Key Insights summary at the end of each month.'
      ],
      sources: [
        { title: 'Artillery in Present and Future High-Intensity Operations', publisher: 'Istituto Affari Internazionali (IAI)', year: '2024', url: 'https://www.iai.it/sites/default/files/iai2410.pdf' }
      ],
      videos: [
        { v: 'NZOEgFLCvLU', t: 'Why the 155mm Shell Is One of the World’s Most Wanted Objects Now | WSJ', ch: 'The Wall Street Journal' }
      ]
    },
    {
      id: 'ctx-law', title: 'Law and Civilians', minutes: 4,
      lead: 'International humanitarian law, also called the laws of war, limits how any war may be fought, to protect people who are not fighting.',
      hook: 'Are there rules for how a war may be fought?',
      didYouKnow: [{"text": "Clearing cluster munitions can take decades. Bosnia and Herzegovina declared itself free of them more than 30 years after its conflict ended, and Laos is still clearing contamination from the 1970s.", "source": {"title": "Frequently asked questions: Cluster munitions", "publisher": "International Committee of the Red Cross", "url": "https://www.icrc.org/en/article/faq-cluster-munitions"}}],
      paras: [
        'Distinction: attacks may be aimed only at combatants and military objectives, never at civilians.',
        'Proportionality: even a lawful attack is forbidden if the expected harm to civilians would be excessive compared with the military advantage expected.',
        'Precautions: those planning attacks must take all feasible care to spare civilians, and must cancel an attack if it turns out to be unlawful.',
        'When explosive weapons are used in towns and cities, about 90% of the casualties are civilians, according to the international declaration on explosive weapons in populated areas. Damage to power, water and hospitals causes further suffering.',
        'Cluster munitions scatter many small bomblets, some of which fail to explode and remain dangerous for years. The 2008 Convention on Cluster Munitions bans them; 112 states had joined by August 2026, but the United States, Russia and Ukraine have not. The 1997 Ottawa Treaty bans anti-personnel landmines.'
      ],
      sources: [
        { title: 'The Principle of Proportionality', publisher: 'International Committee of the Red Cross', year: '2023', url: 'https://www.icrc.org/sites/default/files/wysiwyg/war-and-law/04_proportionality-0.pdf' },
        { title: 'Political Declaration on Explosive Weapons in Populated Areas', publisher: 'EWIPA', year: '2022', url: 'https://ewipa.org/' },
        { title: 'Frequently asked questions: Cluster munitions', publisher: 'International Committee of the Red Cross', year: '2026', url: 'https://www.icrc.org/en/article/faq-cluster-munitions' },
        { title: 'FAQ: Anti-personnel mine ban convention', publisher: 'International Committee of the Red Cross', year: '2026', url: 'https://www.icrc.org/en/article/FAQ-anti-personnel-mine-ban-convention-ottawa-treaty' }
      ],
      videos: [
        { v: 'HwpzzAefx9M', t: 'What are the Rules of War? | The Laws of War | ICRC', ch: 'ICRC' }
      ]
    },
    {
      id: 'ctx-connect', title: 'How the Pieces Connect', minutes: 3, diagram: 'connect',
      lead: 'Modern militaries link three things over digital networks: ways of seeing the battlefield, the people who decide, and the weapons.',
      hook: 'Why is it so hard to hide on a modern battlefield?',
      paras: [
        'Seeing: observers, drones, radars and satellites build up a shared picture of the battlefield.',
        'Deciding: commanders, with intelligence staff and legal advisers, judge what the picture shows and whether any use of force would be lawful.',
        'Weapons: artillery, rockets, missiles or aircraft act only once a human decision has been made.',
        'News reports and research institutes call this linked chain the “kill chain” or “sensor-to-shooter”. With cheap drones everywhere, analysts describe a “transparent battlefield” where large forces find it hard to move unseen; weather and electronic jamming still limit what drones can see.',
        'A major international debate is how far computers should be allowed to help. The ICRC stresses that the law is for humans to apply, not machines, and that human judgement must stay in control of the use of force.',
        'The app’s Kill Chain view shows how different armies link their sensors and weapons.'
      ],
      sources: [
        { title: 'Autonomous Weapon Systems and International Humanitarian Law: Selected Issues', publisher: 'International Committee of the Red Cross', year: '2026', url: 'https://www.icrc.org/en/article/autonomous-weapon-systems-and-international-humanitarian-law-selected-issues' }
      ],
      videos: [
        { v: 'xOyrr_hTUHo', t: 'Why it’s so much harder to hide on the battlefield | The Economist', ch: 'The Economist' }
      ]
    }
  ],
  // Who each source is, in plain words, with a link to the organisation's own About page.
  aboutSources: {
    'Encyclopaedia Britannica': { kind: 'General encyclopaedia, first published in Edinburgh in 1768; articles by experts and checked by its editors', url: 'https://corporate.britannica.com/about-us' },
    'National Army Museum (UK)': { kind: 'The British Army’s national museum in London', url: 'https://www.nam.ac.uk/about' },
    'International Committee of the Red Cross': { kind: 'Neutral, independent humanitarian organisation and guardian of the laws of war', url: 'https://www.icrc.org/en/who-we-are' },
    'Royal United Services Institute': { kind: 'Independent UK defence and security research institute, founded in 1831', url: 'https://www.rusi.org/about/our-purpose' },
    'Istituto Affari Internazionali (IAI)': { kind: 'Independent Italian research institute on international affairs', url: 'https://www.iai.it/en/about-us' },
    'Congressional Research Service': { kind: 'Non-partisan research service of the US Congress, part of the Library of Congress', url: 'https://www.loc.gov/crsinfo/' },
    'EWIPA': { kind: 'Official site of the international declaration on explosive weapons in populated areas (UN Office for Disarmament Affairs)', url: 'https://ewipa.org/' }
  },
  // Words added to the app's Glossary for this section (shown as the seventh card).
  glossaryTerms: ['Artillery', 'Howitzer', 'Mortar', 'Shell', 'Calibre', 'Battery', 'Self-propelled artillery', 'Rocket artillery', 'Missile', 'Ballistic missile', 'Cruise missile', 'Precision-guided munition', 'Proximity fuze', 'Loitering munition', 'Combined arms', 'Counter-battery fire', 'Kill chain', 'Sensor-to-shooter', 'Transparent battlefield', 'International humanitarian law', 'Cluster munition', 'Unexploded ordnance', 'Autonomous weapon system']
};
