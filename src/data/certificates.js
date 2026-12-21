/**
 * CERTIFICATES & ACHIEVEMENTS
 * category: 'award' | 'competition' | 'program' | 'course'
 */
const c = 'assets/certificates';

export const certCategories = [
  { id: 'all', label: 'All' },
  { id: 'award', label: 'Awards' },
  { id: 'competition', label: 'Competitions' },
  { id: 'program', label: 'Programs' },
  { id: 'course', label: 'Courses' }
];

export const certificates = [
  { id: 'g4c-goty', category: 'award', featured: true, title: 'Game of the Year — Harvest', issuer: 'Games for Change Student Challenge', date: 'Jun 2025', img: `${c}/g4c-goty.webp` },
  { id: 'digitopia', category: 'award', title: '1st Place — Digitopia', issuer: 'Ministry of Communications & IT', date: '2025', img: `${c}/digitopia.webp` },
  { id: 'nasa-local', category: 'award', title: '4th place Locally — Plan-It', issuer: 'NASA Space Apps Challenge 2024', date: 'Oct 2024', img: `${c}/nasa-challenge.webp` },
  { id: 'deci-first', category: 'award', title: 'First place, Menoufia — Level One', issuer: 'Digital Egypt Cubs Initiative (MCIT)', date: 'Feb 2024', img: `${c}/deci-first-place.webp` },
  { id: 'aws-league', category: 'award', title: 'AWS Cloud Builders League', issuer: 'AWS × DECI', date: 'Jul 2023', img: `${c}/aws-cloud-builders.webp` },
  { id: 'idgl-student-activities', category: 'award', title: 'Certificate of Appreciation: Student Unions & Social Education Activities', issuer: 'IDGL School', date: '', img: `${c}/idgl-student-activities-appreciation.webp` },
  { id: 'idgl-drawing-2017', category: 'award', title: 'First Place: Drawing Competition ("Motherhood")', issuer: 'IDGL School', date: 'Apr 2017', img: `${c}/idgl-drawing-first-place-2017.webp` },
  { id: 'idel-got-talent', category: 'award', title: 'Second Place: IDEL\'s Got Talent', issuer: 'IDEL School', date: '', img: `${c}/idel-got-talent-second-place.webp` },
  { id: 'idgl-talented-2017', category: 'award', title: 'Certificate of Appreciation: Talented Students Competition (Grade 2)', issuer: 'IDGL School', date: 'Apr 2017', img: `${c}/idgl-talented-competition-2017.webp` },
  { id: 'idgl-theatre-2022', category: 'award', title: 'First Place (District Level): Theatre Arts Competition', issuer: 'IDGL School', date: 'Jun 2022', img: `${c}/idgl-theatre-first-place-2022.webp` },
  { id: 'menoufia-summer-centers', category: 'award', title: 'Certificate of Appreciation: Summer Centers Online Competition', issuer: 'Menoufia Directorate of Education, Art Education', date: '2021', img: `${c}/menoufia-summer-centers-2021.webp` },
  
  { id: 'ramadan', category: 'competition', title: 'Outstanding project — Ramadan Competition', issuer: 'DECI', date: '2023', img: `${c}/dina-ramadan-2023.webp` },
  { id: 'stopmotion', category: 'competition', title: 'Stop-motion film competition', issuer: 'Oscar Menoufia Festival', date: '2020', img: `${c}/oscar-menoufia-stopmotion.webp` },
  { id: 'nasa-solver', category: 'competition', title: 'Galactic Problem Solver', issuer: 'NASA International Space Apps Challenge', date: 'Oct 2024', img: `${c}/nasa-galactic-solver.webp` },
  //{ id: 'nasa-team', category: 'competition', title: 'Galactic Team Member — Plan-It', issuer: 'NASA Space Apps Challenge', date: 'Oct 2024', img: `${c}/nasa-galactic-team.webp` },
  { id: 'nasa-2025', category: 'competition', title: 'Nasa Space Apps Challenge 2025', issuer: 'NASA Space Apps Challenge', date: 'Oct 2025', img: `${c}/nasa2025.webp` },
  
  //{ id: 'digitopia', category: 'competition', title: 'Digitopia — Cybersecurity track, stage two', issuer: 'Ministry of Communications & IT', date: '2025', img: `${c}/digitopia-stage2.webp` },
  //{ id: 'digitopia-p', category: 'competition', title: 'Digitopia — Participation', issuer: 'Ministry of Communications & IT', date: '2025', img: `${c}/digitopia-participation.webp` },
  
  { id: 'deci-4', category: 'program', title: 'Level Four — Web Development', issuer: 'DECI × ISchool', date: 'Sep 2026', img: `${c}/deci-certificate.webp` },
  { id: 'deci-3', category: 'program', title: 'Level Three — Web Development', issuer: 'DECI × Udacity Nanodegree', date: 'Oct 2025', img: `${c}/deci-level-3.webp` },
  { id: 'deci-2', category: 'program', title: 'Level Two — Nanodegree', issuer: 'DECI × Udacity', date: 'Oct 2024', img: `${c}/deci-level-2.webp` },
  { id: 'deci-1', category: 'program', title: 'Level One', issuer: 'DECI × Udacity', date: 'Oct 2023', img: `${c}/deci-level-1.webp` },
  { id: 'aws-educate', category: 'program', title: 'AWS Educate Summer Program', issuer: 'AWS Educate × DECI', date: 'Jul 2023', img: `${c}/aws-educate.webp` },
  { id: 'google', category: 'course', title: 'Fundamentals of Digital Marketing', issuer: 'Maharat min Google', date: 'Jul 2024', img: `${c}/google-maharat.webp` },
  { id: 'maya', category: 'course', title: 'Complete Beginner’s Guide to Maya', issuer: 'Skillshare', date: '2024', img: `${c}/skillshare-maya.webp`, link: 'https://skl.sh/4eRRr51' },
  { id: 'unity', category: 'course', title: 'Unity Junior Programmer', issuer: 'Unity Technologies', date: '2025', img: `${c}/unity.webp`, link: 'https://www.credly.com/badges/60f58017-eade-4438-8145-3ce601ad65cb/linked_in?t=t07r6p' },
  //{ id: 'mimo', category: 'course', title: 'Python', issuer: 'Mimo', date: '', img: `${c}/mimo-python.webp` },
  { id: 'dina-2023', category: 'course', title: 'Certificate of Achievement', issuer: 'DECI session lead', date: 'Feb 2023', img: `${c}/dina-achievement-2023.webp` },
    
  //{ id: 'dina-2022', category: 'course', title: 'Certificate of Appreciation', issuer: 'DECI session lead', date: 'Nov 2022', img: `${c}/dina-appreciation-2022.webp` }
];

