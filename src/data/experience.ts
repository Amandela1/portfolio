export interface Experience {
  id: string;
  title: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  bullets: string[];
  technologies: string[];
}

export const experiences: Experience[] = [
  {
    id: "black-rock",
    title: "Study Abroad Manager",
    company: "Black Rock Solutions PLC",
    location: "Addis Ababa, Ethiopia",
    startDate: "May 2024",
    endDate: "Present",
    bullets: [
      "Reviewed and evaluated client-submitted written materials against admissions criteria",
      "Produced accurate, structured documentation — essays, motivation letters, and visa files — tailored to specific requirements",
      "Tracked parallel workflows for multiple clients simultaneously",
    ],
    technologies: [
      "Documentation",
      "Quality Review",
      "Structured Writing",
      "Client Management",
    ],
  },
  {
    id: "data-annotator",
    title: "Freelance Data Annotator & Transcriber",
    company: "Individual Clients",
    location: "Remote",
    startDate: "2022",
    endDate: "Present",
    bullets: [
      "Annotated and labeled text and audio datasets following detailed guidelines, ensuring consistency and accuracy",
      "Reviewed and evaluated output for errors, inconsistencies, and edge cases — mirroring quality-checking processes in AI training workflows",
      "Managed multiple concurrent annotation projects requiring sustained attention to detail",
    ],
    technologies: [
      "Data Annotation",
      "Transcription",
      "QA",
      "AI Training Data",
    ],
  },
  {
    id: "visa-consultant",
    title: "Visa & Admissions Consultant",
    company: "Line Addis / Ethio Megestar Consultancy",
    location: "Addis Ababa, Ethiopia",
    startDate: "Feb 2022",
    endDate: "Mar 2024",
    bullets: [
      "Evaluated student applications and written materials for correctness and compliance with institutional guidelines",
      "Developed and delivered structured training sessions on complex visa processes",
    ],
    technologies: [
      "Admissions Review",
      "Compliance",
      "Training",
      "Documentation",
    ],
  },
  {
    id: "tutor-writer",
    title: "Freelance Tutor & Content Writer",
    company: "Individual Clients",
    location: "Remote",
    startDate: "Jan 2021",
    endDate: "Present",
    bullets: [
      "Assessed and corrected student work across multiple subjects, providing precise feedback",
      "Produced well-structured written content consistently to client specifications",
    ],
    technologies: [
      "Content Writing",
      "Editing",
      "Research",
      "Quality Assurance",
    ],
  },
];
