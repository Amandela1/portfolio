export const siteConfig = {
  name: "Amanuel Teshome Kebede",
  title: "Software Engineer · AI Training · Python / ML",
  tagline:
    "Building production APIs, AI systems, and quality-driven data workflows.",
  heroDescription:
    "Software engineering graduate with hands-on experience in Python, machine learning, and production backend systems — plus deep expertise in data annotation, transcription, and structured writing for AI training workflows.",
  email: "amanuelteshome473@gmail.com",
  phone: "+251 960 910 170",
  location: "Addis Ababa, Ethiopia",
  github: "https://github.com/Amandela1",
  linkedin: "https://linkedin.com/in/amanuel-kebede-5a1426208",
  resumeUrl: "/resume.pdf",
  url: "https://amandela1.github.io/portfolio",
} as const;

export const navLinks = [
  { label: "About", href: "about" },
  { label: "Experience", href: "experience" },
  { label: "Projects", href: "projects" },
  { label: "Skills", href: "skills" },
  { label: "Contact", href: "contact" },
] as const;

export type NavLink = (typeof navLinks)[number];
