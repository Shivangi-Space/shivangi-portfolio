import scissor from './assets/scissor.png';
import karomanage from './assets/karomanage.png';
import careerImg from './assets/careerImg.png';

export const SOCIAL_LINKS = {
    github: "https://github.com/Shivangi-Space",
    linkedin: "https://linkedin.com/in/shivangi-bangar-392586257/",
    behance: "https://www.behance.net/shivangibangar",
    email: "bangarshivangi@gmail.com"
};

export const SKILLS = [
    {
        category: "Mobile",
        items: [
            "React Native",
            "Expo",
            "Android (Jetpack Compose)",
            "IOS",
            "React Navigation"
        ]
    },
    {
        category: "Languages",
        items: [
            "TypeScript",
            "JavaScript",
            "Kotlin",
            "Java",
            "C++"
        ]
    },
    {
        category: "State & Backend",
        items: [
            "Redux Toolkit",
            "Context API",
            "Firebase",
            "Postgre SQL",
            "REST API's",
            "Zustand"
        ]
    },
    {
        category: "Design Tools", 
        items: ["Figma", "Adobe XD", "UI/UX Design", "Prototyping", "Wireframing"]
    },
    {
        category: "Tools & Dev",
        items: [
            "Git",
            "Jenkins",
            "Fastlane",
            "Google Play Store",
            "Jest"
        ]
    }
];

export const EXPERIENCE = [
    {
        role: "React Native Developer",
        company: "ByteBillion Technologies Private Limited",
        location: "Indore, MP",
        period: "Sep 2023 - Sep 2025",
        description: [
            "Led development of 2 production-grade apps serving 10,000+ active users.",
            "Optimized FlatList rendering, reducing app load time by 40%.",
            "Set up CI/CD pipelines via Jenkins and Fastlane with Jest unit tests.",
            "Integrated Firebase services for real-time user experiences."
        ]
    },
    {
        role: "Freelance React Native Developer",
        company: "Bakery Management App (Freelance)",
        location: "Remote",
        period: "May 2022 - Aug 2023",
        description: [
            "Designed and developed a custom mobile application for a local bakery to manage orders, inventory, and delivery tracking.",
            "Integrated Razorpay/Stripe for seamless online payments and built an automated invoice generation system.",
            "Implemented real-time push notifications using Firebase (FCM) to alert the shop owner about new orders.",
            "Optimized the product catalog with offline caching using Redux Persist for faster browsing."
        ]
    }
]

export const PROJECTS = [
    {
        title: "Career Assistant AI App",
        image: careerImg,
        tech: [
            "React Native",
            "Kotlin",
            "Postgre SQL",
            "Redis",
            "JWT"
        ],
        description: "AI-powered career assistant delivering resume analysis, mock interviews, and personalized guidance following MVVM architecture.",
        github: null,
        playstore: null,
        isFeatured: true
    },
    {
        title: "ScissorTrack - Salon Management SaaS App",
        image: scissor,
        tech: ["React Native", "Firebase", "Cloud Firestore", "FCM"],
        description: "Full-stack SaaS platform for salon management, appointment scheduling, and automated invoice workflows.",
        github: "https://github.com/Shivangi-Space/ScissorTrackMobileApplication",
        playstore: "https://play.google.com/store/apps/details?id=com.scissortrack&pcampaignid=web_share",
    },
    {
        title: "Karomanage - Coaching Management App",
        image: karomanage,
        tech: ["React Native", "Firebase", "REST APIs", "Live Analytics"],
        description: "End-to-end digital management system for educational institutions with real-time admin dashboards.",
        github: null,
        playstore: "https://play.google.com/store/apps/details?id=com.karomanage.app&pcampaignid=web_share",
    }
]