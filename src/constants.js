import scissor from './assets/scissor.png';
import karomanage from './assets/karomanage.png';
import careerImg from './assets/careerImg.png';
import heroImg from './assets/hero.png';

export const SOCIAL_LINKS = {
    github: "https://github.com/Shivangi-Space",
    linkedin: "https://linkedin.com/in/shivangi-bangar-392586257/",
    behance: "https://www.behance.net/shivangibangar",
    email: "shivangi09b@gmail.com",
    phone: "+91-7974333580",
    location: "Indore, MP, India"
};

export const PORTFOLIO_STATS = [
    { label: "Years Sole RN Experience", value: "3" },
    { label: "Production Crashes Fixed", value: "50+" },
    { label: "Active Users Served", value: "500+" },
    { label: "Published / Production Apps", value: "5+" }
];

export const SKILLS = [
    {
        category: "Languages",
        items: [
            "TypeScript",
            "JavaScript (ES6+)",
            "Kotlin",
            "C++"
        ]
    },
    {
        category: "Mobile Development",
        items: [
            "React Native (CLI & Expo)",
            "Android SDK",
            "Jetpack Compose",
            "React Navigation",
            "Native Modules (Custom FFmpeg)",
            "Deep Linking",
            "Gradle"
        ]
    },
    {
        category: "Architecture & State",
        items: [
            "MVVM",
            "Clean Architecture",
            "Redux Toolkit",
            "Redux Persist",
            "Context API",
            "React Hooks",
            "Component Lifecycle"
        ]
    },
    {
        category: "Version Control, Testing & CI/CD",
        items: [
            "Git",
            "Jest (Unit Testing)",
            "Firebase Crashlytics",
            "Flipper",
            "Performance Profiling",
            "Jenkins",
            "Fastlane",
            "CodePush",
            "EAS & Appetize.io"
        ]
    },
    {
        category: "REST APIs, Storage & Real-Time",
        items: [
            "RESTful APIs",
            "AsyncStorage",
            "MMKV",
            "Offline Caching",
            "WebSocket",
            "Firebase FCM",
            "Firestore",
            "Firebase Auth & Cloud Storage"
        ]
    },
    {
        category: "Security & Performance",
        items: [
            "Biometric Auth",
            "JWT",
            "Certificate Pinning",
            "Secure Storage",
            "RBAC",
            "Hermes Engine",
            "FlatList Virtualization",
            "Lazy Loading",
            "16KB Page Alignment"
        ]
    },
    {
        category: "Design, DB & AI",
        items: [
            "Figma",
            "Responsive UI/UX",
            "Wireframing",
            "PostgreSQL",
            "Redis",
            "WCAG Accessibility",
            "LLM Integration",
            "RAG & Vector Embeddings",
            "Prompt Engineering",
            "Claude Code"
        ]
    }
];

export const EXPERIENCE = [
    {
        role: "Associate Software Engineer (React Native Developer)",
        company: "BlackCoffer",
        location: "Remote",
        period: "Jun 2026 – Present",
        description: [
            "Independently owned delivery of 3 mobile applications since Jun 2026 as the sole React Native developer on the team: a 10-screen expense tracker built end-to-end (frontend + backend) and delivered in 2 weeks (Play Store review); a 10-15 screen vehicle-imaging Android app with crash fixes delivered to testing in 3 weeks; and an ongoing 50+ screen cross-platform React Native app (in development).",
            "Resolved ~15 crash bugs in the cross-platform app (API data mismatches, undefined functions); restructured API-call handling, replaced custom UI with reusable components, fixed a 16KB page-size alignment issue, added WebView support, and integrated Redux persistence across 28 of 33 onboarding screens to eliminate redundant API calls on back/reload/restart.",
            "Resolved 35 crashes in the vehicle-imaging Android app via library upgrades, a 16KB alignment fix, and targeted debugging; cut app load time by 20%; built a custom native FFmpeg module to replace an unmaintained library with no available alternative.",
            "Set up a virtual iOS testing environment on a Windows laptop (no Mac available) in 8 hours — configuring an EAS account, linking it to the project, and testing builds via Appetize.io's iOS simulator — enabling personal iOS QA that caught 20-30 bugs and 10-15 build errors invisible on Android before they reached QA/production.",
            "Collaborated with cross-functional team members to gather requirements and feedback, and documented API integration and onboarding workflows for team reference."
        ]
    },
    {
        role: "Freelance React Native Developer",
        company: "Self-Employed",
        location: "Remote",
        period: "Sep 2025 – May 2026",
        description: [
            "Independently designed and built a cross-platform (iOS & Android) React Native app across 10 screens and 4 REST endpoints, integrating an LLM with RAG (chunking + vector embeddings) to parse resumes and surface job-description gaps and recommendations; cut processing time from 15–20 minutes to 2–3 minutes via caching and memoization.",
            "Added an AI-powered mock interview feature supporting 5-10 interview scenarios and up to 10 concurrent sessions, with AI-generated questions returned in 15-30 seconds; user testing surfaced a request to add a history section for tracking improvement over time."
        ]
    },
    {
        role: "React Native Developer & UI/UX Designer",
        company: "ByteBillion Technology Pvt. Ltd",
        location: "Indore, MP",
        period: "Sep 2023 – Sep 2025",
        description: [
            "Architected and shipped 2 production-grade React Native apps end-to-end — from Figma designs to store deployment — collaborating with design and backend teams to gather requirements; served 500+ users with zero critical crashes (Firebase Crashlytics).",
            "Engineered real-time data pipelines using WebSocket and Firebase FCM for live updates and instant push notifications across multi-user, multi-screen workflows; improved app load performance by 40% via Hermes Engine, FlatList virtualization, lazy loading, and AsyncStorage offline caching.",
            "Built CI/CD pipelines (Jenkins + Fastlane) with Git-based version control and Jest-based automated testing, managing app versioning and release to cut release time by ~25%."
        ]
    }
];

