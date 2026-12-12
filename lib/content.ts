export const NAV = [
  { id: "about", label: "About" },
  { id: "founders", label: "Founders" },
  { id: "approach", label: "Approach" },
  { id: "programs", label: "Programs" },
  { id: "faculty", label: "Faculty" },
  { id: "productions", label: "Productions" },
  { id: "gallery", label: "Gallery" },
  { id: "happenings", label: "Happenings" },
  { id: "contact", label: "Contact" },
] as const;

export const CONTACT = {
  email: "office@bharatakalanjali.in",
  icEmail: "ic@bharatakalanjali.in",
  phone: "+91 88257 00498",
  phoneHref: "tel:+918825700498",
  address: [
    "The Spastics Society of Tamil Nadu (SPASTN)",
    "CSIR Road, Taramani",
    "Chennai, Tamil Nadu 600113",
  ],
  maps: "https://www.google.com/maps/search/?api=1&query=Bharata+Kalanjali+Natya+school+Taramani+Chennai",
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d15550.132398493837!2d80.2601936!3d13.0016875!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x5528a364a6daae3c!2sBharata+kalanjali+Natya+school!5e0!3m2!1sen!2sin!4v1535876159828",
  instagram: "https://www.instagram.com/bharatakalanjali/",
  facebook: "https://www.facebook.com/bharatakalanjali/",
};

export const HERO_SLIDES = [
  { src: "/media/hero-auditorium", alt: "The Bharata Kalanjali auditorium lit up at night in Taramani", w: 1920, h: 1088, pos: "50% 55%" },
  { src: "/media/hero-dancer", alt: "A Bharatanatyam dancer on stage in a magenta costume", w: 1920, h: 1280, pos: "58% 45%" },
  { src: "/media/hero-painting", alt: "A sepia painting of two dancers before a seated guru and an oil lamp", w: 1920, h: 934, pos: "50% 50%" },
];

export const APPROACH = [
  { title: "Natya", text: "Kalakshetra rigour, your own voice." },
  { title: "Sangeetham", text: "Rhythm sung into every step." },
  { title: "Yoga", text: "Spine, breath, focus." },
  { title: "Kalari", text: "Strength and clean lines." },
  { title: "Gurukulam", text: "A residential immersion." },
];

export const LEVELS = [
  {
    level: "Basic",
    batches: [
      { name: "Godhavari, Vamana, Vaigai, Ganesha & Chinni Krishna", age: "7 to 13 years" },
      { name: "Srirama", age: "11 to 13 years" },
    ],
  },
  {
    level: "Intermediate",
    batches: [
      { name: "Krishna", age: "13 to 16 years" },
      { name: "Parashurama & Narmada", age: "13 to 16 years" },
      { name: "Kaveri", age: "13 to 16 years" },
    ],
  },
  {
    level: "Advanced",
    batches: [
      { name: "Balarama, Saadana & Yamuna", age: "16 to 18 years" },
      { name: "Natyam", age: "20 years & above" },
    ],
  },
];

export const PROGRAMS = [
  { title: "Sangeetham", text: "Carnatic music." },
  { title: "Kalarippayattu & Silambam", text: "Weekend mornings." },
  { title: "Yoga", text: "Built for dancers." },
  { title: "Workshops", text: "Short and intensive." },
];

export const FACULTY = [
  { name: "Uttiya Barua", role: "Performer and choreographer" },
  { name: "Soumitri Som", role: "Bharatanatyam" },
  { name: "Devikha", role: "Bharatanatyam, Mohiniyattam, Kuchipudi" },
  { name: "Anjannaa Ashok", role: "Performer and teacher" },
  { name: "Keerthana", role: "Performer and teacher" },
  { name: "Sudha Harikrishnan", role: "Carnatic vocal and veena" },
  { name: "Mrinalini", role: "Yoga for dancers" },
  { name: "Lavanyaa", role: "Kalaripayattu" },
  { name: "Muthu", role: "Bharatanatyam and martial arts" },
];

export const PRODUCTIONS = [
  { title: "Aikya Bhaaratam" },
  { title: "Ghanashyaam" },
  { title: "Chakra" },
  { title: "Chandaalika" },
  { title: "Jungle Book" },
  { title: "Dasaavataaram" },
  { title: "Ekaantha Seetha" },
  { title: "Dhanwanthari" },
];

export const GALLERY = [
  { n: "01", alt: "The Dhananjayans" },
  { n: "02", alt: "The Dhananjayans with dancers" },
  { n: "03", alt: "Shanta Dhananjayan in abhinaya" },
  { n: "04", alt: "Kalakshetra connections" },
  { n: "05", alt: "The duo, exquisite expressions" },
  { n: "06", alt: "Jyothirgamaya" },
  { n: "07", alt: "Ensemble on stage" },
  { n: "08", alt: "The school and classes" },
  { n: "09", alt: "Yogaville, Virginia" },
  { n: "10", alt: "Students in performance" },
  { n: "11", alt: "V.P. Dhananjayan in abhinaya" },
  { n: "12", alt: "Technical perfection" },
  { n: "13", alt: "Class in the studio" },
  { n: "14", alt: "A dance drama scene" },
  { n: "15", alt: "Tribute to Lalgudi" },
  { n: "16", alt: "Festival performance" },
];

export const PRODUCTION_PHOTOS = Array.from({ length: 24 }, (_, i) => `/media/production-${String(i + 1).padStart(2, "0")}.webp`);
