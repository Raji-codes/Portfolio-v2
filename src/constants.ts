import { Project, Skill, Experience, Education, PersonalInfo, Accomplishment } from './types';

export const RESUME_URL = '/assets/aistudio/Rajeswari_C_Resume_5333628c.pdf';

export const PERSONAL_INFO: PersonalInfo = {
  name: 'Rajeswari C',
  role: 'MCA Student · Aspiring Cloud & DevOps Engineer',
  bio: "MCA student moving toward a career in cloud engineering. I've built full-stack and AI-integrated applications—including an event-driven document search pipeline on AWS (S3, Lambda, SQS, Textract) provisioned with Terraform—and gained hands-on experience with Docker, CI/CD, and Linux along the way.",
  email: 'rajeswaric225@gmail.com',
  phone: '+91 8248595728',
  location: 'Chennai, TN',
  resumeUrl: RESUME_URL,
  github: 'https://github.com/Raji-codes/',
  linkedin: 'https://www.linkedin.com/in/rajeswari-c-22399924a/',
  availability: 'Open to Cloud, DevOps & Full-Stack Internships',
  heroGreeting: 'Cloud Infrastructure · DevOps · Full-Stack AI',
  heroConnective1: 'Cloud',
  heroDesignText: 'Infrastructure',
  heroConnective2: '&',
  heroDevelopText: 'DevOps',
  heroUXText: 'Engineering',
  heroViewProjectsText: 'View Projects',
  heroContactText: 'Download Resume',
  heroStartText: 'Start',
  heroScrollText: 'Scroll',
  navProjects: 'Projects',
  navSkills: 'Skills',
  navExperience: 'Credentials',
  projectsTitle: 'Featured Projects',
  projectsSubtitle: 'Cloud infrastructure, CI/CD automation, 3D spatial interfaces, and AI systems.',
  skillsTitle: 'Technical Skills',
  skillsSubtitle: 'Hands-on tooling across AWS, containers, infrastructure as code, and full-stack development.',
  experienceTitle: 'Experience',
  educationTitle: 'Education',
  footerDescription: 'MCA student in Chennai focused on cloud infrastructure, containers, CI/CD automation, and full-stack engineering.',
  softSkills: [
    'Adaptability',
    'Time Management',
    'Conflict Resolution',
    'Communication & Teamwork',
    'Leadership & Initiative',
  ],
  codePrefix: '',
  codeSuffix: '',
  theme: {
    templateId: 'terminal',
    accentColor: '#F59E0B',
    backgroundColor: '#0C0B0A',
    surfaceColor: '#151311',
    textColor: '#F3EFEA',
    mutedColor: '#9C948A',
    borderColor: 'rgba(243, 239, 234, 0.1)',
    syntaxCyan: '#2DD4BF',
    syntaxAmber: '#FB7185',
    syntaxPurple: '#C084FC',
    fontFamily: 'sans',
    heroFontSize: 3.5,
    baseFontSize: 15,
    heroAlignment: 'left',
    sectionTitleAlignment: 'left',
    cardStyle: 'minimal',
    isLight: false,
    hideCodeDecorations: false,
  },
};

