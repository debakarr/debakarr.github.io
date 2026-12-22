// Registry for the /games section. To list a new game:
//   1. add an entry here,
//   2. add public/games/<slug>.webp and public/games/clips/<slug>.{webm,mp4},
//   3. add a '/games/<slug>' redirect to its href in astro.config.mjs.
// `npm run check:games` (also run by `npm run build`) verifies all three.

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
  /** Looping 640x360 muted gameplay thumbnail clips. */
  clipWebm: string;
  clipMp4: string;
  engine?: string;
  highlights?: { label: string; value: string }[];
  /** Third-party art credits attributed on /games/. */
  credits?: { label: string; href: string; license: string }[];
}

export const games: GameEntry[] = [
  {
    index: '01',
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
      'Tanjiro leaping mid-slash under a golden Hinokami Kagura flame arc while Nezuko unleashes swirling magenta Exploding Blood ribbons between two horned demons across rain-slicked flagstones beneath purple wisteria arches and amber paper lanterns in Nichirin Dawn',
    clipWebm: '/games/clips/nichirin-dawn.webm',
    clipMp4: '/games/clips/nichirin-dawn.mp4',
    engine: 'Three.js',
  },
  {
    index: '02',
    slug: 'ironline-ops',
    title: 'Ironline Ops',
    tagline: 'Fast-paced tactical arena shooter at golden dusk.',
    description:
      'Fight across Kiln Yard in Team Deathmatch, Domination, or Free-For-All with five weapons, ADS optics, tactical sliding, killstreaks, bots, and P2P rooms.',
    href: '/play/ironline-ops/',
    status: 'playable',
    genreLabel: '3D Tactical FPS',
    categories: ['3d'],
    tags: ['3D', 'FPS', 'Online multiplayer', 'Bots'],
    accent: '#e8944a',
    banner: 'image',
    image: '/games/ironline-ops.webp',
    imageAlt:
      'First-person view of a tactical arena firefight across the sun-warmed Kiln Yard compound at golden dusk in Ironline Ops',
    clipWebm: '/games/clips/ironline-ops.webm',
    clipMp4: '/games/clips/ironline-ops.mp4',
    engine: 'Three.js · WebGL',
  },
  {
    index: '03',
    slug: 'ancients-rift',
    title: "Ancients' Rift",
    tagline: 'Three-lane tactical arena in the browser.',
    description:
      'Command six distinct heroes across a Radiant vs Dire map with Fog of War, item upgrades, runes, boss Aegis, AI bots, and P2P online rooms.',
    href: '/play/ancients-rift/',
    status: 'playable',
    genreLabel: '3D MOBA',
    categories: ['3d', 'strategy'],
    tags: ['3D', 'MOBA', 'Online multiplayer', 'Bots'],
    accent: '#58c4a6',
    banner: 'image',
    image: '/games/ancients-rift.webp',
    imageAlt:
      "Overhead 3D view of heroes clashing across a three-lane Radiant versus Dire arena with Fog of War, towers, and river runes in Ancients' Rift",
    clipWebm: '/games/clips/ancients-rift.webm',
    clipMp4: '/games/clips/ancients-rift.mp4',
    engine: 'Three.js · WebGL',
  },
  {
    index: '04',
    slug: 'redline-coast',
    title: 'Redline Coast',
    tagline: 'Carve sunset hairpins, duel across a storm bridge, and jump the departing ferry.',
    description:
      'Drive a widebody twin-turbo coupe down dusk mountain switchbacks, chaining handbrake drifts to charge twin-stage nitrous. Beat the Apex Rival across a storm-slicked suspension bridge and evade interceptors through the port.',
    href: '/play/redline-coast/',
    status: 'playable',
    genreLabel: '3D Street Racing',
    categories: ['3d'],
    tags: ['3D', 'Racing', 'Drift', 'Chase', 'Single player'],
    accent: '#38bdf8',
    banner: 'image',
    image: '/games/redline-coast.webp',
    imageAlt:
      'Rear chase view of the white-and-red Apex 22 GT1 coupe firing twin blue Stage 2 nitrous flames at 228 km/h along the golden-dusk Alpine Ridge coastal highway past an oncoming blue sedan, autumn and pine trees, drifting leaves, and the DUSK weather HUD badge in Redline Coast',
    clipWebm: '/games/clips/redline-coast.webm',
    clipMp4: '/games/clips/redline-coast.mp4',
    engine: 'Three.js',
  },
  {
    index: '05',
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
      'Chase view of a red retro pixel-art wedge coupe roaring at 214 km/h around a red-and-white curbed Amalfi coastal bend behind a cyan rival past terracotta villas, Mediterranean palm clusters, a striped coastal lighthouse, and a golden-hour sunset ocean panorama in Coastal Drift',
    clipWebm: '/games/clips/coastal-drift.webm',
    clipMp4: '/games/clips/coastal-drift.mp4',
    engine: 'Canvas 2D',
  },
  {
    index: '06',
    slug: 'north-bengal-drive',
    title: 'North Bengal Drive',
    tagline: "From Siliguri's plains to Mirik's misty tea hills.",
    description:
      'Explore a 3D open world built from real OpenStreetMap roads and Himalayan foothill elevation across Bagdogra Airport, Siliguri, Sukna, Tindharia, Mirik, and Sevoke Gorge. Drive, ride a bike, fly a helicopter, take a boat, or walk through monsoon rain.',
    href: '/north-bengal-drive/',
    status: 'playable',
    genreLabel: '3D Open World',
    categories: ['3d'],
    tags: ['3D', 'Open world', 'Driving', 'Real OSM map', 'Single player'],
    accent: '#34d399',
    banner: 'image',
    image: '/games/north-bengal-drive.webp',
    imageAlt:
      'Rear chase view of a white hill taxi SUV rounding a golden-hour hairpin bend on Hill Cart Road (NH110) in Tindharia past an IRC warning sign, towering Himalayan conifers, and another SUV ahead with circular minimap and speedometer HUD in North Bengal Drive',
    clipWebm: '/games/clips/north-bengal-drive.webm',
    clipMp4: '/games/clips/north-bengal-drive.mp4',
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
    index: '07',
    slug: 'lumiquest',
    title: 'LumiQuest',
    tagline: 'Explore, befriend, discover.',
    description:
      'A cel-shaded 3D creature adventure across Brightwater Vale in first or third person. Bond with six original creatures through patience and Resonance, unlock new paths, and restore the Lost Beacon.',
    href: '/play/lumiquest/',
    status: 'playable',
    genreLabel: '3D Adventure',
    categories: ['3d'],
    tags: ['3D', 'Adventure', 'Creatures', 'Open world'],
    accent: '#ffd75a',
    banner: 'image',
    image: '/games/lumiquest.webp',
    imageAlt:
      'Ranger Aero in a blue field jacket, crimson cap and brass goggles stands beside orange fox companion Flamkit on the sunlit brick square of Brightwater Vale, with a star-topped fountain, painted town houses, and the cedar trail arch behind them in LumiQuest',
    clipWebm: '/games/clips/lumiquest.webm',
    clipMp4: '/games/clips/lumiquest.mp4',
    engine: 'Three.js',
  },
  {
    index: '08',
    slug: 'paper-glider-post',
    title: 'Paper Glider Post',
    tagline: 'Deliver the mail before the sun sets.',
    description:
      'Fly a folded paper airplane across a golden-hour sky archipelago of windmill spires. Deliver letters to 12 floating postboxes in Sunset Run, thread wind-rings and warm updrafts, or drift in Free Flight.',
    href: '/play/paper-glider-post/',
    status: 'playable',
    genreLabel: '3D Flight',
    categories: ['3d'],
    tags: ['3D', 'Flight', 'Arcade', 'Cozy', 'Single player'],
    accent: '#f3b63e',
    banner: 'image',
    image: '/games/paper-glider-post.webp',
    imageAlt:
      'Textured cream laid-paper airmail glider with red-and-navy edge trim and crimson wax seal gliding over a painterly golden-hour cumulus cloud sea past a mossy limestone windmill spire toward glowing golden wind-rings and vertical postbox beacons in Paper Glider Post',
    clipWebm: '/games/clips/paper-glider-post.webm',
    clipMp4: '/games/clips/paper-glider-post.mp4',
    engine: 'Three.js',
  },
  {
    index: '09',
    slug: 'tideglass-harbor',
    title: 'Tideglass Harbor',
    tagline: 'Tow the lanterns home and wake the lighthouses.',
    description:
      'Pilot a red tugboat through a misty twilight harbor. Chain drifting sea-lanterns onto a tow-rope and reel them into four dark lighthouses in Harbor Shift, or cruise freely in Cozy Drift.',
    href: '/play/tideglass-harbor/',
    status: 'playable',
    genreLabel: '3D Cozy Arcade',
    categories: ['3d'],
    tags: ['3D', 'Boat', 'Arcade', 'Cozy', 'Single player'],
    accent: '#ffb54d',
    banner: 'image',
    image: '/games/tideglass-harbor.webp',
    imageAlt:
      'Red-and-cream tugboat puffing soft steam as it curves into the mooring ring towing three glowing golden sea-lanterns across shimmering caustic Tideglass water with lacy foam toward a weathered crimson-and-cream masonry lighthouse and keeper cottage on a mossy granite island in Tideglass Harbor',
    clipWebm: '/games/clips/tideglass-harbor.webm',
    clipMp4: '/games/clips/tideglass-harbor.mp4',
    engine: 'Three.js',
  },
  {
    index: '10',
    slug: 'dune-skimmer',
    title: 'Dune Skimmer',
    tagline: 'Carve sunlit dunes and soar through ancient arches before dusk.',
    description:
      'Pilot a hover sand-skiff across rolling sunset dunes. Carve downslopes for speed, launch through sandstone arches and 12 Wind-Gates in the 90-second Solar Run, or drift endlessly across the desert.',
    href: '/play/dune-skimmer/',
    status: 'playable',
    genreLabel: '3D Desert Surf',
    categories: ['3d'],
    tags: ['3D', 'Arcade', 'Flow', 'Desert', 'Single player'],
    accent: '#f08a4b',
    banner: 'image',
    image: '/games/dune-skimmer.webp',
    imageAlt:
      'Cream-and-terracotta hover sand-skiff with a fluttering crimson pennant carving up sunlit wind-rippled golden dunes at 343 km/h leaving twin glowing turquoise ribbons and sunlit dust plumes toward a carved sandstone arch and glowing Wind-Gate under a fiery desert sunset sky in Dune Skimmer',
    clipWebm: '/games/clips/dune-skimmer.webm',
    clipMp4: '/games/clips/dune-skimmer.mp4',
    engine: 'Three.js',
  },
  {
    index: '11',
    slug: 'year-zero',
    title: 'Year Zero',
    tagline: 'A civilization that remembers.',
    description:
      'Found a people and guide them across a storybook 3D world of hexes from huts to glass towers. Every shareable seed writes its own history of wars, alliances, famines, and ancient ruins.',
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
    clipWebm: '/games/clips/year-zero.webm',
    clipMp4: '/games/clips/year-zero.mp4',
    engine: 'Three.js',
    credits: [
      { label: 'Kenney', href: 'https://kenney.nl/assets/hexagon-pack', license: 'CC0' },
      { label: 'game-icons.net', href: 'https://game-icons.net', license: 'CC BY 3.0' },
    ],
  },
  {
    index: '12',
    slug: 'micro-city',
    title: 'Micro City',
    tagline: 'Every city tells you why it is unhappy.',
    description:
      'Sculpt islands, crater lakes, and alpine peaks in real time, then lay roads and grow a settlement into a megacity. Switch dynamic Clear, Snow, Cloudy, and Rain weather with Day, Sunset, and Twilight lighting across sandbox and challenge maps.',
    href: '/play/micro-city/',
    status: 'playable',
    genreLabel: 'City Builder',
    categories: ['strategy'],
    tags: ['City builder', 'Simulation', 'Terraforming', 'Single player'],
    accent: '#2f7de1',
    banner: 'image',
    image: '/games/micro-city.webp',
    imageAlt:
      'Sunlit isometric Archipelago diorama in Micro City showing a golden-domed City Hall, power plant, water tower, and terracotta cottages nestled beside turquoise crater lagoons, sandy bays, dense pine ridges, snow-capped alpine peaks, a glowing golden Terraform brush ring, and the Weather, Day, and Tilt-Shift DOF HUD pill',
    clipWebm: '/games/clips/micro-city.webm',
    clipMp4: '/games/clips/micro-city.mp4',
    engine: 'Canvas 2D',
    credits: [{ label: 'game-icons.net', href: 'https://game-icons.net', license: 'CC BY 3.0' }],
  },
  {
    index: '13',
    slug: 'lunar-alibi',
    title: 'Lunar Alibi',
    tagline: 'Finish your tasks. Find the saboteur before the base goes dark.',
    description:
      'Top-down social deduction on a cel-shaded moon base. Complete tasks across ten rooms, monitor cameras and admin maps, and call meetings to vote out saboteurs solo with bots or online via P2P room codes.',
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
    clipWebm: '/games/clips/lunar-alibi.webm',
    clipMp4: '/games/clips/lunar-alibi.mp4',
    engine: 'Canvas 2D · WebRTC',
  },
  {
    index: '14',
    slug: 'first-contact',
    title: 'First Contact',
    tagline: 'You are not trying to defeat them. You are trying to understand them.',
    description:
      'Three alien ships arrive speaking an unknown script. Decode a generated language from context, test dictionary hypotheses, reply with glyph tiles, and uncover why they came across procedural seeds.',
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
    clipWebm: '/games/clips/first-contact.webm',
    clipMp4: '/games/clips/first-contact.mp4',
    engine: 'TypeScript · SVG',
    credits: [{ label: 'game-icons.net', href: 'https://game-icons.net', license: 'CC BY 3.0' }],
  },
  {
    index: '15',
    slug: 'primordial',
    title: 'Primordial',
    tagline: 'Seed a sea. Evolution does the rest.',
    description:
      'Creatures with real genomes graze, hunt, flock, and speciate under natural selection. Trigger meteors, ice ages, and mutation storms, follow individuals, or explore the living tree of life.',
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
    clipWebm: '/games/clips/primordial.webm',
    clipMp4: '/games/clips/primordial.mp4',
    engine: 'Canvas 2D',
    credits: [{ label: 'game-icons.net', href: 'https://game-icons.net', license: 'CC BY 3.0' }],
  },
  {
    index: '16',
    slug: 'tiny-universe',
    title: 'Tiny Universe',
    tagline: 'A universe you can play with.',
    description:
      'Watch a galaxy form from nothing as stars forge rocky worlds, biospheres emerge, and civilizations rise and meet. Seed life, shelter a planet, or strike worlds from the observatory inspector.',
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
    clipWebm: '/games/clips/tiny-universe.webm',
    clipMp4: '/games/clips/tiny-universe.mp4',
    engine: 'Canvas 2D',
    credits: [{ label: 'game-icons.net', href: 'https://game-icons.net', license: 'CC BY 3.0' }],
  },
  {
    index: '17',
    slug: 'slingshot',
    title: 'Slingshot',
    tagline: 'Bend your path around the planets.',
    description:
      'Fling probes through living star systems with twin suns, moons, asteroid belts, and black holes. Use predicted trajectories and gravity assists to hit targets on autopilot-verified procedural levels.',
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
    clipWebm: '/games/clips/slingshot.webm',
    clipMp4: '/games/clips/slingshot.mp4',
    engine: 'Canvas 2D',
    credits: [{ label: 'game-icons.net', href: 'https://game-icons.net', license: 'CC BY 3.0' }],
  },
  {
    index: '18',
    slug: 'apex-stampede',
    title: 'Apex Stampede',
    tagline: 'Outrun the extinction. Chomp, slam, evolve.',
    description:
      'Stampede through four cel-shaded prehistoric biomes as the Extinction Meteor closes in. Chomp prey, Meteor Slam rival dinos, chain combos into Apex Frenzy, draft stackable mutations every 400 m, and unlock new dinosaurs in the Fossil Nest.',
    href: '/play/apex-stampede/',
    status: 'playable',
    genreLabel: 'Endless Runner',
    categories: [],
    tags: ['Arcade', 'Runner', 'Roguelite', 'Daily challenge', 'Single player'],
    accent: '#ff8a1c',
    banner: 'image',
    image: '/games/apex-stampede.webp',
    imageAlt:
      'A golden glowing T-Rex with feathered wings and a baby raptor wingman stampeding across violet Comet Ridge under a huge glowing Extinction Meteor in Apex Stampede',
    clipWebm: '/games/clips/apex-stampede.webm',
    clipMp4: '/games/clips/apex-stampede.mp4',
    engine: 'Canvas 2D · Web Audio',
  },
  {
    index: '19',
    slug: 'nine-nines',
    title: 'Nine Nines',
    tagline: 'Keep the lights on. Survive the surge.',
    description:
      'Learn distributed systems visually across a 9-chapter illustrated storybook campaign, Endless On-Call, and Sandbox Lab with 5 difficulty levels from Beginner to Very Hard. Wire CDNs, load balancers, Redis caches, queues, shards, and circuit breakers with guided step-by-step assists or full production chaos.',
    href: '/play/nine-nines/',
    status: 'playable',
    genreLabel: 'System Design Sim',
    categories: ['strategy', 'puzzle'],
    tags: ['Strategy', 'Simulation', 'System Design', 'Single player'],
    accent: '#38bdf8',
    banner: 'image',
    image: '/games/nine-nines.webp',
    imageAlt:
      'Isometric dark-slate distributed systems board showing US-East, EU-West, and APAC traffic streaming glowing cyan, emerald, amber, violet, and coral packets through an API Gateway, CDN Edge, Load Balancer, Circuit Breaker, four App Servers, Redis Cache, Job Queue, Read Replica, Database Shards, and Worker Pool at 100.00% SLA in Nine Nines',
    clipWebm: '/games/clips/nine-nines.webm',
    clipMp4: '/games/clips/nine-nines.mp4',
    engine: 'Canvas 2D · Web Audio',
  },
  {
    index: '20',
    slug: 'shell-golf',
    title: 'Shell Golf',
    tagline: 'Fewest keystrokes wins.',
    description:
      'Solve real tasks on a pretend Linux machine with the shortest shell line you can. 22 holes over four courses, from head and wc to awk arrays and find -exec, plus a Driving Range sandbox and famous command-line talks to collect along the way.',
    href: '/play/shell-golf/',
    status: 'playable',
    genreLabel: 'Command-Line Puzzle',
    categories: ['puzzle'],
    tags: ['Puzzle', 'Linux', 'Shell', 'Single player'],
    accent: '#34d399',
    banner: 'image',
    image: '/games/shell-golf.webp',
    imageAlt:
      'Shell Golf hole 10, Unique Visitors, with the task panel asking for the number of different IP addresses in access.log, par 39, and a terminal showing a Birdie for cut -d\' \' -f1 access.log|sort -u|wc -l',
    clipWebm: '/games/clips/shell-golf.webm',
    clipMp4: '/games/clips/shell-golf.mp4',
    engine: 'DOM · Web Audio',
  },
  {
    index: '21',
    slug: 'explain-analyze',
    title: 'EXPLAIN ANALYZE',
    tagline: 'You are the database.',
    description:
      'A database engineering puzzle game. Build indexes against a live workload, choose join orders, race transactions under MVCC and pick storage engines, across 26 levels and a cost model that follows PostgreSQL.',
    href: '/play/explain-analyze/',
    status: 'playable',
    genreLabel: 'Database Engineering Puzzle',
    categories: ['puzzle'],
    tags: ['Puzzle', 'Databases', 'PostgreSQL', 'Single player'],
    accent: '#38bdf8',
    banner: 'image',
    image: '/games/explain-analyze.webp',
    imageAlt:
      'EXPLAIN ANALYZE level II.1, Twelve Customers in Reykjavik, with a join query, the customers and orders tables, a plan builder choosing a hash or nested loop join, and the resulting EXPLAIN ANALYZE output with estimated and actual rows',
    clipWebm: '/games/clips/explain-analyze.webm',
    clipMp4: '/games/clips/explain-analyze.mp4',
    engine: 'DOM · Web Audio',
  },
  {
    index: '22',
    slug: 'seconds-behind',
    title: 'Seconds Behind',
    tagline: 'Take the pager. Keep the shop up.',
    description:
      'A MySQL on-call game. Fix too many connections, broken replicas, full disks, bad deletes and split brain across 12 incidents, with real MySQL 8.4, ProxySQL, Orchestrator and Percona Toolkit commands, a runbook, and cards for the famous talks and postmortems some mistakes lead to.',
    href: '/play/seconds-behind/',
    status: 'playable',
    genreLabel: 'Database On-Call Sim',
    categories: ['puzzle', 'strategy'],
    tags: ['Simulation', 'Databases', 'MySQL', 'Single player'],
    accent: '#34d399',
    banner: 'image',
    image: '/games/seconds-behind.webp',
    imageAlt:
      'Seconds Behind incident 1, Too Many Connections, with a mysql terminal showing a processlist grouped by user, an incident chat, a ProxySQL topology of db1 to db4, and PMM tiles showing 600 of 600 connections in use',
    clipWebm: '/games/clips/seconds-behind.webm',
    clipMp4: '/games/clips/seconds-behind.mp4',
    engine: 'DOM · Web Audio',
  },
  {
    index: '23',
    slug: 'fall-line',
    title: 'Fall Line',
    tagline: 'Stay ahead of the slide.',
    description:
      'An endless 3D ski descent chased by an accelerating avalanche. Carve through slalom gates, brush past pines, and throw flips and spins off kickers across five alpine zones as the sky shifts from golden hour to aurora night and dawn.',
    href: '/play/fall-line/',
    status: 'playable',
    genreLabel: '3D Alpine Ski',
    categories: ['3d'],
    tags: ['3D', 'Skiing', 'Arcade', 'Procedural', 'Single player'],
    accent: '#ef4444',
    banner: 'image',
    image: '/games/fall-line.webp',
    imageAlt:
      'Skier in a red jacket and yellow scarf tucking down corduroy snow on a sunset Race Piste toward a blue-edged kicker after landing a Frontflip +1,000, framed by pine trees, jagged peaks, and the avalanche distance gauge in Fall Line',
    clipWebm: '/games/clips/fall-line.webm',
    clipMp4: '/games/clips/fall-line.mp4',
    engine: 'Three.js · Web Audio',
  },
];