export const PROJECTS = [
    {
        title: "ScissorTrack – Salon Management App",
        image: scissor,
        tech: ["React Native", "Firebase", "Firebase FCM", "Cloud Firestore", "SaaS"],
        description: "Designed UI/UX and built a cross-platform SaaS app adopted by 10+ businesses for appointment scheduling; reduced manual billing by 60%.",
        badge: "LIVE ON PLAY STORE",
        github: "https://github.com/Shivangi-Space/ScissorTrackMobileApplication",
        playstore: "https://play.google.com/store/apps/details?id=com.scissortrack&pcampaignid=web_share",
        isFeatured: true
    },
    {
        title: "Karomanage – EdTech Management Platform",
        image: karomanage,
        tech: ["React Native", "Firebase", "REST APIs", "Biometric Auth", "RBAC"],
        description: "Cross-platform app for 500+ students with real-time dashboards, RBAC, offline access, and biometric auth; improved admin efficiency by 50%.",
        badge: "LIVE ON PLAY STORE",
        github: null,
        playstore: "https://play.google.com/store/apps/details?id=com.karomanage.app&pcampaignid=web_share",
        isFeatured: true
    },
    {
        title: "Meeting Flow – AI Meeting Transcript Summarizer",
        image: heroImg,
        tech: ["React Native", "TypeScript", "Zustand", "MMKV", "Groq AI API"],
        description: "Built an app converting meeting transcripts into structured summaries, action items, and follow-up emails; tested with 20 transcripts and 25 users, saving 1–2 hours of notetaking per session.",
        badge: "AI / GROQ API",
        github: "https://github.com/Shivangi-Space/MeetingFlow",
        playstore: null,
        isFeatured: true
    },
    {
        title: "AI Career Assistant & Resume Analyzer",
        image: careerImg,
        tech: ["React Native", "LLM Integration", "RAG", "Vector Embeddings", "Redis", "PostgreSQL"],
        description: "Cross-platform app integrating an LLM with RAG (chunking + vector embeddings) to parse resumes, highlight job-description gaps, and conduct AI mock interviews in 15-30s.",
        badge: "RAG & LLM PIPELINE",
        github: null,
        playstore: null,
        isFeatured: true
    }
];

export const EDUCATION = [
    {
        degree: "Master of Computer Applications (MCA)",
        institution: "Devi Ahilya Vishwavidyalaya (DAVV), Indore",
        period: "Oct 2022 – May 2024",
        highlight: "Postgraduate Degree in Computer Applications"
    },
    {
        degree: "Bachelor of Computer Applications (BCA)",
        institution: "Softvision College, DAVV, Indore",
        period: "Sep 2019 – Jun 2022",
        highlight: "Undergraduate Degree in Computer Applications"
    }
];

export const CERTIFICATIONS = [
    {
        title: "Google AI Essentials",
        issuer: "Google / Coursera",
        year: "2026",
        badge: "Verified Certification",
        description: "Specialized training in AI fundamentals, prompt engineering, and LLM applications."
    }
];