export const PROJECTS: Project[] = [
  {
    id: '1',
    slug: 'collabcanvas',
    title: 'CollabCanvas',
    subtitle: 'Real-time collaborative drawing platform',
    description:
      'Multi-user collaborative whiteboard combining lag-free Firebase Firestore sync, Gemini AI geometric scene generation, and an automated Docker CI/CD pipeline.',
    problemStatement:
      'Remote engineering and design teams often struggle with high latency during concurrent diagramming, slow manual creation of repetitive geometric layouts, and manual container build steps when shipping updates.',
    solutionOverview:
      'CollabCanvas pairs real-time Firebase Firestore state synchronization with prompt-driven Gemini AI scene generation so multiple contributors can sketch together seamlessly while cutting manual drawing time. Every commit is containerized with Docker and pushed automatically to Docker Hub via GitHub Actions.',
    architectureDiagram: `flowchart TD
    subgraph Client ["Client Layer (Browser / SPA)"]
        UI["React 18 + Tailwind UI"]
        AuthCtx["Auth Context & Session Manager"]
        CanvasEngine["Retained-Mode SVG Canvas Engine"]
        CoordTransform["Coordinate Transform: Screen <-> World Space"]
        GenAIService["Gemini GenAI Service"]
    end
    subgraph Firebase ["Backend & Real-Time Sync (Google Firebase)"]
        FirebaseAuth["Firebase Authentication (Email/Password)"]
        Firestore["Cloud Firestore (Real-Time NoSQL)"]
        SecurityRules["Firestore Security Rules (RBAC & Validation)"]
    end
    subgraph GeminiAI ["AI Layer (Google Gemini)"]
        GeminiFlash["gemini-2.5-flash Model"]
    end
    subgraph CICD ["CI/CD & Infrastructure"]
        Actions["GitHub Actions Workflow"]
        Docker["Docker Container -> Docker Hub"]
    end
    UI --> AuthCtx
    AuthCtx <-->|ID Token & State| FirebaseAuth
    UI --> CanvasEngine
    CanvasEngine <--> CoordTransform
    CanvasEngine -->|Optimistic Write / Sync| Firestore
    Firestore -->|onSnapshot WebSockets Push| CanvasEngine
    Firestore --- SecurityRules
    CanvasEngine -->|Prompt & Canvas Context| GenAIService
    GenAIService <-->|Structured JSON Schema| GeminiFlash
    Actions -->|Auto Build & Push| Docker
    Docker -->|Serves Production Bundle| Client`,
    highlights: [
      'Built real-time sync with Firebase Firestore so multiple people can draw on one canvas with minimal latency',
      'Integrated Gemini AI so text prompts generate geometric scenes automatically, cutting drawing time by ~60%',
      'Built a GitHub Actions CI/CD pipeline that automatically builds and pushes Docker images to Docker Hub on every commit',
    ],
    tech: ['React', 'TypeScript', 'Firebase (Firestore, Auth)', 'Google Gemini API', 'Docker', 'GitHub Actions', 'Tailwind CSS', 'Vite'],
    techDetails: [
      {
        layer: 'Frontend & Canvas',
        tools: 'React, TypeScript, Tailwind CSS, Vite',
        rationale: 'Type-safe component state and responsive canvas rendering with fast Vite builds.',
      },
      {
        layer: 'Real-Time Sync & Auth',
        tools: 'Firebase Firestore, Firebase Auth',
        rationale: 'Low-latency multi-user synchronization and authenticated collaborative sessions.',
      },
      {
        layer: 'AI Scene Generation',
        tools: 'Google Gemini API',
        rationale: 'Converts natural-language prompts into structured geometric scenes automatically.',
      },
      {
        layer: 'DevOps & CI/CD',
        tools: 'Docker, GitHub Actions',
        rationale: 'Automated container builds and pushes to Docker Hub on every commit.',
      },
    ],
    screenshots: [
      {
        url: '/src/assets/images/project_collab_canvas_1797427278958.jpg',
        label: 'Collaborative Canvas & CI/CD Overview',
        caption: 'Multi-user collaborative whiteboard with Gemini AI scene generation and automated Docker build pipeline.',
      },
    ],
    link:'https://drive.google.com/file/d/1uDKbUW5n0bwuS7ETzPgwuRF3lY9zrHDu/view?usp=drive_link',
    github: 'https://github.com/Raji-codes/CollabCanvas',
    image: '/src/assets/images/project_collab_canvas_1797427278958.jpg',
    order: 1,
  },
  {
    id: '2',
    slug: 'archivex',
    title: 'ArchiveX',
    subtitle: 'Document search and archival system for eliminating dark data',
    description:
      'Event-driven AWS document OCR, archival, and millisecond client-side search pipeline provisioned end-to-end with Terraform.',
    problemStatement:
      'Organizations accumulate vast amounts of scanned PDFs and image documents ("dark data") whose contents cannot be searched or indexed reliably. Running OCR synchronously blocks web requests, and provisioning cloud queues, buckets, and permissions manually leads to configuration drift.',
    solutionOverview:
      'ArchiveX implements an asynchronous, event-driven AWS pipeline: S3 uploads trigger SQS messages processed by Lambda and AWS Textract to extract text, tables, and form fields, with a dead-letter queue isolating failed jobs. Processed files are archived in S3 and retrieved securely via time-limited presigned URLs while the React client runs an in-memory search index for millisecond highlighted matches. The entire 20-resource stack is provisioned reproducibly using Terraform.',
    architectureDiagram: `flowchart TD
    subgraph Client ["Client Layer (Browser)"]
        UI["React Frontend UI\\n(Tailwind CSS + In-Memory Search Index)"]
    end
    subgraph Server ["Backend Gateway (Node.js & Express)"]
        API["REST API Controller\\n(/api/files, /api/sqs, /api/lambda)"]
        SDK["AWS SDK v3 Client Pool\\n(S3, SQS, Lambda, Textract)"]
        Presigner["AWS S3 Request Presigner\\n(Temporary Secure URLs)"]
    end
    subgraph AWS ["Amazon Web Services (Terraform IaC - 20 Resources)"]
        S3[("Amazon S3 Bucket\\n(Encrypted Cloud Storage)")]
        SQS["Amazon SQS Queue\\n(Ingestion Queue + DLQ)"]
        Lambda["AWS Lambda Function\\n(Serverless OCR Worker)"]
        Textract["AWS Textract AI/ML\\n(DetectDocumentText & AnalyzeDocument)"]
        IAM["AWS IAM Policies\\n(Least Privilege Access)"]
    end
    UI -->|"1. Multipart Upload"| API
    API -->|"2. Authenticate & Route"| SDK
    SDK -->|"3. Validate Role"| IAM
    SDK -->|"4. PutObjectCommand"| S3
    S3 -.->|"5. ObjectCreated Event"| SQS
    SQS -->|"6. Event Batch"| Lambda
    Lambda -->|"7. Async Optical OCR"| Textract
    Textract -->|"8. Extracted Text & Tables"| Lambda
    Presigner -->|"9. Presigned URL"| UI
    UI -.->|"10. Direct Secure Retrieval"| S3`,
    highlights: [
      'Built an event-driven pipeline where S3 uploads trigger SQS messages processed asynchronously by Lambda and AWS Textract, with a dead-letter queue for failed files',
      'Built an in-memory search index in React over extracted text, tables, and form fields returning highlighted matches in milliseconds',
      'Archived processed files in S3 and served them via presigned URLs for secure, time-limited retrieval',
      'Provisioned the full AWS stack (S3, SQS, Lambda, IAM — 20 resources) as code with Terraform in one command',
    ],
    tech: ['TypeScript', 'Node.js', 'Express', 'React', 'AWS S3', 'Textract', 'Lambda', 'SQS', 'IAM', 'Terraform'],
    techDetails: [
      {
        layer: 'Cloud & Event Pipeline',
        tools: 'AWS S3, SQS (with DLQ), Lambda, Textract, IAM',
        rationale: 'Decoupled asynchronous OCR processing for text, tables, and form fields plus presigned S3 retrieval.',
      },
      {
        layer: 'Infrastructure as Code',
        tools: 'Terraform',
        rationale: 'Provisions all 20 AWS resources (buckets, queues, functions, IAM roles) reproducibly in one command.',
      },
      {
        layer: 'Client Search & API',
        tools: 'React, TypeScript, Node.js, Express',
        rationale: 'In-memory search index delivers millisecond highlighted search results across archived documents.',
      },
    ],
    screenshots: [
      {
        url: '/src/assets/images/project_archive_x_1797427279896.jpg',
        label: 'AWS Event Pipeline & Search Architecture',
        caption: 'Event-driven S3 -> SQS -> Lambda -> AWS Textract OCR pipeline provisioned via Terraform.',
      },
    ],
    github: 'https://github.com/Raji-codes/ArchiveX-Vault',
    image: '/src/assets/images/project_archive_x_1797427279896.jpg',
    order: 2,
  },
  {
    id: '3',
    slug: 'uniguide',
    title: 'UniGuide',
    subtitle: 'Offline-First RAG College Knowledge Assistant',
    description:
      'Privacy-first academic Retrieval-Augmented Generation workspace indexing PDFs into ChromaDB with streaming Ollama (Gemma) citations and automated deadline alerts.',
    problemStatement:
      'Academic handbooks, circulars, timetables, and placement notices live across scattered PDFs, making it difficult for students and faculty to verify rules quickly or track deadlines without uploading institutional files to external cloud APIs.',
    solutionOverview:
      'UniGuide embeds uploaded PDFs directly into a local ChromaDB vector store and serves citation-backed answers offline using Ollama (Gemma) via FastAPI and React 19, paired with automated daily 2-day deadline email reminders powered by Supabase Postgres, pg_cron, and a Deno SMTPS Edge Function.',
    architectureDiagram: `flowchart LR
    subgraph Local ["Local Machine (Offline-First RAG & Docs)"]
        UI["React 19 + Vite\\n(:3000)"]
        API["FastAPI + Uvicorn\\n(:8000)"]
        PDF["Hybrid Extractor\\n(PyMuPDF + pypdf + Gemma OCR)"]
        OL["Ollama Local Runtime\\n(gemma4 + nomic-embed-text)"]
        DB[("ChromaDB Vector Store\\n(Local Disk)")]
        UI -->|"SSE /chat & /ingest"| API
        API --> PDF
        PDF -->|Scanned Pages| OL
        API -->|Embeddings & Streaming| OL
        API <-->|Vector Retrieval| DB
    end
    subgraph Cloud ["Supabase Cloud (Auth & Daily Alerts)"]
        AUTH["Supabase Auth\\n(Email / Google OAuth)"]
        PG[("Postgres: deadline_reminders\\n(RLS Policies)")]
        CRON["pg_cron Daily Job\\n(08:00 AM IST)"]
        EF["Deno Edge Function\\n(TLS SMTP Mailer)"]
        MAIL["Student / Faculty Inbox"]
        UI -->|JWT Session| AUTH
        UI -->|Sync Deadlines| PG
        CRON -->|Invoke| EF
        PG -->|Query Due <= 2 Days| EF
        EF -->|SMTPS| MAIL
    end`,
    highlights: [
      'Indexed institutional handbooks, circulars, and timetables into a local ChromaDB vector database for offline RAG retrieval',
      'Built streaming grounded answers with inline source citations powered by Ollama (Gemma) and FastAPI',
      'Automated daily 2-day deadline reminder emails using Supabase Postgres, pg_cron, and a Deno SMTPS Edge Function',
    ],
    tech: ['React 19', 'TypeScript', 'FastAPI', 'Ollama (Gemma)', 'ChromaDB', 'Supabase Postgres', 'Tailwind CSS'],
    techDetails: [
      {
        layer: 'Offline RAG & LLM',
        tools: 'Ollama (Gemma), ChromaDB, FastAPI',
        rationale: 'Keeps academic documents local while delivering streaming, citation-grounded answers.',
      },
      {
        layer: 'Frontend Workspace',
        tools: 'React 19, TypeScript, pdfjs-dist, Tailwind CSS',
        rationale: 'Interactive document upload, PDF preview, and real-time conversational Q&A.',
      },
      {
        layer: 'Scheduled Notifications',
        tools: 'Supabase Postgres, pg_cron, Deno SMTPS Edge Function',
        rationale: 'Reliably triggers daily deadline reminder alerts two days ahead of scheduled dates.',
      },
    ],
    screenshots: [
      {
        url: '/src/assets/images/project_uniguide_1797428558502.jpg',
        label: 'Offline RAG Pipeline & Knowledge Graph',
        caption: 'PDF ingestion into ChromaDB with local Gemma inference and citation-grounded academic search.',
      },
    ],
    link:'https://drive.google.com/file/d/1wbZsCToF_nJEbRYSjZoMmJqsF0Z2J1OX/view?usp=sharing',
    github: 'https://github.com/Raji-codes/UniGuide',
    image: '/src/assets/images/project_uniguide_1797428558502.jpg',
    order: 3,
  },
  {
    id: '4',
    slug: 'datasage',
    title: 'DataSage',
    subtitle: 'Autonomous Data Scientist',
    description:
      'Multi-stage autonomous analytics workflow (Profiler, Theorist, Statistician, Council) transforming raw datasets into statistical insights and natural-language answers.',
    problemStatement:
      'Exploratory data analysis requires writing repetitive profiling scripts, formulating statistical hypotheses, choosing valid tests, and synthesizing results for stakeholders—creating friction between raw tabular datasets and actionable decisions.',
    solutionOverview:
      'DataSage orchestrates a four-stage autonomous pipeline—Profiler, Theorist, Statistician, and Council—using the Google Gemini SDK and Recharts. Raw datasets are profiled automatically, hypotheses are tested statistically, interactive charts are rendered, and users can ask natural-language follow-up questions in the Council chat interface backed by prior analysis summaries.',
    architectureDiagram: `flowchart TD
    subgraph UI ["Frontend Presentation Layer (React 19 + Tailwind CSS)"]
        UploadView["Dataset Ingestion\\n(CSV / JSON / Samples)"]
        DashView["Autonomous Scientist Dashboard"]
        Charts["Visualization Engine (Recharts)"]
        Council["Council Conversational Chat"]
    end
    subgraph Security ["Security & Privacy Layer"]
        PIIShield["Privacy Shield\\n(Regex PII De-identification)"]
        CryptoEngine["Web Crypto Core\\n(PBKDF2 SHA-256 + AES-GCM)"]
    end
    subgraph Pipeline ["Multi-Stage Analytical Pipeline"]
        Profiler["1. Dataset Profiler\\n(Schema, Missing Values, Anomalies)"]
        Theorist["2. Theorist\\n(Hypothesis Generation)"]
        Statistician["3. Statistician\\n(Correlations, P-Values, Chart Specs)"]
        Verdict["4. Synthesis & Natural-Language Q&A"]
    end
    subgraph AI ["AI Reasoning Core"]
        GeminiSDK["Google Gemini SDK\\n(@google/genai)"]
    end
    UploadView --> PIIShield
    PIIShield -->|Sanitized Sample| Profiler
    Profiler <--> GeminiSDK
    Profiler --> Theorist
    Theorist <--> GeminiSDK
    Theorist --> Statistician
    Statistician <--> GeminiSDK
    Statistician --> Verdict
    Verdict --> DashView
    DashView --> Charts
    DashView --> Council
    Council <--> GeminiSDK
    DashView --> CryptoEngine`,
    highlights: [
      'Designed a multi-stage workflow (Profiler, Theorist, Statistician, Council) turning raw datasets into structured insights automatically',
      'Used the Google Gemini SDK to generate hypotheses, run statistical tests, and support natural-language querying',
      'Built the "Council" conversational interface for exploring deeper follow-up questions over prior analysis summaries',
    ],
    tech: ['React 19', 'TypeScript', 'Tailwind CSS', 'Google Gemini SDK', 'Recharts'],
    techDetails: [
      {
        layer: 'Multi-Agent Analytics Pipeline',
        tools: 'Google Gemini SDK (Profiler, Theorist, Statistician, Council)',
        rationale: 'Automates dataset profiling, hypothesis generation, statistical validation, and conversational drill-down.',
      },
      {
        layer: 'Interactive Visualization',
        tools: 'React 19, TypeScript, Recharts, Tailwind CSS',
        rationale: 'Renders responsive charts and clean analytical workflows directly in the browser.',
      },
    ],
    screenshots: [
      {
        url: '/src/assets/images/project_data_sage_1797427281087.jpg',
        label: 'Autonomous Analytics Workflow',
        caption: 'Profiler, Theorist, Statistician, and Council interface pairing statistical charts with natural-language Q&A.',
      },
    ],
    link:'https://drive.google.com/file/d/1a8RVnN6lGsm0hVan0EhnWccVYUeBaa83/view?usp=drive_link',
    github: 'https://github.com/Raji-codes/DataSage',
    image: '/src/assets/images/project_data_sage_1797427281087.jpg',
    order: 4,
  },
  {
    id: '5',
    slug: 'electroflow',
    title: 'ElectroFlow',
    subtitle: 'Smart Warehouse Management System',
    description:
      '3D digital twin warehouse platform using Three.js spatial visualization, Gemini vision floor-plan parsing, and a grounded AI logistics assistant.',
    problemStatement:
      'Traditional warehouse dashboards rely on flat spreadsheets that hide spatial bottlenecks, zone capacity issues, and floor layout changes. Translating 2D architectural floor plans into interactive 3D inventory maps is typically time-consuming and manual.',
    solutionOverview:
      'ElectroFlow builds a real-time 3D digital twin of the warehouse in Three.js showing live inventory and zone health over WebSockets and SQLite. Gemini vision models automatically parse 2D floor plans into matching 3D layouts, while an AI logistics assistant powered by Gemini 3.1 Pro and Google Search delivers context-aware reordering suggestions.',
    architectureDiagram: `flowchart TB
    subgraph ClientLayer ["Frontend & 3D Layer (React + TypeScript)"]
        UI["Warehouse Dashboard & Analytics"]
        Twin3D["3D Warehouse Digital Twin\\n(Three.js + R3F)"]
        AIChat["AI Logistics Co-Pilot"]
    end
    subgraph CommLayer ["Realtime & API Transport"]
        HTTP["REST API Client"]
        WSClient["WebSocket Client"]
    end
    subgraph ServerLayer ["Backend Server (Node.js + Express)"]
        Router["Express API Router"]
        WSServer["WebSocket Server (ws)"]
        DB[("SQLite Database\\n(Inventory, Orders, Zones)")]
    end
    subgraph AIEngine ["AI & Intelligence Layer (Google Gemini)"]
        GeminiFlash["Gemini 3.1 Pro & Flash\\n(Reordering Assistant)"]
        GeminiMulti["Gemini Vision\\n(2D Floor Plan -> 3D Layout)"]
        GoogleSearch["Google Search Grounding"]
    end
    UI --> HTTP
    AIChat --> HTTP
    WSClient <--> WSServer
    HTTP --> Router
    Router --> DB
    Router -->|Broadcast Changes| WSServer
    AIChat --> GeminiFlash
    GeminiFlash --> GoogleSearch
    Router -->|2D Floor Plans| GeminiMulti
    GeminiMulti -->|Structured 3D Zones| Twin3D`,
    highlights: [
      'Built a 3D digital twin of a warehouse using Three.js displaying live inventory levels and zone health',
      'Used Gemini vision models to convert 2D warehouse floor plans into matching 3D spatial layouts',
      'Built an AI logistics assistant (Gemini 3.1 Pro + Google Search) providing context-aware reordering suggestions',
    ],
    tech: ['React', 'TypeScript', 'Gemini 3.1 Pro & Flash APIs', 'Three.js', 'Tailwind CSS', 'SQLite', 'WebSockets'],
    techDetails: [
      {
        layer: '3D Spatial Interface',
        tools: 'Three.js, React, TypeScript, Tailwind CSS',
        rationale: 'Interactive 3D warehouse digital twin visualizing racks, inventory stock, and zone health.',
      },
      {
        layer: 'Multimodal & Grounded AI',
        tools: 'Gemini 3.1 Pro & Flash APIs, Google Search Grounding',
        rationale: 'Parses 2D floor plans into 3D layouts and provides real-time grounded reordering guidance.',
      },
      {
        layer: 'Realtime Data Layer',
        tools: 'SQLite, WebSockets',
        rationale: 'Streams live stock updates and persists inventory records reliably.',
      },
    ],
    screenshots: [
      {
        url: '/src/assets/images/project_electro_flow_1797427279520.jpg',
        label: '3D Warehouse Digital Twin',
        caption: 'Three.js spatial warehouse model generated from 2D floor plans with live zone health indicators.',
      },
    ],
    link:'https://drive.google.com/file/d/1993Bm8PCPNenwq_j7c7AJaBleHN7DaA-/view?usp=drive_link',
    github: 'https://github.com/Raji-codes/ElectroFlow',
    image: '/src/assets/images/project_electro_flow_1797427279520.jpg',
    order: 5,
  },
  {
    id: '6',
    slug: 'ciphertext',
    title: 'CipherText',
    subtitle: 'End-to-End Encrypted Real-Time Chat Platform',
    description:
      'Scalable E2EE real-time chat system using browser Web Crypto API (RSA + AES-GCM) over FastAPI WebSockets, JWT auth, and PostgreSQL persistence.',
    problemStatement:
      'Standard real-time messaging platforms frequently store plaintext messages on the server or expose message payloads in transit, creating security risks for sensitive team conversations.',
    solutionOverview:
      'CipherText performs client-side end-to-end encryption using the Web Crypto API (RSA key exchange and AES-GCM payload encryption) so only encrypted ciphertext travels over FastAPI WebSockets and persists in PostgreSQL.',
    architectureDiagram: `flowchart LR
    subgraph ClientA ["Sender Browser (React + Web Crypto)"]
        UIA["Chat UI & Room Session"]
        CryptoA["Web Crypto API\\n(RSA Key Exchange + AES-GCM Encrypt)"]
        UIA -->|Plaintext| CryptoA
    end
    subgraph Backend ["FastAPI & Express Relay"]
        JWT["JWT Auth & Room Guard"]
        WS["FastAPI WebSocket Relay\\n(Ciphertext Only)"]
        PG[("PostgreSQL\\n(Encrypted Message History)")]
        JWT --> WS
        WS <--> PG
    end
    subgraph ClientB ["Recipient Browser (React + Web Crypto)"]
        CryptoB["Web Crypto API\\n(AES-GCM Decrypt with Session Key)"]
        UIB["Live Chat Thread"]
        CryptoB -->|Plaintext| UIB
    end
    CryptoA -->|"Encrypted Payload (WSS)"| WS
    WS -->|"Encrypted Broadcast (WSS)"| CryptoB`,
    highlights: [
      'Implemented client-side end-to-end encryption using the browser Web Crypto API (RSA key exchange + AES-GCM)',
      'Built low-latency WebSocket messaging relay with FastAPI and JWT-authenticated user sessions',
      'Deployed live frontend to Vercel backed by PostgreSQL conversation persistence',
    ],
    tech: ['React 19', 'TypeScript', 'FastAPI', 'WebSockets', 'PostgreSQL', 'Web Crypto API', 'Express'],
    techDetails: [
      {
        layer: 'Client Encryption',
        tools: 'Web Crypto API (RSA, AES-GCM), React 19, TypeScript',
        rationale: 'Generates keypairs and encrypts messages in-browser before transmission.',
      },
      {
        layer: 'Realtime Relay & Storage',
        tools: 'FastAPI, WebSockets, PostgreSQL, JWT',
        rationale: 'Manages authenticated rooms, live message broadcasting, and encrypted storage.',
      },
    ],
    screenshots: [
      {
        url: '/src/assets/images/project_ciphertext_1797428559811.jpg',
        label: 'E2EE Key Exchange & WebSocket Architecture',
        caption: 'Browser RSA/AES-GCM encryption paired with FastAPI WebSocket relay.',
      },
    ],
    link: 'https://ciphertextfrontend.vercel.app',
    github: 'https://github.com/Raji-codes/CipherText',
    image: '/src/assets/images/project_ciphertext_1797428559811.jpg',
    order: 6,
  },
  {
    id: '7',
    slug: 'livelingo',
    title: 'LiveLingo',
    subtitle: 'Real-Time Speech Translation & Live Subtitles',
    description:
      'Low-latency live audio subtitle and multilingual translation app combining Web Audio spectrum tracking, Hugging Face Transformers, and the Google Gemini API.',
    problemStatement:
      'Multilingual lectures, demos, and conversations create comprehension friction when listeners need real-time speaker tracking and instant translated captions directly in the browser.',
    solutionOverview:
      'LiveLingo captures microphone audio with real-time volume visualization and combines Hugging Face Transformers with the Google Gemini API to stream live multilingual subtitles across supported languages.',
    architectureDiagram: `flowchart LR
    subgraph Input ["Browser Audio Capture"]
        Mic["Microphone Input\\n(Web Audio API)"]
        Meter["Acoustic Spectrum Visualizer"]
        Mic --> Meter
    end
    subgraph Processing ["Hybrid Speech & Translation"]
        HF["Hugging Face Transformers\\n(In-Browser ASR Pipeline)"]
        Gemini["Google Gemini API\\n(Context-Aware Translation)"]
        HF -->|Transcript Segments| Gemini
    end
    subgraph Output ["Live Subtitle Stream"]
        Speakers["Speaker Tagging & Language Map"]
        Subtitles["Real-Time Multilingual Subtitles UI"]
        Speakers --> Subtitles
    end
    Mic -->|Audio Frames| HF
    Gemini -->|Translated Text| Speakers`,
    highlights: [
      'Built live audio capture and real-time acoustic spectrum visualizer in React and TypeScript',
      'Integrated Hugging Face Transformers and Google Gemini API for multi-language live subtitle generation',
      'Structured speaker-tagged subtitle streams for smooth real-time reading across languages',
    ],
    tech: ['React 19', 'TypeScript', 'Google Gemini API', 'Hugging Face Transformers', 'Web Audio API', 'Vite'],
    techDetails: [
      {
        layer: 'Speech & Translation AI',
        tools: 'Google Gemini API, Hugging Face Transformers',
        rationale: 'Combines on-device transformer pipelines with Gemini translation for multilingual subtitles.',
      },
      {
        layer: 'Audio UI & Visualization',
        tools: 'React 19, TypeScript, Web Audio API, Vite',
        rationale: 'Renders live microphone level bars and speaker-segmented subtitle feeds.',
      },
    ],
    screenshots: [
      {
        url: '/src/assets/images/project_livelingo_1797428560986.jpg',
        label: 'Live Audio & Translation Stream',
        caption: 'Real-time acoustic waveform analysis paired with multilingual subtitle feeds.',
      },
    ],
    link: 'https://ai.studio/apps/drive/1kgXOKbtCt_-xic-rkitCGn3ZS-045ClA',
    github: 'https://github.com/Raji-codes/LiveLingo',
    image: '/src/assets/images/project_livelingo_1797428560986.jpg',
    order: 7,
  },
  {
    id: '8',
    slug: 'finwise',
    title: 'FinWise',
    subtitle: 'AI-Powered Smart Budget & Expense Tracker',
    description:
      'Personal finance and budget tracking dashboard featuring interactive Recharts analytics, category limits, and Gemini AI spending insights.',
    problemStatement:
      'Static expense logs make it difficult to spot category budget overruns early or translate transaction history into practical savings adjustments.',
    solutionOverview:
      'FinWise provides an interactive transaction ledger, budget manager, and Recharts cashflow dashboard paired with a Gemini AI insights panel that summarizes spending patterns and flags budget risks.',
    architectureDiagram: `flowchart TD
    subgraph Client ["React 19 Finance Client"]
        Ledger["Transaction Ledger\\n(Income & Expenses)"]
        Budgets["Category Budget Manager"]
        Store[("Browser LocalStorage\\n(Persistent User Data)")]
        Charts["Recharts Analytics\\n(Cashflow & Allocation)"]
    end
    subgraph AI ["AI Financial Insights"]
        Summary["Spending Pattern Aggregator"]
        Gemini["Google Gemini API\\n(Budget Anomaly & Savings Insights)"]
        Panel["AI Insights Panel"]
    end
    Ledger --> Store
    Budgets --> Store
    Store --> Charts
    Store --> Summary
    Summary --> Gemini
    Gemini --> Panel`,
    highlights: [
      'Built interactive income, expense, and category budget tracking views with persistent browser storage',
      'Visualized spending breakdowns and cashflow trends using Recharts',
      'Integrated Gemini AI insights panel to surface tailored budgeting observations from transaction history',
    ],
    tech: ['React 19', 'TypeScript', 'Google Gemini API', 'Recharts', 'Vite'],
    techDetails: [
      {
        layer: 'Analytics & Visualizations',
        tools: 'React 19, TypeScript, Recharts',
        rationale: 'Interactive cashflow charts and responsive budget progress tracking.',
      },
      {
        layer: 'AI Insights Engine',
        tools: 'Google Gemini API',
        rationale: 'Evaluates categorized spending data to generate actionable budgeting insights.',
      },
    ],
    screenshots: [
      {
        url: '/src/assets/images/project_finwise_1797428560733.jpg',
        label: 'Budget Analytics & AI Insights Overview',
        caption: 'Category budget tracking and cashflow visualizations powered by Gemini AI.',
      },
    ],
    github: 'https://github.com/Raji-codes/FinWise',
    image: '/src/assets/images/project_finwise_1797428560733.jpg',
    order: 8,
  },
];

