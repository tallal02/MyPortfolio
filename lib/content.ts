// All site content lives here. Pages only read from this file.

// Areas of work, grouped under three headings. An entry can belong to several.
export const areaGroups = [
  {
    group: "AI",
    areas: [
      "LLMs & agents", "RAG", "NLP", "Generative AI", "Computer vision",
      "Machine learning", "Deep learning", "Multimodal", "Explainable AI",
    ],
  },
  { group: "Software", areas: ["Backend", "Full-stack", "Mobile", "Databases", "Security"] },
  { group: "Data", areas: ["Data analysis", "Data visualisation"] },
] as const

export type Area = (typeof areaGroups)[number]["areas"][number]

export type FigureId = "agent-flow" | "infomorph-pipeline" | "soccer-pca" | "mask-metrics" | "nmt-architecture"

export type Section = { heading?: string; bullets: string[] }
export type Fact = { value: string; label: string }

export type Entry = {
  slug: string
  type: "work" | "project"
  title: string
  /** One line under the title: role and employer, or project type. */
  kind: string
  period?: string
  location?: string
  areas: Area[]
  /** 1–2 sentences used on cards and lists. */
  teaser: string
  overview: string[]
  facts?: Fact[]
  sections: Section[]
  stack: string[]
  repo?: string
  figure?: FigureId
  /** Order on the home page; absent means not featured. */
  featured?: number
  /** Hidden from /work (still shown on /about). */
  unlisted?: boolean
}

export const person = {
  name: "Muhammad Tallal Eatazaz",
  shortName: "Tallal Eatazaz",
  role: "AI Engineer",
  study: "M.Sc. Data Science, TU Dortmund",
  location: "NRW, Germany (Open to Relocation)",
  email: "mmtallal@gmail.com",
  linkedin: "https://www.linkedin.com/in/muhammad-tallal-eatazaz-",
  github: "https://github.com/tallal02",
  site: "https://tallal-portfolio.vercel.app",
}

export const summary = [
  "Computer Science graduate, now studying for an M.Sc. in Data Science at TU Dortmund, with about 1.5 years of professional experience, including internships, across AI, software engineering, backend development, enterprise reporting, cybersecurity and cloud application development.",
  "At work I have built LLM-powered agents, natural-language-to-SQL systems, retrieval-augmented generation pipelines, AI reporting tools, REST APIs, automated test suites, cybersecurity tooling and database-backed dashboards.",
  "At university: natural language processing, machine learning, deep learning, computer vision, neural machine translation, relational database design, mobile development and full-stack software engineering. Alongside that, team coordination, product demos, technical documentation and student society leadership.",
]

