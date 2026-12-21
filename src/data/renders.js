/** 3D RENDERS — Blender / Maya work shown in the Projects section. */
const r = (n, title, tool = 'Autodesk Maya') => ({ src: `assets/renders/render-${String(n).padStart(2, '0')}.webp`, title, tool });

export const renders = [
  r(8, 'Uncle Kamal’s café — street view'),
  r(9, 'Uncle Kamal’s café — inside'),
  r(1, 'Potions Render'),
  r(2, 'Chess'),
  r(10, 'Games in the café'),
  r(6, 'Rubik\'s cube'),
  r(13, 'Oven, lit'),
  r(12, 'Oven, closed'),
  r(11, 'Vintage fridge'),
  r(3, 'Glass bulb'),
  r(4, 'Egyptian pound stacks'),
  r(5, 'Product shot'),
  r(7, 'Wooden chair'),
  r(14, '3D Logo Render')
];
