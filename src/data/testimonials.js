/**
 * TESTIMONIALS — words taken from certificates and award citations.
 * Add new entries with real quotes from mentors, teammates or players.
 *
 * `image` (optional): path to a round avatar, e.g. 'assets/testimonials/dina.webp'.
 *   Square images work best (they're cropped to a circle).
 *   If it's empty or the file fails to load, the person's initials are shown instead.
 * Quotes can be any length — the cards all match the tallest one automatically.
 */
const img = (file) => `assets/testimonials/${file}`;

export const testimonials = [
  { quote: 'I\'m SUCH a fan of your work and you as a person – so creative, kind and utterly talented. It was a pleasure to meet you and I\'m hoping the trip has inspired you.', name: 'Celia Zimmermann', role: 'Head of PX, SoMe & Community @ SYBO', date: 'Jul 2026', image: img('celia.webp'), link: 'https://www.linkedin.com/in/hejcelia/' },
  { quote: 'What I like most about Tarek’s work is that he does not focus only on making a game that works. He also thinks about the purpose of the game, who will play it, and how to make it accessible on different devices. For someone who is still in high school, he has already built a strong portfolio and made a very promising start in his career.', name: 'Ahmed Gad', role: 'Senior AI Engineer | Creator of PyGAD', date: 'Sep 2026', image: img('gad.webp'), link: 'https://www.linkedin.com/in/ahmedfgad/' },
  { quote: 'Harvest — 2025 G4C Student Challenge Game of the Year.', name: 'Susanna Pollack', role: 'President, Games for Change', date: 'Jun 2025', kind: 'Award citation', image: img('susanna.webp') },
  { quote: 'You were one of my most outstanding students. May God always grant you success, and may you go from one achievement to the next! I am truly so proud of you.', name: 'Dina Ashraf Abdul-Rasoul', role: 'Session Lead, Digital Egypt Cubs Initiative', date: 'Dec 2024', image: img('dina.webp') },
  { quote: 'There is no doubt in my mind that Tarek will succeed in whatever the path he chooses to take. He has been one of my most motivated students who never succumbs to the pressure of schoolwork.', name: 'Ahmed Antr', role: 'English Teacher', date: 'Oct 2026', image: '' }
];