export const entries: Entry[] = [
  // ───────────────────────────── Work ─────────────────────────────
  {
    slug: "oak-street-ai-agents",
    type: "work",
    title: "LLM agents and retrieval for an enterprise payroll platform",
    kind: "AI Engineer · Oak Street Technologies",
    period: "Dec 2025 – Nov 2026",
    location: "Islamabad, Pakistan · Full-time",
    areas: ["LLMs & agents", "RAG", "Backend"],
    featured: 1,
    figure: "agent-flow",
    teaser:
      "Agents that turn plain-language questions into validated SQL across ~70 payroll tables, plus local RAG pipelines and the regression suites that keep both reliable.",
    overview: [
      "Enwage is an enterprise HR, payroll and workforce management platform. I worked on putting AI into the existing product rather than building isolated demos: people ask about HR and payroll data in plain language, and the agent plans, validates and runs the SQL for them.",
      "Alongside the agents I built and benchmarked local retrieval pipelines for PDF documents, and owned much of the evaluation work: model comparisons, guardrails, streaming tests and failure analysis.",
    ],
    facts: [
      { value: "~70", label: "payroll tables reachable through natural-language-to-SQL" },
      { value: "150/150", label: "passing cases in the response guardrail suite" },
      { value: "150/150", label: "passing cases in the streaming suite" },
      { value: "39", label: "reporting questions in the model benchmark" },
      { value: "3", label: "people in the AI team I coordinated" },
    ],
    sections: [
      {
        heading: "Agent development and orchestration",
        bullets: [
          "Engineered Python agents with LangChain and LangGraph that translate natural-language requests into validated SQL across approximately 70 enterprise payroll tables, so users can retrieve HR and payroll information without writing queries.",
          "Built agentic workflows with schema retrieval, query planning, tool selection, tool execution, structured outputs and SQL validation.",
          "Implemented context-aware query generation that retrieves only the relevant schema and keeps unnecessary information away from the model.",
          "Integrated human-in-the-loop steps so users can clarify ambiguous requests and add information before an operation proceeds.",
          "Developed conversational clarification for incomplete or ambiguous reporting requirements.",
          "Worked on structured QueryPlan generation and evaluation for consistent AI-driven data retrieval.",
          "Integrated different language models into the workflows and evaluated their suitability for specific enterprise use cases.",
          "Developed and integrated Model Context Protocol (MCP) servers and external MCP services connecting AI applications, tools and data sources.",
        ],
      },
      {
        heading: "Retrieval-augmented generation",
        bullets: [
          "Developed and benchmarked local RAG pipelines for PDF documents using ChromaDB and Sentence Transformers.",
          "Compared chunking and retrieval strategies against an existing baseline to measure their effect on contextual retrieval.",
          "Implemented heading-based document segmentation to preserve document structure during preprocessing.",
          "Developed overlapping character-based sub-chunking to keep context across chunk boundaries.",
          "Implemented persistent vector storage in ChromaDB for repeatable indexing and retrieval experiments.",
          "Used Sentence Transformers to embed document chunks and user queries.",
          "Implemented metadata filtering to restrict retrieval to relevant documents.",
          "Developed report-name anchoring and multi-document retrieval for questions spanning several documents.",
          "Implemented hybrid semantic-lexical reranking, combining semantic similarity with lexical overlap.",
          "Developed evidence-based filtering to identify supporting information before passing context downstream.",
          "Ran local benchmarks comparing the original and optimised retrieval strategies.",
          "Investigated retrieval failures, irrelevant context and segmentation limits through systematic experiments.",
        ],
      },
      {
        heading: "AI reporting and automation",
        bullets: [
          "Developed LLM-powered Excel reporting workflows that merge, split and compare enterprise reports from natural-language instructions.",
          "Automated reporting operations that previously required manual spreadsheet work.",
          "Built conversational interfaces for enterprise HR and payroll data.",
          "Implemented clarification and preview steps so users can review information before a reporting operation runs.",
          "Translated business requirements around reporting, data retrieval and workforce information into technical AI solutions.",
        ],
      },
      {
        heading: "Backend and API integration",
        bullets: [
          "Developed REST APIs for conversational clarification, user feedback, response revisions and conversation history.",
          "Implemented optimistic concurrency checks to keep data consistent under concurrent operations.",
          "Built backend handling for conversational interactions and conversation history.",
          "Implemented API communication between AI components and other application services, using structured JSON requests and responses.",
          "Developed feedback mechanisms that let users rate AI-generated responses.",
          "Supported cross-team integration between AI features and existing enterprise services.",
        ],
      },
      {
        heading: "Evaluation, testing and reliability",
        bullets: [
          "Improved agent reliability through automated regression testing: 150 of 150 cases passing in the response guardrail suite and 150 of 150 in the streaming suite.",
          "Evaluated language models on a benchmark of 39 reporting questions, comparing accuracy, latency and resource usage to support technical decisions.",
          "Experimented with locally hosted models through Ollama and evaluated their structured QueryPlan outputs.",
          "Used LangSmith tracing to inspect agent execution, find response failures and analyse individual workflow stages.",
          "Investigated incorrect or inconsistent responses through debugging, output evaluation and retrieval analysis.",
          "Developed and evaluated response guardrails, and tested streaming behaviour for consistent user interaction.",
          "Identified failure cases involving ambiguous requests, wrong retrieved context and inconsistent generation, and documented evaluation findings for model and approach comparisons.",
        ],
      },
      {
        heading: "Team coordination and product",
        bullets: [
          "Coordinated development in a three-person AI engineering team: task delegation, technical discussions and implementation planning.",
          "Tracked tasks, issues and feature progress in Jira.",
          "Took part in requirement discussions, feature planning and product demonstrations, and turned functional requirements into development tasks.",
          "Improved AI features based on user feedback and observed behaviour.",
          "Wrote technical documentation and knowledge-transfer material on implementation decisions, AI workflows and evaluation findings.",
          "Worked with other engineering teams to integrate AI into the existing enterprise software.",
        ],
      },
      {
        heading: "Experimental work",
        bullets: [
          "Explored local conversational-AI prototypes with browser automation and desktop control.",
          "Used Playwright in an experimental, non-production environment to investigate automated interaction with browser-based applications.",
        ],
      },
    ],
    stack: [
      "Python", "SQL", "FastAPI", "LangChain", "LangGraph", "LangSmith", "OpenAI API", "Ollama",
      "Model Context Protocol", "ChromaDB", "Sentence Transformers", "REST APIs", "Jira",
    ],
  },
  {
    slug: "eunomatix",
    type: "work",
    title: "Backend services for browser-security products",
    kind: "AI Software Engineer · EUNOMATIX",
    period: "Aug 2025 – Dec 2025",
    location: "Austin, Texas · Remote",
    areas: ["Backend", "Security"],
    teaser:
      "Python backend work on BrowserMon and Watchdog, a cybersecurity and browser-intelligence platform: threat detection, anomaly detection and automation.",
    overview: [
      "EUNOMATIX builds enterprise cybersecurity and browser-intelligence software. I worked remotely on the Python backend behind two of its products, BrowserMon and Watchdog.",
    ],
    sections: [
      {
        bullets: [
          "Enhanced Python backend services for an enterprise cybersecurity and browser intelligence platform, contributing to BrowserMon and Watchdog.",
          "Improved suspicious-website detection and automated threat detection by analysing browser activity and refining application logic.",
          "Contributed to anomaly detection workflows that flag unusual and potentially suspicious browser activity.",
          "Developed Python automation for browser monitoring and centralised management, supporting automated processing of security information.",
          "Integrated internal services through REST APIs and data validation to improve service-to-service communication.",
          "Developed backend data processing for automated browser monitoring and security features.",
          "Reduced repetitive manual work by automating existing application processes.",
          "Investigated defects and processing failures through systematic debugging of existing Python services.",
          "Validated changes to security functionality with unit tests, and kept backend services reliable through testing and structured development practices.",
          "Documented development work, technical issues and bug investigations in Jira.",
        ],
      },
    ],
    stack: ["Python", "REST APIs", "Data validation", "Anomaly detection", "Unit testing", "Git", "Jira"],
  },
  {
    slug: "systems-limited-dashboards",
    type: "work",
    title: "Reporting dashboards for HR and sales data",
    kind: "Cloud Application Development Intern · Systems Limited",
    period: "Jun 2023 – Aug 2023",
    location: "Islamabad, Pakistan · Internship",
    areas: ["Data visualisation", "Data analysis", "Full-stack", "Databases"],
    teaser:
      "Three cloud dashboards on React and SQL Server used by 100+ people, and a 30% cut in API response times.",
    overview: [
      "A summer internship building business-facing reporting: turning database-backed HR and sales information into dashboards people actually used, and making them fast.",
    ],
    facts: [
      { value: "3", label: "cloud dashboards designed and deployed" },
      { value: "100+", label: "users" },
      { value: "30%", label: "faster API response times" },
    ],
    sections: [
      {
        bullets: [
          "Designed and deployed three cloud-based dashboards with React.js and Microsoft SQL Server, letting more than 100 users access, visualise and analyse enterprise HR and sales data.",
          "Developed reporting interfaces that turn database-backed business information into accessible visualisations.",
          "Reduced API response times by 30% through SQL query optimisation, client-side caching and better frontend data retrieval.",
          "Worked with SQL Server views and stored procedures for reporting and structured data access.",
          "Built React.js frontend components for business-facing dashboard features.",
          "Integrated the reporting interfaces with backend services and relational databases.",
          "Improved dashboard responsiveness and data retrieval through query optimisation and caching.",
        ],
      },
    ],
    stack: ["React.js", "JavaScript", "Microsoft SQL Server", "SQL", "Stored procedures", "REST APIs", "Data visualisation"],
  },
  {
    slug: "datamatics-security",
    type: "work",
    title: "Vulnerability assessment and security automation",
    kind: "Cybersecurity Intern · Datamatics Consulting",
    period: "Jul 2022 – Aug 2022",
    location: "Pakistan · Internship",
    areas: ["Security"],
    teaser: "Security testing with Kali Linux and Python scripts that automated repetitive vulnerability-analysis work.",
    overview: ["My first professional role: hands-on information security, with Python used to take the repetitive parts out of the work."],
    sections: [
      {
        bullets: [
          "Conducted vulnerability assessments and security testing with Kali Linux, identifying potential weaknesses and analysing system vulnerabilities.",
          "Developed Python scripts to automate security tasks and process security data.",
          "Supported vulnerability analysis with Python automation, reducing repetitive manual work.",
          "Investigated potential security risks through structured testing and analysis.",
          "Applied Linux tooling and programming fundamentals to practical cybersecurity workflows.",
        ],
      },
    ],
    stack: ["Python", "Kali Linux", "Linux", "Vulnerability assessment", "Security testing"],
  },
  {
    slug: "lab-demonstrator",
    type: "work",
    title: "Laboratory demonstrator",
    kind: "Lab Demonstrator · FAST-NUCES",
    location: "Islamabad, Pakistan",
    areas: [],
    unlisted: true,
    teaser: "Lab support for Introduction to ICT and Computer Organisation & Assembly Language.",
    overview: [],
    sections: [
      {
        bullets: [
          "Supported labs for Introduction to Information and Communication Technology and Computer Organisation & Assembly Language.",
          "Explained technical and programming concepts to students in an academic lab setting.",
          "Worked through computing fundamentals and assembly language lab exercises with students.",
        ],
      },
    ],
    stack: [],
  },

  // ─────────────────────────── Projects ───────────────────────────
  {
    slug: "infomorph",
    type: "project",
    title: "InfoMorph",
    kind: "Bachelor's final year project · Multilingual news to narrated video",
    period: "2024 – 2025",
    areas: ["NLP", "Generative AI", "Full-stack", "Backend"],
    featured: 2,
    figure: "infomorph-pipeline",
    repo: "https://github.com/tallal02/InfoMorph",
    teaser:
      "An end-to-end pipeline that collects English and Urdu news, summarises and translates it, and turns it into a 30–120 second narrated video.",
    overview: [
      "InfoMorph collects news articles automatically, cleans them, writes summaries and turns those summaries into short narrated news videos, in English and Urdu.",
      "The point was a complete application, not a single model: scraping, NLP, translation, speech synthesis, image animation, a FastAPI backend and a Next.js frontend all had to work together.",
    ],
    facts: [
      { value: "2", label: "languages: English and Urdu" },
      { value: "30–120 s", label: "length of the generated videos" },
    ],
    sections: [
      {
        bullets: [
          "Developed an automated multilingual news collection and processing pipeline for English and Urdu.",
          "Implemented asynchronous web scraping to retrieve articles from online sources.",
          "Developed preprocessing and text cleaning to prepare articles for the NLP models.",
          "Integrated PEGASUS for abstractive summarisation of long articles.",
          "Integrated MarianMT translation models for multilingual processing.",
          "Integrated ElevenLabs text-to-speech to narrate the processed text.",
          "Used the First Order Motion Model to animate a presenter for the generated videos.",
          "Produced narrated news videos of roughly 30–120 seconds from text articles.",
          "Integrated several AI models, external APIs and processing stages into one application rather than a standalone model.",
          "Built the backend in Python with FastAPI and the frontend in Next.js, with Supabase as part of the infrastructure.",
          "Implemented Model Context Protocol integrations for communication with external tools and services.",
          "Used asynchronous processing for automated collection and downstream processing.",
          "Investigated integration problems between AI models, backend services and frontend components.",
        ],
      },
    ],
    stack: [
      "Python", "FastAPI", "Next.js", "React.js", "Supabase", "PEGASUS", "MarianMT", "Hugging Face Transformers",
      "ElevenLabs", "First Order Motion Model", "Model Context Protocol", "Web scraping",
    ],
  },
  {
    slug: "soccer-video-analysis",
    type: "project",
    title: "Soccer video analysis",
    kind: "Computer vision · Temporal event detection and player tracking",
    areas: ["Computer vision", "Deep learning", "Data analysis"],
    featured: 3,
    figure: "soccer-pca",
    teaser:
      "Event detection on SoccerNet with a multi-stage temporal CNN, plus YOLOv5 and DeepSORT tracking projected onto a 2D pitch.",
    overview: [
      "Two halves of one problem: recognising when football events happen in broadcast footage, and knowing where every player is.",
      "The event side compresses video features with PCA and models them over time with a multi-stage temporal convolutional network. The tracking side detects and follows players, then maps camera coordinates onto a scaled pitch.",
    ],
    facts: [
      { value: "36,366", label: "annotated event windows" },
      { value: "~94%", label: "fewer feature dimensions after PCA" },
      { value: "98.52%", label: "of variance retained" },
      { value: "3 × 8", label: "stages × dilated layers in the MS-TCN" },
      { value: "≈ 0.258", label: "reported event-detection mAP" },
    ],
    sections: [
      {
        heading: "Temporal event detection",
        bullets: [
          "Developed an MS-TCN temporal event detection pipeline on annotated SoccerNet event data.",
          "Processed 36,366 annotated soccer event windows.",
          "Applied PCA to cut feature dimensionality by about 94% while retaining 98.52% of the explained variance.",
          "Used a three-stage temporal convolutional architecture with eight dilated convolutional layers per stage.",
          "Applied focal loss and weighted sampling to handle uneven event-class distributions.",
          "Evaluated with mean Average Precision and per-class metrics, and investigated how detection performance varied across event categories.",
        ],
      },
      {
        heading: "Player detection and tracking",
        bullets: [
          "Implemented player detection with YOLOv5-l on broadcast footage.",
          "Integrated DeepSORT for multi-object tracking across frames, associating detections with tracked identities over time.",
          "Applied homography and perspective transformation to project player positions onto a scaled two-dimensional pitch.",
          "Reconstructed player trajectories on the pitch, combining detection, tracking and geometry in one workflow.",
        ],
      },
    ],
    stack: ["Python", "SoccerNet", "MS-TCN", "PCA", "Focal loss", "YOLOv5-l", "DeepSORT", "OpenCV", "Homography"],
  },
  {
    slug: "face-mask-detection",
    type: "project",
    title: "Face mask detection with explanations",
    kind: "Computer vision · Transfer learning and explainable AI",
    areas: ["Computer vision", "Deep learning", "Explainable AI", "Data analysis"],
    featured: 4,
    figure: "mask-metrics",
    teaser:
      "Three pretrained CNNs compared on 4,072 images. Accuracy and macro F1 disagreed on which model was best, and Grad-CAM shows what each one looks at.",
    overview: [
      "A three-class classifier for how a face mask is worn, built by fine-tuning pretrained networks and served through a real-time webcam app.",
      "The interesting result was in the evaluation: the model with the highest accuracy was not the one that handled all three classes best. Macro F1 and the confusion matrices told a different story than accuracy did.",
    ],
    facts: [
      { value: "4,072", label: "annotated face images" },
      { value: "3", label: "classes and 3 benchmarked architectures" },
    ],
    sections: [
      {
        bullets: [
          "Developed an image classification pipeline for three mask-wearing categories on 4,072 annotated images.",
          "Benchmarked ResNet50, MobileNetV2 and EfficientNetB0 with transfer learning, data augmentation and fine-tuning.",
          "Compared models with accuracy, macro F1 and confusion matrices.",
          "Investigated per-class performance and the gap between overall accuracy and balanced metrics.",
          "Built a real-time webcam inference app with Flask and OpenCV.",
          "Integrated Grad-CAM to show which image regions drive each prediction.",
        ],
      },
      {
        heading: "Reported results",
        bullets: [
          "ResNet50: about 90% accuracy, 0.57 macro F1.",
          "MobileNetV2: about 86% accuracy, 0.74 macro F1.",
          "EfficientNetB0: about 87% accuracy, 0.52 macro F1.",
        ],
      },
    ],
    stack: ["Python", "ResNet50", "MobileNetV2", "EfficientNetB0", "Transfer learning", "Grad-CAM", "Flask", "OpenCV"],
  },
  {
    slug: "urdu-english-translator",
    type: "project",
    title: "Urdu-to-English neural translator",
    kind: "NLP · Sequence-to-sequence from first principles",
    period: "Nov – Dec 2024",
    areas: ["NLP", "Deep learning"],
    featured: 5,
    figure: "nmt-architecture",
    repo: "https://github.com/tallal02/Urdu2English-Translation-RNN",
    teaser:
      "A translation model in PyTorch with hand-written LSTM cells, a bidirectional encoder and masked attention, built to understand seq2seq rather than call it.",
    overview: [
      "Instead of fine-tuning a pretrained translator, I implemented the pieces myself: custom LSTM cells, a bidirectional encoder and a decoder with masked attention.",
      "The goal was to understand sequence-to-sequence learning at the implementation level, including where it breaks: overfitting, generalisation and generation quality on a small dataset.",
    ],
    facts: [
      { value: "2,009", label: "Urdu–English sentence pairs" },
      { value: "50", label: "training epochs" },
    ],
    sections: [
      {
        bullets: [
          "Implemented a sequence-to-sequence translation model in PyTorch.",
          "Wrote custom LSTM cells to understand recurrent behaviour beyond standard pretrained architectures.",
          "Implemented a bidirectional encoder to capture context in both directions.",
          "Built a decoder with masked attention to focus on the relevant encoded input.",
          "Preprocessed 2,009 Urdu–English sentence pairs, with tokenisation, sequence preparation and padding.",
          "Trained for 50 epochs with Adam, teacher forcing and gradient clipping.",
          "Evaluated with BLEU scores and loss analysis, and analysed training behaviour, outputs and limitations.",
        ],
      },
    ],
    stack: ["Python", "PyTorch", "Custom LSTM", "Bidirectional encoder", "Attention", "Teacher forcing", "BLEU"],
  },
  {
    slug: "english-urdu-translation",
    type: "project",
    title: "English-to-Urdu machine translation",
    kind: "NLP · LSTM encoder–decoder",
    areas: ["NLP", "Deep learning"],
    teaser: "An LSTM encoder–decoder trained on 24,525 sentence pairs, reaching a BLEU-2 of 0.4207 on a 1,000-sample evaluation set.",
    overview: ["The companion to the Urdu-to-English translator, going the other way with a larger parallel corpus."],
    facts: [
      { value: "24,525", label: "parallel sentence pairs" },
      { value: "0.4207", label: "BLEU-2 on a 1,000-sample evaluation subset" },
      { value: "256", label: "embedding dimensions" },
    ],
    sections: [
      {
        bullets: [
          "Developed an LSTM sequence-to-sequence model for English-to-Urdu translation.",
          "Prepared a parallel dataset of 24,525 sentence pairs, with 256-dimensional embeddings.",
          "Built the encoder–decoder workflow for sequence generation, trained with teacher forcing and RMSprop.",
          "Used early stopping and model checkpointing to control training.",
          "Evaluated with BLEU and reached a reported BLEU-2 of 0.4207 on a 1,000-sample subset.",
        ],
      },
    ],
    stack: ["Python", "LSTM", "Seq2seq", "Word embeddings", "RMSprop", "Early stopping", "BLEU"],
  },
  {
    slug: "income-classification",
    type: "project",
    title: "Income classification from scratch",
    kind: "Machine learning · Preprocessing experiments",
    areas: ["Machine learning", "Data analysis"],
    teaser:
      "Logistic regression and an SVM written in NumPy, run across four preprocessing pipelines to see how much data preparation moves the result.",
    overview: [
      "No scikit-learn classifiers: I wrote logistic regression and a support vector machine myself, including the losses and the optimiser.",
      "The real question was about the data. Four preprocessing pipelines, crossed with the two models, gave eight configurations to compare.",
    ],
    facts: [
      { value: "2", label: "classifiers implemented from scratch" },
      { value: "4", label: "preprocessing pipelines" },
      { value: "8", label: "configurations evaluated" },
    ],
    sections: [
      {
        bullets: [
          "Implemented logistic regression and a support vector machine from scratch in Python and NumPy.",
          "Wrote gradient-descent training, binary cross-entropy for logistic regression and hinge loss for the SVM.",
          "Added L1 and L2 regularisation to study their effect on model behaviour.",
          "Built four preprocessing pipelines: regression, mean and mode imputation for missing values, log transforms and robust scaling for numeric features, and encoding for categorical ones.",
          "Compared eight model-and-preprocessing configurations with precision, recall, F1 and confusion matrices.",
          "Analysed how preprocessing decisions changed performance and generalisation.",
        ],
      },
    ],
    stack: ["Python", "NumPy", "Pandas", "Logistic regression", "SVM", "Gradient descent", "Imputation", "Robust scaling"],
  },
  {
    slug: "multimodal-hate-speech",
    type: "project",
    title: "Multimodal hate speech detection",
    kind: "Multimodal ML · Text and image models on memes",
    areas: ["Multimodal", "NLP", "Computer vision", "Deep learning"],
    teaser: "Text models (LSTM, BERT) and image models (CNNs, ResNet50) compared on about 8,500 memes from the Hateful Memes dataset.",
    overview: ["Hateful memes are hard because the meaning sits between the picture and the caption. This project compared text-only and image-only approaches to see what each could catch."],
    facts: [{ value: "~8,500", label: "samples from the Hateful Memes dataset" }],
    sections: [
      {
        bullets: [
          "Worked with the Hateful Memes dataset of about 8,500 samples.",
          "Built text processing and LSTM text classifiers, and experimented with BERT representations.",
          "Built CNN approaches for the images and experimented with ResNet50 for feature extraction and classification.",
          "Trained the models in PyTorch on CUDA.",
          "Compared text and image approaches and explored the difficulty of combining visual and textual context.",
        ],
      },
    ],
    stack: ["Python", "PyTorch", "CUDA", "LSTM", "BERT", "CNNs", "ResNet50"],
  },
  {
    slug: "cnn-dogs-vs-cats",
    type: "project",
    title: "CNN image classifier: dogs vs. cats",
    kind: "Computer vision · Binary classification",
    areas: ["Computer vision", "Deep learning"],
    teaser: "A six-layer CNN in TensorFlow/Keras, used to study augmentation, dropout and generalisation through learning curves.",
    overview: ["A small, controlled project about why networks overfit and what helps."],
    facts: [{ value: "6", label: "layers in the network" }],
    sections: [
      {
        bullets: [
          "Implemented a six-layer convolutional network with TensorFlow and Keras for binary classification.",
          "Prepared the image data for training and validation.",
          "Applied rotation and flipping augmentation, and dropout for regularisation.",
          "Analysed training and validation behaviour with learning curves and classification metrics.",
          "Investigated how architecture and regularisation affect generalisation.",
        ],
      },
    ],
    stack: ["Python", "TensorFlow", "Keras", "CNNs", "Data augmentation", "Dropout"],
  },
  {
    slug: "flex-portal",
    type: "project",
    title: "Flex Portal",
    kind: "Full-stack · Academic management system",
    areas: ["Full-stack", "Databases"],
    teaser: "A university management app on C#, ASP.NET and SQL Server, with a 14-table relational schema and role-based access.",
    overview: ["A database-first application: the schema came first, and the app was built around keeping related academic data consistent."],
    facts: [{ value: "14", label: "interconnected tables" }],
    sections: [
      {
        bullets: [
          "Designed and built an academic management application with C#, ASP.NET and Microsoft SQL Server.",
          "Designed a relational database of 14 interconnected tables using primary, foreign and composite keys.",
          "Wrote SQL to retrieve and update information across the related tables.",
          "Implemented role-based access for different kinds of users.",
          "Connected the database to application services and user interfaces, applying design principles to keep related entities consistent.",
        ],
      },
    ],
    stack: ["C#", "ASP.NET", "Microsoft SQL Server", "SQL", "Database design", "Role-based access"],
  },
  {
    slug: "ta-ld-management",
    type: "project",
    title: "TA-LD Management System",
    kind: "Android · Task and schedule management",
    areas: ["Mobile"],
    teaser: "A Kotlin Android app for teaching assistants and lab demonstrators, with Firebase sync and Room for offline use.",
    overview: ["Built for the people I worked alongside as a lab demonstrator: one place to manage tasks and schedules, online or off."],
    sections: [
      {
        bullets: [
          "Designed and implemented an Android application in Kotlin for managing tasks and scheduling academic support work.",
          "Integrated Firebase for cloud-backed data.",
          "Used Room as a local database for on-device storage and offline functionality.",
          "Combined cloud and local data in one mobile architecture.",
        ],
      },
    ],
    stack: ["Kotlin", "Android", "Firebase", "Room"],
  },
]