export const SKILLS: Skill[] = [
  // Cloud & DevOps
  { name: 'AWS (S3, Lambda, SQS, Textract, IAM)', category: 'Cloud', level: 4 },
  { name: 'EC2 / VPC / CloudWatch', category: 'Cloud', level: 3 },
  { name: 'Docker', category: 'Cloud', level: 4 },
  { name: 'GitHub Actions (CI/CD)', category: 'Cloud', level: 4 },
  { name: 'Terraform (IaC)', category: 'Cloud', level: 4 },
  { name: 'Linux (CLI & Permissions)', category: 'Cloud', level: 4 },
  // Programming Languages
  { name: 'Python', category: 'Language', level: 4 },
  { name: 'Java', category: 'Language', level: 3 },
  { name: 'JavaScript', category: 'Language', level: 4 },
  { name: 'TypeScript', category: 'Language', level: 4 },
  // Web Development
  { name: 'React', category: 'Frontend', level: 4 },
  { name: 'HTML / CSS', category: 'Frontend', level: 4 },
  { name: 'Tailwind CSS', category: 'Frontend', level: 4 },
  { name: 'Node.js', category: 'Backend', level: 4 },
  { name: 'Express.js', category: 'Backend', level: 4 },
  // Databases
  { name: 'MySQL', category: 'Database', level: 4 },
  { name: 'MongoDB', category: 'Database', level: 4 },
  { name: 'SQLite', category: 'Database', level: 4 },
  // AI/ML Technologies
  { name: 'Google Gemini API', category: 'AI/ML', level: 4 },
  { name: 'scikit-learn', category: 'AI/ML', level: 3 },
  // Data Analysis
  { name: 'NumPy', category: 'Data', level: 4 },
  { name: 'Pandas', category: 'Data', level: 4 },
  // Tools & Deployment
  { name: 'Git', category: 'Tools', level: 4 },
  { name: 'Firebase Hosting', category: 'Tools', level: 4 },
  { name: 'Vite', category: 'Tools', level: 4 },
  { name: 'Visual Studio Code', category: 'Tools', level: 4 },
];

