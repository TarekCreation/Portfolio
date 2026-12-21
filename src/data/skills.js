/** SKILLS — groups shown as capsules, `cloud` feeds the rotating 3D sphere */
export const skillGroups = [
  { id: 'games', title: 'Game development', color: '#2BD44A', items: ['Unity', 'Game design', 'Level design', 'Puzzle mechanics', '2D & 3D gameplay', 'UI & HUD'] },
  { id: 'visual', title: '3D & visual art', color: '#3D7BFF', items: ['Blender', 'Autodesk Maya', 'Graphic Design', '2D animation', 'Stop-motion', 'Pixel art'] },
  { id: 'code', title: 'Code', color: '#E5A530', items: ['C#','Python', 'HTML', 'CSS', 'JavaScript', 'Cybersecurity basics'] },
  { id: 'media', title: 'Media & storytelling', color: '#C77DFF', items: ['YouTube content', 'Video editing', 'Pitching & demos'] }
];

export const skillCloud = skillGroups.flatMap(g => g.items.map(label => ({ label, color: g.color })));
