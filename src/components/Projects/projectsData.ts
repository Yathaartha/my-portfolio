import bellaCucinaImage from "../../assets/images/projects/bella-cucina.jpg";
import bostonTransitImage from "../../assets/images/projects/boston-3d-transit.jpg";
import himalayanCafeImage from "../../assets/images/projects/himalayan-cafe.jpg";
import parkwiseImage from "../../assets/images/projects/parkwise-ai.jpg";
import portfolioImage from "../../assets/images/projects/portfolio.jpg";

export type ProjectCategory = "featured" | "webDev" | "machineLearning" | "archives";

export type ProjectRarity = 3 | 4 | 5;

export interface Project {
  id: string;
  name: string;
  description: string;
  category: ProjectCategory;
  rarity: ProjectRarity;
  icon: string;
  /** Screenshot; projects without one show their icon */
  image?: string;
  /** Part of the screenshot to keep in the square card (CSS object-position) */
  imagePosition?: string;
  techStack: string[];
  demoUrl?: string;
  codeUrl?: string;
}

export const PROJECT_CATEGORIES: { key: ProjectCategory; label: string }[] = [
  { key: "featured", label: "Featured" },
  { key: "webDev", label: "Web Dev" },
  { key: "machineLearning", label: "Machine Learning" },
  { key: "archives", label: "Archives" },
];

