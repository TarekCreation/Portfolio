/**
 * PROFILE — the single place to edit personal info & links.
 * Any link whose url is left empty ('') is hidden automatically.
 * ⚠️ Replace the values marked TODO with your real handles.
 */
export const profile = {
  name: 'Tarek Darwish',
  fullName: 'Tarek Mohamed Abd ElMageed Darwish',
  brand: 'Tarek Creations',
  roles: ['Game Developer', 'Animator' , '3D Artist', 'Web Developer'],
  location: 'Menoufia, Egypt',
  email: 'tarekmohameddarwish@gmail.com',
  logo: 'assets/brand/logo-mark.png',
  portrait: 'assets/photos/portrait.webp',
  bio: [
    'I create games, animations and interactive experiences that are fun, meaningful and accessible to all.',
    'I\'m a self-taught game developer and animator dedicated to creating impactful games that spread awareness about pressing issues like world hunger and cybersecurity threats',
    'In 2025, my game Harvest won 1st place globally and was named Game of the Year in the Games for Change Student Challenge. and my game "Malware Mash" won 1st place locally for cybersecurity track in "Digitopia"'
  ],
  facts: [
    { label: 'Games published', value: '8' },
    { label: 'Game of the Year', value: 'G4C 2025' },
    { label: 'Certificates', value: '20+' },
    { label: 'Based in', value: 'Egypt' }
  ]
};

/** Contact & social links. `icon` keys map to SVGs in src/core/icons.js */
export const socials = [
  { id: 'itch',      label: 'itch.io',   handle: 'tarek-creations', url: 'https://tarek-creations.itch.io/', icon: 'itch' },
  { id: 'youtube',   label: 'YouTube',   handle: '@TarekMohamedCreations', url: 'https://www.youtube.com/@TarekMohamedCreations', icon: 'youtube' },     // TODO verify
  { id: 'linkedin',  label: 'LinkedIn',  handle: 'tarek-creations-dev',   url: 'https://www.linkedin.com/in/tarek-creations-dev/', icon: 'linkedin' }, // TODO verify
  { id: 'github',    label: 'GitHub',    handle: 'TarekCreation', url: 'https://github.com/TarekCreation', icon: 'github' },         // TODO verify
  { id: 'instagram', label: 'Instagram', handle: '@tarekmohameddarwish', url: 'https://www.instagram.com/tarekmohameddarwish/', icon: 'instagram' }, // TODO verify
  { id: 'facebook',  label: 'Facebook',  handle: 'tarekmohameddarwish',   url: 'https://www.facebook.com/tarekmohameddarwish', icon: 'facebook' },  // TODO verify
  
];

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' }
];