/** MOMENTS — polaroid highlights (newest first) */
export const moments = [
  { img: 'assets/moments/polaroid-1.webp', photo: 'assets/photos/g4c-stage.webp', tag: 'G4C', date: 'Jul 2026', title: 'On stage at the Games for Change Awards', text: 'Accepting the Student Challenge Game of the Year honour for Harvest in New York, and meeting the teams behind this year’s impact games.' },
  { img: 'assets/moments/polaroid-2.webp', photo: 'assets/photos/digi1.webp', tag: 'Digitopia', date: 'Nov 2025', title: 'Digitopia national finals', text: 'Won 1st Plave in the cybersecurity track of Egypt’s national creativity and innovation competition and advanced to the technology solutions stage.' },
  { img: 'assets/moments/polaroid-3.webp', photo: 'assets/photos/Nasa1-2.webp', tag: 'NASA', date: 'Oct 2024', title: 'NASA Space Apps Challenge', text: 'Built “Plan-It” with my team over a 48-hour hackathon and earned 4th place locally' },
  { img: 'assets/moments/polaroid-4.webp', photo: null, tag: 'DECI', date: 'Feb 2024', title: 'First place in Menoufia', text: 'Ranked first in my governorate at Level One of the Digital Egypt Cubs Initiative.' },
  { img: 'assets/moments/polaroid-5.webp', photo: 'assets/photos/deci-honor.webp', tag: 'AWS', date: 'Sep 2023', title: 'AWS Cloud Builders', text: 'Joined the AWS × DECI Cloud Builders league and summer program, my first hands-on steps into cloud computing.' }
];
