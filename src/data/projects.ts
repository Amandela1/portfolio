export interface Project {
  id: string;
  title: string;
  description: string;
  challenge: string;
  solution: string;
  outcome: string;
  technologies: string[];
  githubUrl: string;
  liveUrl?: string;
  imageAlt: string;
}

export const projects: Project[] = [
  {
    id: "scholarflow",
    title: "ScholarFlow",
    description:
      "University application lifecycle manager with JWT authentication, bulk processing, background jobs, and analytics.",
    challenge:
      "Track complex application workflows with deadlines, reminders, search, and per-user notification preferences at scale.",
    solution:
      "Built a Python stdlib HTTP server with SQLite, HMAC-SHA256 JWT auth, FTS5 full-text search, a background job queue, and an analytics suite.",
    outcome:
      "Delivered bulk processing for up to 200 applications, deadline tracking with automated reminders, and funnel/heatmap/streak analytics endpoints.",
    technologies: [
      "Python",
      "SQLite",
      "JWT",
      "FTS5",
      "Background Jobs",
      "Analytics",
    ],
    githubUrl: "https://github.com/Amandela1/scholarflow",
    imageAlt: "ScholarFlow application lifecycle manager screenshot placeholder",
  },
  {
    id: "collabify",
    title: "Collabify",
    description:
      "Production-ready real-time collaborative task management API with WebSocket presence and role-based access control.",
    challenge:
      "Enable live collaboration across workspaces while enforcing permissions, rate limits, and searchable activity history.",
    solution:
      "Implemented a Node.js/TypeScript API with WebSocket server, Redis pub/sub fan-out, sliding-window rate limiting, and FTS5 task search.",
    outcome:
      "Shipped cursor-paginated activity logs, workspace invites, per-channel notification preferences, and RBAC (owner/admin/member/viewer).",
    technologies: [
      "Node.js",
      "TypeScript",
      "PostgreSQL",
      "Redis",
      "WebSockets",
      "SQLite",
    ],
    githubUrl: "https://github.com/Amandela1/collabify",
    imageAlt: "Collabify collaborative task API screenshot placeholder",
  },
  {
    id: "ecommerce-api",
    title: "E-Commerce API",
    description:
      "Production-grade REST API covering the full e-commerce lifecycle — catalog, cart, orders, payments, and admin tooling.",
    challenge:
      "Model inventory, order state machines, discount logic, and admin operations in a secure, transactional backend.",
    solution:
      "Built with FastAPI and SQLAlchemy on PostgreSQL, including JWT auth, low-stock alerts, and a rule-based shipping cost engine.",
    outcome:
      "Delivered cart expiry, order status machine with payments/refunds, discount codes, wishlist, reviews, and CSV admin export.",
    technologies: [
      "FastAPI",
      "SQLAlchemy",
      "PostgreSQL",
      "JWT",
      "REST APIs",
    ],
    githubUrl: "https://github.com/Amandela1/ecommerce-api",
    imageAlt: "E-Commerce API dashboard screenshot placeholder",
  },
  {
    id: "image-classifier",
    title: "Image Classifier (CNN)",
    description:
      "Convolutional neural network trained on CIFAR-10 to classify images into 10 categories using TensorFlow/Keras.",
    challenge:
      "Train a CNN that generalizes across varied image inputs within the CIFAR-10 dataset constraints.",
    solution:
      "Designed and trained a CNN architecture with TensorFlow/Keras, applying standard preprocessing and evaluation workflows.",
    outcome:
      "Built a working image classifier capable of categorizing inputs across all 10 CIFAR-10 classes.",
    technologies: [
      "Python",
      "TensorFlow",
      "Keras",
      "CNNs",
      "CIFAR-10",
    ],
    githubUrl: "https://github.com/Amandela1/image-classifier",
    imageAlt: "Image Classifier CNN training results screenshot placeholder",
  },
  {
    id: "sentiment-analyzer",
    title: "Sentiment Analyzer",
    description:
      "Python script that classifies text as positive, negative, or neutral using word scoring and negation handling.",
    challenge:
      "Accurately capture sentiment shifts caused by negation and context in short text inputs.",
    solution:
      "Implemented a lexicon-based scoring engine with explicit negation handling rules.",
    outcome:
      "Delivered a lightweight, dependency-minimal sentiment classifier suitable for batch text processing.",
    technologies: ["Python", "NLP", "Sentiment Analysis"],
    githubUrl: "https://github.com/Amandela1/sentiment-analyzer",
    imageAlt: "Sentiment Analyzer output screenshot placeholder",
  },
  {
    id: "ai-chatbot",
    title: "AI Chatbot",
    description:
      "Rule-based Python chatbot that matches user input to predefined response categories.",
    challenge:
      "Route varied user phrasing to the correct intent category without a heavyweight ML pipeline.",
    solution:
      "Built pattern-matching logic that maps inputs to response categories with fallback handling.",
    outcome:
      "Created an interactive CLI chatbot demonstrating intent routing and structured response design.",
    technologies: ["Python", "NLP", "Rule-Based AI"],
    githubUrl: "https://github.com/Amandela1/ai-chatbot",
    imageAlt: "AI Chatbot conversation screenshot placeholder",
  },
];
