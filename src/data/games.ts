// Registry for the /games section. Add an entry here (plus its page) to list a new game.

export type GameCategory = '3d' | 'strategy' | 'puzzle';

export interface GameEntry {
  index?: string;
  slug: string;
  title: string;
  tagline: string;
  description: string;
  href: string;
  status: 'playable' | 'in progress';
  featured?: boolean;
  genreLabel: string;
  categories: GameCategory[];
  tags: string[];
  /** Quiet catalog accent metadata (reserved for data consumers). */
  accent: string;
  /** Banner media kind — all shipped entries use real 16:9 WebP gameplay frames. */
  banner: 'image';
  image: string;
  imageAlt: string;
  engine?: string;
  highlights?: { label: string; value: string }[];
  /** Third-party art credits attributed on /games/. */
  credits?: { label: string; href: string; license: string }[];
}

export interface ReelChapter {
  index: string;
  slug: string;
  title: string;
  genreLabel: string;
  summary: string;
  href: string;
  startSec: number;
}

export const games: GameEntry[] = [
  {
    index: '01',
    slug: 'north-bengal-drive',
    title: 'North Bengal Drive',
    tagline: "From Siliguri's plains to Mirik's misty tea hills.",
    description:
      'Explore a 3D open world built from real OpenStreetMap roads and Himalayan foothill elevation across Bagdogra, Siliguri, Sukna, Tindharia and Mirik. Drive cars, ride a motorbike, fly a helicopter, take a boat, or walk through monsoon rain with umbrellas and living traffic.',
    href: '/north-bengal-drive/',
    status: 'playable',
    featured: true,
    genreLabel: '3D Open World',
    categories: ['3d'],
    tags: ['3D', 'Open world', 'Driving', 'Real OSM map', 'Single player'],
    accent: '#34d399',
    banner: 'image',
    image: '/games/north-bengal-drive.webp',
    imageAlt:
      'Driving a silver car along a sunlit hillside road surrounded by tea hills and tall trees in North Bengal Drive',
    engine: 'Three.js',
    highlights: [
      { label: 'Modes', value: 'Drive, bike, walk, boat, fly' },
      { label: 'World', value: 'Real OSM roads & DEM terrain' },
      { label: 'Atmosphere', value: 'Monsoon rain, traffic, day/night' },
    ],
    credits: [
      { label: 'OpenStreetMap', href: 'https://www.openstreetmap.org/copyright', license: 'ODbL' },
      { label: 'MPFB2 / MakeHuman', href: 'https://static.makehumancommunity.org/', license: 'CC0' },
    ],
  },
  {
    index: '02',
    slug: 'nichirin-dawn',
    title: 'Nichirin Dawn',
    tagline: 'Breathe steady. Cut through the Taisho night.',
    description:
      'Third-person 3D cel-shaded anime sword action set across a haunted Taisho mountain region. Fight alongside Nezuko with Water Breathing, Hinokami Kagura combos, blade trails, and Total Concentration parries.',
    href: '/play/nichirin-dawn/',
    status: 'playable',
    genreLabel: '3D Sword Action',
    categories: ['3d'],
    tags: ['3D', 'Action', 'Cel-shaded', 'Combat', 'Single player'],
    accent: '#ff6b57',
    banner: 'image',
    image: '/games/nichirin-dawn.webp',
    imageAlt:
      'Tanjiro leaping through a glowing golden striated Hinokami katana arc beside Nezuko across rain-slicked flagstones beneath purple wisteria arches and amber paper lanterns in Nichirin Dawn',
    engine: 'Three.js',
  },
  {
    index: '03',
    slug: 'redline-coast',
    title: 'Redline Coast',
    tagline: 'Carve sunset hairpins, duel across a storm bridge, and jump the departing ferry.',
    description:
      'Drive a matte midnight-blue widebody twin-turbo coupe with a carbon-fiber hood and active rear wing down dusk mountain switchbacks, weaving traffic and chaining handbrake drifts to charge twin-stage nitrous. Beat the matte-black Apex Rival across a rain-slicked suspension bridge, then evade police interceptors and a circling helicopter searchlight through the port gauntlet to clear the departing cargo ferry ramp.',
    href: '/play/redline-coast/',
    status: 'playable',
    genreLabel: '3D Street Racing',
    categories: ['3d'],
    tags: ['3D', 'Racing', 'Drift', 'Chase', 'Single player'],
    accent: '#38bdf8',
    banner: 'image',
    image: '/games/redline-coast.webp',
    imageAlt:
      'Matte midnight-blue twin-turbo coupe firing blue Stage 2 nitrous flames across a rain-slicked suspension bridge behind the matte-black Apex Rival hypercar',
    engine: 'Three.js',
  },
  {
    index: '04',
    slug: 'coastal-drift',
    title: 'Coastal Drift',
    tagline: 'Pure Canvas 2D Mode 7 pixel-art peninsula racing.',
    description:
      'Slide a retro wedge coupe along a sun-drenched Mediterranean peninsula with sprite-stacked 3D silhouettes and seamless overhead, chase, and interactive first-person cockpit cameras.',
    href: '/play/coastal-drift/',
    status: 'playable',
    genreLabel: '2.5D Mode 7 Racer',
    categories: ['3d'],
    tags: ['2.5D', 'Pixel art', 'Mode 7', 'Racing', 'Single player'],
    accent: '#ff9b42',
    banner: 'image',
    image: '/games/coastal-drift.webp',
    imageAlt:
      'Red retro pixel-art wedge coupe chasing a blue rival along a sunlit Mediterranean coastal peninsula road past terracotta villas and palm trees in Coastal Drift',
    engine: 'Canvas 2D',
  },
  {
    index: '05',
    slug: 'paper-glider-post',
    title: 'Paper Glider Post',
    tagline: 'Deliver the mail before the sun sets.',
    description:
      'Fly a folded paper airplane across a golden-hour sky archipelago of mossy windmill spires. Deliver letters to 12 floating postboxes in the 90-second Sunset Run, thread golden wind-rings for a speed surge and ride warm updrafts out of the cloud sea, or switch to Free Flight and just drift.',
    href: '/play/paper-glider-post/',
    status: 'playable',
    genreLabel: '3D Flight',
    categories: ['3d'],
    tags: ['3D', 'Flight', 'Arcade', 'Cozy', 'Single player'],
    accent: '#f3b63e',
    banner: 'image',
    image: '/games/paper-glider-post.webp',
    imageAlt:
      'A folded paper airplane gliding over a sea of low-poly clouds toward mossy windmill spires at golden hour in Paper Glider Post',
    engine: 'Three.js',
  },
  {
    index: '06',
    slug: 'tideglass-harbor',
    title: 'Tideglass Harbor',
    tagline: 'Tow the lanterns home and wake the lighthouses.',
    description:
      'Pilot a little red tugboat through a misty twilight harbor. Hook drifting sea-lanterns onto a golden tow-rope, chain up to four behind you, and reel them into four dark lighthouses to light their beams and push back the mist. Race the two-minute Harbor Shift or take your time in Cozy Drift.',
    href: '/play/tideglass-harbor/',
    status: 'playable',
    genreLabel: '3D Cozy Arcade',
    categories: ['3d'],
    tags: ['3D', 'Boat', 'Arcade', 'Cozy', 'Single player'],
    accent: '#ffb54d',
    banner: 'image',
    image: '/games/tideglass-harbor.webp',
    imageAlt:
      'A red tugboat towing glowing sea-lanterns past a lighthouse bursting into light in a misty teal harbor at twilight in Tideglass Harbor',
    engine: 'Three.js',
  },
  {
    index: '07',
    slug: 'dune-skimmer',
    title: 'Dune Skimmer',
    tagline: 'Carve sunlit dunes and soar through ancient arches before dusk.',
    description:
      'Pilot a cream-and-terracotta hover sand-skiff across rolling sunset dunes. Carve downslope to build speed with golden sand plumes, launch off crests through colossal half-buried sandstone arches and 12 glowing Wind-Gates in the 90-second Solar Run, or drift endlessly across the desert.',
    href: '/play/dune-skimmer/',
    status: 'playable',
    genreLabel: '3D Desert Surf',
    categories: ['3d'],
    tags: ['3D', 'Arcade', 'Flow', 'Desert', 'Single player'],
    accent: '#f08a4b',
    banner: 'image',
    image: '/games/dune-skimmer.webp',
    imageAlt:
      'A cream-and-terracotta hover sand-skiff carving across sunlit desert dunes leaving turquoise ribbons toward a sandstone arch and golden sunset particles in Dune Skimmer',
    engine: 'Three.js',
  },
  {
    index: '08',
    slug: 'lunar-alibi',
    title: 'Lunar Alibi',
    tagline: 'Finish your tasks. Find the saboteur before the base goes dark.',
    description:
      'A top-down social-deduction game on a cel-shaded moon base. Crew race through mini-tasks across ten rooms while one or two saboteurs vent between rooms, kill the lights and trigger reactor meltdowns. Report bodies, check the security cameras and admin map, then argue it out in a 50-second meeting and vote. Play solo against smart bots, or share a five-letter room code and play online with friends, peer to peer.',
    href: '/play/lunar-alibi/',
    status: 'playable',
    genreLabel: 'Social Deduction',
    categories: ['strategy'],
    tags: ['2D', 'Social deduction', 'Online multiplayer', 'Bots', 'Party'],
    accent: '#4fd6e8',
    banner: 'image',
    image: '/games/lunar-alibi.webp',
    imageAlt:
      'Cel-shaded astronauts gathered around a holo-table and emergency button in a moon-base cafeteria with a downed green crewmate beacon in Lunar Alibi',
    engine: 'Canvas 2D · WebRTC',
  },
  {
    index: '09',
    slug: 'year-zero',
    title: 'Year Zero',
    tagline: 'A civilization that remembers.',
    description:
      'Found a people in Year Zero and guide them toward the stars across a storybook 3D world of hexes: towns that grow from huts to glass towers, chibi armies whose battles play out as little films, and rival rulers who receive you in their halls. Every world comes from a shareable seed, and the game writes a history from what you actually do: wars and betrayals, famines and plagues, rulers who earn their names, and the ruins of peoples who came before.',
    href: '/play/year-zero/',
    status: 'playable',
    genreLabel: '4X Strategy',
    categories: ['3d', 'strategy'],
    tags: ['Strategy', '4X', '3D', 'Procedural', 'Single player'],
    accent: '#d9a441',
    banner: 'image',
    image: '/games/year-zero.webp',
    imageAlt:
      'Hand-painted storybook 3D hex map with lush forests, winding blue river, mountains, and scout units surrounded by parchment fog of war in Year Zero',
    engine: 'Three.js',
    credits: [
      { label: 'Kenney', href: 'https://kenney.nl/assets/hexagon-pack', license: 'CC0' },
      { label: 'game-icons.net', href: 'https://game-icons.net', license: 'CC BY 3.0' },
    ],
  },
  {
    index: '10',
    slug: 'micro-city',
    title: 'Micro City',
    tagline: 'Every city tells you why it is unhappy.',
    description:
      'Lay roads, zone land and watch a city grow from a settlement into a megacity. Commuters jam the one road everyone shares, monsoon floods find the homes you built on the floodplain, and a city health report explains what your citizens want. Play a sandbox or take on challenges like Floodplain, No Cars and Island.',
    href: '/play/micro-city/',
    status: 'playable',
    genreLabel: 'City Builder',
    categories: ['strategy'],
    tags: ['City builder', 'Simulation', 'Procedural', 'Single player'],
    accent: '#2f7de1',
    banner: 'image',
    image: '/games/micro-city.webp',
    imageAlt:
      'Isometric sunlit green river valley map with a starter road, building, toolbars, and minimap in Micro City',
    engine: 'Canvas 2D',
    credits: [{ label: 'game-icons.net', href: 'https://game-icons.net', license: 'CC BY 3.0' }],
  },
  {
    index: '11',
    slug: 'first-contact',
    title: 'First Contact',
    tagline: 'You are not trying to defeat them. You are trying to understand them.',
    description:
      'Three alien ships arrive and nobody understands a word they say. Decode a generated alien language from context, build a dictionary of hypotheses that might be wrong, talk back with glyph tiles, and find out why they came. Every seed brings a different species, script and secret.',
    href: '/play/first-contact/',
    status: 'playable',
    genreLabel: 'Language Puzzle',
    categories: ['puzzle'],
    tags: ['Puzzle', 'Language', 'Mystery', 'Single player'],
    accent: '#6fd3ff',
    banner: 'image',
    image: '/games/first-contact.webp',
    imageAlt:
      'Dark orbital observatory screen showing Earth, three approaching alien vessels, and a decoded transmission of glowing cyan glyphs in First Contact',
    engine: 'TypeScript · SVG',
    credits: [{ label: 'game-icons.net', href: 'https://game-icons.net', license: 'CC BY 3.0' }],
  },
  {
    index: '12',
    slug: 'primordial',
    title: 'Primordial',
    tagline: 'Seed a sea. Evolution does the rest.',
    description:
      'Creatures with real genomes graze, hunt, flock and breed, and natural selection takes it from there: species split and die out, scavengers become hunters, giants appear. Play god with meteors, ice ages and mutation storms, follow a single creature, read the tree of life, or let the director run it.',
    href: '/play/primordial/',
    status: 'playable',
    genreLabel: 'Evolution Sim',
    categories: ['strategy'],
    tags: ['Simulation', 'Evolution', 'Sandbox', 'Watchable'],
    accent: '#5fe0c8',
    banner: 'image',
    image: '/games/primordial.webp',
    imageAlt:
      'Deep teal primordial sea teeming with hundreds of glowing evolving organisms, algae blooms, and live speciation logs in Primordial',
    engine: 'Canvas 2D',
    credits: [{ label: 'game-icons.net', href: 'https://game-icons.net', license: 'CC BY 3.0' }],
  },
  {
    index: '13',
    slug: 'slingshot',
    title: 'Slingshot',
    tagline: 'Bend your path around the planets.',
    description:
      'Fling probes through living star systems with twin suns, moons, asteroid belts and black holes. Pull back, watch the predicted path, let go, and use gravity assists to reach the target. Every level is generated, and solved by the autopilot before you see it.',
    href: '/play/slingshot/',
    status: 'playable',
    genreLabel: 'Physics Puzzle',
    categories: ['puzzle'],
    tags: ['Puzzle', 'Physics', 'Space', 'Procedural'],
    accent: '#ffc46b',
    banner: 'image',
    image: '/games/slingshot.webp',
    imageAlt:
      'A glowing yellow star and orbiting planets inside a subtle violet nebula with a golden curved gravity-assist probe trajectory in Slingshot',
    engine: 'Canvas 2D',
    credits: [{ label: 'game-icons.net', href: 'https://game-icons.net', license: 'CC BY 3.0' }],
  },
  {
    index: '14',
    slug: 'lumiquest',
    title: 'LumiQuest',
    tagline: 'Explore, befriend, discover.',
    description:
      'A cute 3D creature adventure. Create your ranger, choose a first companion and explore Brightwater Vale in first or third person. Bond with six original creatures through patience and Resonance, use their abilities to open new paths, and restore the Lost Beacon.',
    href: '/play/lumiquest/',
    status: 'playable',
    genreLabel: '3D Adventure',
    categories: ['3d'],
    tags: ['3D', 'Adventure', 'Creatures', 'Open world'],
    accent: '#ffd75a',
    banner: 'image',
    image: '/games/lumiquest.webp',
    imageAlt:
      'Sunlit cel-shaded village plaza in Brightwater Vale with the player ranger and orange fox companion Flamkit walking toward the outpost lodge in LumiQuest',
    engine: 'Three.js',
  },
  {
    index: '15',
    slug: 'tiny-universe',
    title: 'Tiny Universe',
    tagline: 'A universe you can play with.',
    description:
      'Start with nothing and watch a galaxy form. Massive stars explode and seed the gas with the elements rocky worlds are made of; life begins, climbs toward minds, and civilizations rise, meet and fall. Seed life, strike worlds, protect a people, or just watch, and find out why the sky is so quiet.',
    href: '/play/tiny-universe/',
    status: 'playable',
    genreLabel: 'Galaxy Sandbox',
    categories: ['strategy', 'puzzle'],
    tags: ['Sandbox', 'Simulation', 'Space', 'Procedural'],
    accent: '#a9b8ff',
    banner: 'image',
    image: '/games/tiny-universe.webp',
    imageAlt:
      'Observatory star-system inspector displaying orbiting planets around a warm star alongside atmospheric and biosphere readings in Tiny Universe',
    engine: 'Canvas 2D',
    credits: [{ label: 'game-icons.net', href: 'https://game-icons.net', license: 'CC BY 3.0' }],
  },
];