export const education = [
  {
    school: "Technische Universität Dortmund",
    degree: "M.Sc. Data Science",
    period: "Apr 2026 – Sep 2028 (expected)",
    location: "NRW, Germany (Open to Relocation)",
    note: "Building stronger mathematical and statistical foundations on top of professional AI and software work.",
    areas: [
      "Statistical theory", "Statistical inference", "Probability theory", "Decision theory",
      "Statistical modelling", "Mathematical foundations of data science", "Machine learning", "R programming",
    ],
  },
  {
    school: "FAST-NUCES",
    degree: "B.Sc. Computer Science",
    period: "Sep 2021 – Jun 2025",
    location: "Islamabad, Pakistan",
    note: "Final year project: InfoMorph, multilingual AI news summarisation and video generation.",
    areas: [
      "Artificial intelligence", "Machine learning", "Deep learning", "NLP", "Computer vision",
      "Data structures & algorithms", "Object-oriented programming", "Database systems", "Software engineering",
      "Operating systems", "Computer networks", "Computer organisation & assembly", "Parallel & distributed computing",
      "Information security", "Cloud computing", "Web development", "Mobile development",
    ],
  },
]

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["Python", "SQL", "JavaScript", "C#", "Kotlin", "R"] },
  {
    group: "LLMs & agents",
    items: [
      "LangChain", "LangGraph", "LangSmith", "OpenAI API", "Ollama", "Model Context Protocol", "Tool calling",
      "Agent orchestration", "Structured outputs", "Query planning", "Human-in-the-loop", "Prompt engineering",
      "Response guardrails", "Streaming", "LLM evaluation",
    ],
  },
  {
    group: "Retrieval",
    items: ["RAG", "ChromaDB", "Sentence Transformers", "Vector databases", "Semantic search", "Hybrid retrieval", "Reranking", "Metadata filtering"],
  },
  {
    group: "NLP",
    items: ["Hugging Face Transformers", "PEGASUS", "MarianMT", "BERT", "Neural machine translation", "Seq2seq & attention", "Summarisation", "Text-to-speech", "BLEU"],
  },
  {
    group: "ML & deep learning",
    items: [
      "PyTorch", "TensorFlow", "Keras", "NumPy", "Pandas", "CUDA", "LSTM", "CNNs", "Transfer learning", "Fine-tuning",
      "Logistic regression", "SVM", "Gradient descent", "L1/L2 regularisation", "Focal loss", "PCA",
    ],
  },
  {
    group: "Computer vision",
    items: ["OpenCV", "YOLOv5", "DeepSORT", "MS-TCN", "ResNet50", "MobileNetV2", "EfficientNetB0", "Grad-CAM", "Homography", "First Order Motion Model"],
  },
  {
    group: "Data",
    items: [
      "Microsoft SQL Server", "Views & stored procedures", "Query optimisation", "Relational modelling", "Supabase",
      "Firebase", "Room", "Imputation & scaling", "Data validation", "Data visualisation", "Precision / recall / F1", "Confusion matrices",
    ],
  },
  {
    group: "Software",
    items: [
      "FastAPI", "Flask", "ASP.NET", "REST APIs", "Next.js", "React", "Async programming", "Caching",
      "Optimistic concurrency", "Android", "Web scraping",
    ],
  },
  { group: "Security", items: ["Kali Linux", "Vulnerability assessment", "Security testing", "Threat & anomaly detection"] },
  { group: "Practice", items: ["Git", "Jira", "Unit & regression testing", "Debugging", "Technical documentation", "Team coordination"] },
]