export const PROJECTS: Project[] = [
  {
    id: "boston-3d-transit",
    name: "Boston Transit 3D",
    description:
      "A live 3D map of Boston's public transit. Trains, buses, and ferries stream in from the MBTA's real-time feed and glide along their routes between updates, through a city of 3D buildings. Look underground, change the weather and time of day, take guided tours, or click a train or station for upcoming stops.",
    category: "featured",
    rarity: 5,
    icon: "🚇",
    image: bostonTransitImage,
    imagePosition: "72% center",
    techStack: ["React", "Three.js", "MapLibre GL", "Server-Sent Events", "Vite"],
    demoUrl: "https://boston-3d-transit.vercel.app",
    codeUrl: "https://github.com/Yathaartha/boston-3d-transit",
  },
  {
    id: "parkwise-ai",
    name: "Parkwise AI",
    description:
      "Upload a photo of a confusing parking sign and get a plain-English answer: can I park here right now? Text recognition runs in the browser, an LLM tidies up the extracted text, and rule-based code makes the final decision, so every answer can be explained. Uncertain readings are flagged instead of overstated.",
    category: "featured",
    rarity: 5,
    icon: "🪧",
    image: parkwiseImage,
    imagePosition: "12% center",
    techStack: ["JavaScript", "Node.js", "Tesseract.js", "Groq LLM", "Vercel Functions"],
    demoUrl: "https://handshakeai-showcase-parksign.vercel.app",
    codeUrl: "https://github.com/Yathaartha/HandshakeAI-showcase-parksign",
  },
  {
    id: "portfolio",
    name: "Portfolio Website",
    description:
      "A Genshin Impact-inspired personal portfolio built with React, TypeScript, styled-components, and Vite. Features an interactive constellation skill tree, animated resume modal, project showcase with rarity system, and an immersive UI inspired by the Paimon menu.",
    category: "featured",
    rarity: 5,
    icon: "🌐",
    image: portfolioImage,
    techStack: ["React", "TypeScript", "Styled Components", "Vite", "Framer Motion"],
    codeUrl: "https://github.com/Yathaartha/my-portfolio",
  },
  {
    id: "parkit-app",
    name: "ParkIT App",
    description:
      "A React Native app for a smart parking system. Drivers can find and book a slot, follow a route to it on a map of the lot, time their stay, and discover nearby restaurants. Includes an admin login and dashboard.",
    category: "featured",
    rarity: 5,
    icon: "🅿️",
    techStack: ["React Native", "JavaScript", "Redux Toolkit", "Styled Components"],
    codeUrl: "https://github.com/Yathaartha/ParkIT-app",
  },
  {
    id: "parkit-api",
    name: "ParkIT API",
    description:
      "The backend for the ParkIT app. An Express REST API stores slots, bookings, and parking history in PostgreSQL, while Python scripts use OpenCV edge detection on parking lot images to tell free slots from occupied ones.",
    category: "featured",
    rarity: 4,
    icon: "⚙️",
    techStack: ["Node.js", "Express", "PostgreSQL", "Sequelize", "Python", "OpenCV"],
    codeUrl: "https://github.com/Yathaartha/ParkIT-api",
  },
  {
    id: "himalayan-cafe",
    name: "Himalayan Cafe",
    description:
      "A website for Himalayan Cafe in Boulder, Colorado, serving Nepalese food and mountain-grown coffee. Includes the cafe's story, a full menu, a photo gallery, and online ordering.",
    category: "webDev",
    rarity: 5,
    icon: "🏔️",
    image: himalayanCafeImage,
    imagePosition: "85% center",
    techStack: ["React", "TypeScript", "Tailwind CSS", "Vite"],
    demoUrl: "https://himalayan-cafe-boulder.vercel.app",
    codeUrl: "https://github.com/Yathaartha/himalayan-cafe-boulder",
  },
  {
    id: "bellacucina",
    name: "BellaCucina Website",
    description:
      "A responsive website built for Bella Cucina restaurant in Agawam. Features menu display, location information, and an elegant design that captures the restaurant's Italian dining atmosphere.",
    category: "webDev",
    rarity: 4,
    icon: "🍝",
    image: bellaCucinaImage,
    demoUrl: "https://bella-cucina-website.vercel.app",
    techStack: ["JavaScript", "HTML", "CSS", "React"],
    codeUrl: "https://github.com/Yathaartha/BellaCucina-website",
  },
  {
    id: "ebn-app",
    name: "EBN App",
    description:
      "A modern web application with a clean, polished interface built using contemporary CSS techniques and responsive design principles for an optimal user experience across devices.",
    category: "webDev",
    rarity: 4,
    icon: "📱",
    techStack: ["CSS", "JavaScript", "React"],
    codeUrl: "https://github.com/Yathaartha/EBN-app",
  },
  {
    id: "sasto-twitch",
    name: "Sasto Twitch",
    description:
      "A Twitch-inspired streaming platform clone built with JavaScript. Implements core streaming platform features including channel browsing, live stream viewing, and user interaction capabilities.",
    category: "webDev",
    rarity: 4,
    icon: "📺",
    techStack: ["JavaScript", "React", "Node.js"],
    codeUrl: "https://github.com/Yathaartha/sasto-twitch",
  },
  {
    id: "ml-pipeline",
    name: "ML Data Pipeline",
    description:
      "Machine learning pipeline developed during academic research at Clark University. Handles data preprocessing, feature engineering, model training, and visualization of results using industry-standard Python libraries.",
    category: "machineLearning",
    rarity: 4,
    icon: "🧠",
    techStack: ["Python", "scikit-learn", "Pandas", "NumPy"],
  },
  {
    id: "signal-processing",
    name: "Signal Processing",
    description:
      "Numerical methods and signal processing projects from academic coursework at Leeds Beckett University. MATLAB-based implementations covering Fourier transforms, filtering, and digital signal analysis.",
    category: "machineLearning",
    rarity: 3,
    icon: "📈",
    techStack: ["MATLAB", "Python"],
  },
  {
    id: "snake-game",
    name: "Snake Game",
    description:
      "A classic Snake game implementation built with vanilla JavaScript. Features smooth gameplay mechanics, score tracking, and responsive controls for an engaging retro gaming experience.",
    category: "archives",
    rarity: 3,
    icon: "🐍",
    techStack: ["JavaScript", "HTML", "CSS"],
    codeUrl: "https://github.com/Yathaartha/Snake-game",
  },
];
