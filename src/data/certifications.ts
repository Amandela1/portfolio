export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
  url?: string;
}

export const certifications: Certification[] = [
  {
    id: "bsc-se",
    name: "BSc. Software Engineering",
    issuer: "Addis Ababa Institute of Technology (AAiT), AAU",
    date: "Graduated June 2025",
  },
  {
    id: "ml-specialization",
    name: "Machine Learning Specialization",
    issuer: "Coursera — DeepLearning.AI",
    date: "2024",
    url: "https://www.coursera.org/specializations/machine-learning-introduction",
  },
  {
    id: "python-everybody",
    name: "Python for Everybody",
    issuer: "Coursera — University of Michigan",
    date: "2023",
    url: "https://www.coursera.org/specializations/python",
  },
];