export const EXPERIENCES: Experience[] = [];

export const EDUCATION: Education[] = [
  {
    school: 'DG Vaishnav College',
    degree: 'Master of Computer Applications (MCA)',
    period: '2025 – 2027',
    details: 'Focus on Cloud Computing, Distributed Systems, and Full-Stack Engineering',
  },
  {
    school: 'Shri Krishnaswamy College for Women',
    degree: 'Bachelor of Science, Computer Science (B.Sc. CS)',
    period: '2022 – 2025',
    details: 'Foundation in Software Engineering, Data Structures, and Artificial Intelligence',
  },
];

export const ACCOMPLISHMENTS: Accomplishment[] = [
  {
    title: "Hackathon Participant — Techkora'26 & Forgex'2026; Buildathon Participant",
    organization: 'MIT Anna University · CEG Anna University · Stella Maris College',
    year: '2026',
    category: 'Hackathons',
  },
  {
    title: 'Data Analytics Credential (Power BI, SQL, Python)',
    organization: 'Futuro Focus',
    year: '2025',
    category: 'Certification',
  },
  {
    title: 'Chaired & led 3 Rotaract projects; Organizer, District Rotaract Conference — Checkmate',
    organization: 'Rotaract',
    year: '2025',
    category: 'Leadership',
  },
  {
    title: "Pillar of Support Award (Rotaract SKCW) & Winner, Connectopedia — Srrishti '23",
    organization: 'SKCW',
    year: '2023',
    category: 'Award',
  },
];
