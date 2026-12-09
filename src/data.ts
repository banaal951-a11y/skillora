export type Course = {
  id: string;
  title: string;
  category: string;
  mentor: string;
  role: string;
  rating: string;
  students: string;
  lessons: number;
  duration: string;
  level: string;
  price: string;
  color: string;
  image: string;
  description: string;
  progress?: number;
};

export const courses: Course[] = [
  {
    id: "ui-design",
    title: "UI Design Masterclass: From Zero to Pro",
    category: "Design",
    mentor: "Nadia Putri",
    role: "Senior Product Designer",
    rating: "4.9",
    students: "2.4k",
    lessons: 32,
    duration: "8j 20m",
    level: "Pemula",
    price: "Rp249.000",
    color: "lavender",
    image: "https://images.unsplash.com/photo-1559028006-448665bd7c7f?auto=format&fit=crop&w=900&q=85",
    description: "Bangun fondasi desain antarmuka yang kuat, mulai dari memahami prinsip visual hingga membuat prototype produk digital yang siap dipresentasikan.",
    progress: 68
  },
  {
    id: "react",
    title: "React & Modern Frontend Development",
    category: "Development",
    mentor: "Rizky Ramadhan",
    role: "Frontend Engineer",
    rating: "4.9",
    students: "1.8k",
    lessons: 46,
    duration: "12j 10m",
    level: "Menengah",
    price: "Rp329.000",
    color: "blue",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=900&q=85",
    description: "Pelajari cara membangun antarmuka web modern yang reusable, cepat, dan scalable menggunakan React, hooks, routing, serta pola komponen.",
    progress: 24
  },
  {
    id: "data",
    title: "Data Analytics with Python",
    category: "Data",
    mentor: "Aditya Pranata",
    role: "Data Analyst",
    rating: "4.8",
    students: "3.1k",
    lessons: 28,
    duration: "9j 45m",
    level: "Pemula",
    price: "Rp279.000",
    color: "mint",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=85",
    description: "Ubah data mentah menjadi insight yang bermakna melalui Python, eksplorasi data, visualisasi, dan studi kasus yang dekat dengan dunia kerja.",
  },
  {
    id: "marketing",
    title: "Digital Marketing Strategy & Growth",
    category: "Business",
    mentor: "Sarah Amelia",
    role: "Growth Strategist",
    rating: "4.8",
    students: "1.2k",
    lessons: 24,
    duration: "6j 30m",
    level: "Pemula",
    price: "Rp199.000",
    color: "peach",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=85",
    description: "Rancang strategi pemasaran digital yang terukur melalui audience research, content planning, campaign, dan performance analytics.",
  }
];

export const categories = [
  { name: "UI/UX Design", icon: "✳", total: "120+ kelas", tone: "lavender" },
  { name: "Development", icon: "⌘", total: "86+ kelas", tone: "blue" },
  { name: "Data & AI", icon: "◈", total: "64+ kelas", tone: "mint" },
  { name: "Business", icon: "↗", total: "52+ kelas", tone: "peach" }
];

export const learningChapters = [
  "Getting started & course overview",
  "Understanding the design fundamentals",
  "Color, typography & visual hierarchy",
  "Building your first design system",
  "Wireframing and prototyping",
  "Final project: Design a real product"
];