export const certifications = [
  {
    name: "AWS Academy Graduate – Cloud Data Pipeline Builder",
    issuer: "AWS Academy",
    date: "Dec 2024",
    detail: "Cloud data pipeline concepts, data collection and processing, cloud data infrastructure fundamentals.",
  },
  {
    name: "AWS Academy Graduate – Cloud Web Application Builder",
    issuer: "AWS Academy",
    date: "Dec 2024",
    detail: "Cloud web application development and architecture, deployment and infrastructure foundations.",
  },
  { name: "IELTS", issuer: "Overall band 7.5", date: "", detail: "English at C1 level." },
]

export const leadership = [
  {
    role: "Secretary",
    org: "FAST Computing Society, FAST-NUCES",
    period: "Sep 2023 – Jun 2024",
    bullets: [
      "Coordinated university-level computing events and technical workshops, managing schedules, resources and collaboration between student and academic teams.",
      "Organised workshops on hybrid chatbots and UI/UX design.",
      "Coordinated planning and execution across student organisers, volunteers and technical teams, and handled promotion and student engagement.",
      "Made presentation and promotional material with Canva and Figma.",
    ],
  },
  {
    role: "Secretary – Computing Events",
    org: "National Solutions Convention (NaSCon)",
    period: "Mar 2023",
    bullets: [
      "Directed the planning and execution of 20 computing events attended by more than 1,000 participants.",
      "Coordinated technical teams, volunteers and organisers; managed delegation, schedules, resources and logistics.",
      "Handled operational problems and resource needs across multiple simultaneous events.",
    ],
  },
]

export const languages = [
  { name: "English", level: "C1 · IELTS 7.5" },
  { name: "German", level: "A2 · learning" },
  { name: "Urdu", level: "Native" },
  { name: "Punjabi", level: "Fluent" },
]

export const featured = entries.filter((e) => e.featured).sort((a, b) => a.featured! - b.featured!)
export const listed = entries.filter((e) => !e.unlisted)
export const work = entries.filter((e) => e.type === "work")
export const getEntry = (slug: string) => entries.find((e) => e.slug === slug)