export const reelChapters: ReelChapter[] = [
  {
    index: '01',
    slug: 'north-bengal-drive',
    title: 'North Bengal Drive',
    genreLabel: '3D Open World',
    summary: 'Open-world driving',
    href: '/north-bengal-drive/',
    startSec: 0,
  },
  {
    index: '02',
    slug: 'redline-coast',
    title: 'Redline Coast',
    genreLabel: '3D Street Racing',
    summary: 'Storm bridge duel',
    href: '/play/redline-coast/',
    startSec: 2,
  },
  {
    index: '03',
    slug: 'nichirin-dawn',
    title: 'Nichirin Dawn',
    genreLabel: '3D Sword Action',
    summary: 'Taisho sword action',
    href: '/play/nichirin-dawn/',
    startSec: 4,
  },
  {
    index: '04',
    slug: 'coastal-drift',
    title: 'Coastal Drift',
    genreLabel: '2.5D Mode 7 Racer',
    summary: 'Mode 7 pixel racer',
    href: '/play/coastal-drift/',
    startSec: 6,
  },
  {
    index: '05',
    slug: 'lumiquest',
    title: 'LumiQuest',
    genreLabel: '3D Adventure',
    summary: 'Creature adventure',
    href: '/play/lumiquest/',
    startSec: 8,
  },
  {
    index: '06',
    slug: 'year-zero',
    title: 'Year Zero',
    genreLabel: '4X Strategy',
    summary: 'Procedural 4X world',
    href: '/play/year-zero/',
    startSec: 10,
  },
];
