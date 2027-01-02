import astro from "../assets/astronomy.jpg";
import astroFile from "../assets/astronomy.pdf";
import bee from "../assets/bee.jpg";
import beeFile from "../assets/bee.pdf";
import cs from "../assets/computing.jpg";
import csFile from "../assets/computing.pdf";
import spaceOlympiad from "../assets/olympiad-2.jpeg";
import olympiad from "../assets/olympiad.webp";
export { default as resume } from "../assets/Sanjid_Sabab_Mahi_Resume.pdf";
export const menu = [
  "Home",
  "Story",
  "Education",
  "Leadership",
  "Impact",
  "Honors",
  "Certificates",
  "Contact",
];

export const ngoWebsite = {
  name: "One Day One Hope",
  url: "https://one-day-one-hope-370592.netlify.app/",
};

export const records = [
  {
    title: "International Computer Science Competition",
    award: "Bronze Honor",
    date: "Nov 2025",
    description:
      "I scored 18 points in the 30-minute final on algorithms and computer science, placing in the top 5% of all participants.",
    image: cs,
    file: csFile,
  },
  {
    title: "Astrophysics Olympiad",
    award: "First runner-up",
    date: "Oct 2025",
    description:
      "I placed second in the Solar Commanders category at the first International Cosmic Carnival, organized by Cosmic Mohol.",
    image: olympiad,
    file: olympiad,
  },
  {
    title: "International Astronomy and Astrophysics Competition",
    award: "Silver Honor",
    date: "Sep 2025",
    description:
      "I scored 16 points on the 20-question final, placing in the top 8% of all participants.",
    image: astro,
    file: astroFile,
  },
  {
    title: "Integration Bee",
    award: "Senior division participant",
    date: "2025",
    description:
      "I represented Sagor Dighi College in the senior division of the Integration Bee.",
    image: bee,
    file: beeFile,
  },
  {
    title: "Space Olympiad",
    award: "Champion",
    date: "Oct 2025",
    description:
      "This certificate names Sajid Sabab Mahi as champion of the Solar Commanders category at Cosmic Mohol’s first International Cosmic Carnival, held October 16–17, 2025.",
    image: spaceOlympiad,
    file: spaceOlympiad,
  },
];
export type RecordItem = (typeof records)[number];
export const schools = [
  [
    "2024",
    "Sagor Dighi College",
    "Higher Secondary Certificate",
    "4.17",
    "Chemistry, Higher Mathematics and Biology",
  ],
  [
    "2022",
    "Sena Palli High School",
    "Secondary School Certificate",
    "4.72",
    "Physics, Chemistry, Higher Mathematics, Biology and ICT",
  ],
];

export const organization = {
  website: "https://one-day-one-hope-370592.netlify.app/",
};

export const organizationData = {
  name: "One Day One Hope",
  role: "Community Organizer",
  website: "https://one-day-one-hope-370592.netlify.app/",

  description: [
    "Through One Day One Hope, I organize community initiatives supporting street children’s education, charity distribution, stray dog vaccination, and environmental restoration in Cox’s Bazar.",

    "I also mentor high school students on the importance of volunteering, encouraging them to take an active role in addressing social and environmental challenges.",
  ],

  skills: [
    "Community Leadership",
    "Social Responsibility",
    "Youth Mentorship",
    "Environmental Awareness",
    "Volunteer Coordination",
    "Event Management",
  ],
};
