/**
 * GAMES — shown in the Projects section.
 * `url`: itch.io page. The slugs below follow itch.io's default pattern
 * (https://tarek-creations.itch.io/<slug>) — verify each one.
 * `featured: true` puts the game in the Game-of-the-Year spotlight.
 */
const base = 'assets/games';
const shots = (slug, n) => Array.from({ length: n }, (_, i) => `${base}/${slug}/shot-${i + 1}.webp`);

export const ITCH_PROFILE = 'https://tarek-creations.itch.io/';

export const games = [
  {
    slug: 'harvest',
    title: 'Harvest',
    featured: true,
    award: '2025 G4C Student Challenge — Game of the Year',
    tagline: 'Grow food, eat smart, and keep your village healthy.',
    description:
      'A mix of puzzle, arcade, and strategy mini-games exploring farming, nutrition, and sustainability challenges.',
    genre: ['Puzzle', 'Arcade', 'Minigames'],
    engine: 'Unity · C#',
    color: '#2BD44A',
    cover: `${base}/harvest/cover.webp`,
    shots: shots('harvest', 9),
    url: 'https://tarek-creations.itch.io/harvest'
  },
  {
    slug: 'malwaremash',
    title: 'Malware Mash',
    featured2: true,
    award2: 'Digitopia 2025 - 1st Place',
    tagline: 'A fast-paced educational minigame collection where you smash, shoot, and outsmart digital viruses.',
    description:
      'Fun and interactive challenges. From blasting viruses in shooter-style games to solving puzzles by creating strong passwords and destroying phishing emails, each game teaches you how to recognize and counter online threats in an engaging way.',
    genre: ['Arcade', 'Cybersecurity', 'Educational'],
    engine: 'Unity · C#',
    color: '#E0315B',
    cover: `${base}/malwaremash/cover.webp`,
    shots: shots('malwaremash', 6),
    url: 'https://tarek-creations.itch.io/malwaremash'
  },
  {
    slug: 'maskify',
    title: 'Maskify',
    tagline: 'Hide from bots with a mask and show your face to open doors. Escape the lab in this 3D puzzle platformer!',
    description:
      'The game is a 3D puzzle platformer where you play as the son of a brilliant scientist that created a group of robots to defend his office against intruders, but one day the boy accidently added his image to the intruders database. Now you must wear a handmade mask to hide from the robots, then quickly pull it off to pass through facial recognition doors. Swap your mask at just the right time to dodge the bots and make it home safely!',
    genre: ['3D', 'Puzzle', 'Platformer'],
    engine: 'Unity · C#',
    color: '#5FB6FF',
    cover: `${base}/maskify/cover.webp`,
    shots: shots('maskify', 6),
    url: 'https://tarek-creations.itch.io/maskify'
  },
  {
    slug: 'oudo',
    title: 'Oudo',
    tagline: 'Solve Puzzles and Save Oudo',
    description:
      'its a hard puzzle platformer about dragging and dropping items to change the level and get the alien to his spaceship',
    genre: ['Puzzle', 'Platformer'],
    engine: 'Unity · C#',
    color: '#FF5C7A',
    cover: `${base}/oudo/cover.webp`,
    shots: shots('oudo', 6),
    url: 'https://tarek-creations.itch.io/oudo'
  },
  {
    slug: 'ouroboros',
    title: 'Ouroboros',
    tagline: 'A puzzle platformer about a pharaonic curse that make the player loop through the same level',
    description:
      'The game is about a little boy who sneaks into pharaoh Tutankhamun\'s tomb alone he breaks an ancient artifact and then he is cursed by "Ouroboros". which is an Egyptian circular symbol depicting a snake swallowing its tail, as an emblem of wholeness or infinity. This makes the player loop through the same level over and over which creates difficult puzzles because once an object is moved you can\'t return it. Good Luck :)',
    genre: ['Adventure', 'Platformer'],
    engine: 'Unity · C#',
    color: '#E5A530',
    cover: `${base}/ouroboros/cover.webp`,
    shots: shots('ouroboros', 10),
    url: 'https://tarek-creations.itch.io/ouroboros'
  },
  {
    slug: 'resize',
    title: 'Re-Size',
    tagline: 'A simple scaling concept with difficult puzzles',
    description:
      'A timed puzzle platformer where props stretch and shrink on command. Reshape each level to build your path before the clock runs out.',
    genre: ['Puzzle', 'Platformer'],
    engine: 'Unity · C#',
    color: '#3DDC6A',
    cover: `${base}/resize/cover.webp`,
    shots: shots('resize', 6),
    url: 'https://tarek-creations.itch.io/resize'
  },
  {
    slug: 'roll-in-one',
    title: 'Roll In One',
    tagline: 'Golf....but every miss change the hole randomly',
    description:
      'A bright 3D mini-golf game with a twist: roll a die to find out how if your target hole is changed randomly.',
    genre: ['3D', 'Sports', 'Casual'],
    engine: 'Unity · C#',
    color: '#2F7BFF',
    cover: `${base}/roll-in-one/cover.webp`,
    shots: shots('roll-in-one', 9),
    url: 'https://tarek-creations.itch.io/roll-in-one'
  },
  {
    slug: 'segonut',
    title: 'Segonut',
    tagline: 'a puzzle platformer game where you help the squirrel sego to ​get his nut',
    description:
      'A cosy pixel platformer about a squirrel on a mission: find both halves of the acorn and join them together across tricky ledges and spike pits.',
    genre: ['Platformer', 'Casual'],
    engine: 'Unity · C#',
    color: '#F08A2C',
    cover: `${base}/segonut/cover.webp`,
    shots: shots('segonut', 5),
    url: 'https://tarek-creations.itch.io/segonut'
  }
];
