import { Project, Skill, BioInfo } from './types';

export const DEFAULT_BIO: BioInfo = {
  name: "Mounib Khaldi",
  nameAr: "منيب خالدي",
  title: "AI Specialist & Fullstack Python Developer",
  titleAr: "أخصائي ذكاء اصطناعي ومطور بايثون متكامل",
  summary: "An enthusiastic developer dedicated to crafting modern web platforms, intelligent Telegram bots, and scalable AI integrations workflow with Python.",
  summaryAr: "مطور برمجيات شغوف مخصص لبناء منصات ويب حديثة، وبوتات تلغرام ذكية، وحلول ذكاء اصطناعي قابلة للتوسع باستخدام لغة بايثون لتسهيل حياة الأفراد والمؤسسات.",
  email: "kingmounib8@gmail.com",
  telegram: "@mounib_kh",
  github: "kingmounib8",
  avatarUrl: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&h=300&q=80"
};

export const DEFAULT_SKILLS: Skill[] = [
  {
    id: "s1",
    name: "Python (بايثون)",
    category: "Python",
    level: 95,
    iconName: "FileCode2"
  },
  {
    id: "s2",
    name: "Generative AI & LLMs (الذكاء الاصطناعي التوليدي)",
    category: "AI",
    level: 90,
    iconName: "Cpu"
  },
  {
    id: "s3",
    name: "Telegram Bot Development (بوتات تلغرام - Aiogram)",
    category: "Telegram",
    level: 93,
    iconName: "Send"
  },
  {
    id: "s4",
    name: "Web Development / React & Tailwind CSS",
    category: "Web",
    level: 88,
    iconName: "Layout"
  },
  {
    id: "s5",
    name: "API Development (FastAPI / Express)",
    category: "Python",
    level: 87,
    iconName: "Server"
  },
  {
    id: "s6",
    name: "Prompt Engineering & RAG (هندسة الأوامر)",
    category: "AI",
    level: 91,
    iconName: "Sparkles"
  },
  {
    id: "s7",
    name: "SQL & Firebase & NoSQL Databases",
    category: "Database",
    level: 82,
    iconName: "Database"
  },
  {
    id: "s8",
    name: "Automation & Scripting (الأتمتة والسكربتات)",
    category: "Python",
    level: 94,
    iconName: "Terminal"
  }
];

export const DEFAULT_PROJECTS: Project[] = [
  {
    id: "p1",
    title: "AI Telegram Copilot Bot",
    titleAr: "بوت تلغرام الذكي المتكامل بقوت جيميناي",
    description: "A super-charged Telegram bot using python-telegram-bot and the `@google/genai` library. Handles text, image analysis, custom conversational session contexts, and automatically manages premium subscribers.",
    descriptionAr: "بوت تلغرام متطور للغاية مبني بلغة بايثون ومرتبط بنماذج جيميناي. يدعم المحادثات النصية، وتحليل الصور، والاحتفاظ بسياق الجلسات، مع ميزات مخصصة لإدارة المشتركين آليا.",
    category: "Telegram",
    tags: ["Python", "Telegram Bot API", "Gemini AI", "Asyncio"],
    demoUrl: "https://t.me/mounib_ai_bot_demo",
    githubUrl: "https://github.com/kingmounib8/telegram-ai-copilot"
  },
  {
    id: "p2",
    title: "Automated Blog SEO Content Generator",
    titleAr: "توليد محتوى المدونات المتوافق مع السيو تلقائيا",
    description: "An AI-powered Python application that extracts latest updates in specific tech niches via scraping, then passes raw data to Gemini API to drafts professional blog posts, formatting them with elegant markdown and structure.",
    descriptionAr: "تطبيق بايثون ذكي يقوم بجلب وتجميع آخر التطورات التقنية من الويب برمجياً، ثم يمرر المدخلات لنماذج الذكاء الاصطناعي لصياغة منشورات مدونة متوافقة مع السيو وتنسيقها تلقائياً.",
    category: "AI",
    tags: ["Python", "BeautifulSoup", "Gemini API", "SEO Optimization"],
    demoUrl: "#",
    githubUrl: "https://github.com/kingmounib8/python-seo-generator"
  },
  {
    id: "p3",
    title: "Sleek Developer Portfolio and Hub",
    titleAr: "لوحة تحكم وبورتفوليو منيب المخصص",
    description: "A gorgeous single-page React portfolio featuring dynamic grid views, RTL and English multilingual translations, interactive canvas elements, and an administrative dashboard to manage lists and review messages.",
    descriptionAr: "معرض أعمال ويب كامل وتفاعلي مبني باستخدام رياكت، يدعم التبديل السلس بين اللغتين العربية والإنجليزية، ومزود بلوحة تحكم للمالك لإضافة المشاريع وتعديل المهارات.",
    category: "Web",
    tags: ["React", "TypeScript", "Tailwind CSS", "Local Storage", "Fullstack API"],
    demoUrl: "https://mounib.dev",
    githubUrl: "https://github.com/kingmounib8/mounib-portfolio"
  },
  {
    id: "p4",
    title: "Multi-Source Feed-to-Telegram Publisher",
    titleAr: "نظام النشر الآلي للأخبار في قنوات تلغرام",
    description: "An autonomous Telegram broadcasting service written in Python utilizing Telethon and schedules. It pulls updates from Twitter feeds, GitHub releases, and RSS feeds, and formats them perfectly into message frames for channel automation.",
    descriptionAr: "نظام نشر ذكي ومستقل في تلغرام مبرمج ببايثون (Telethon). يسحب المنشورات من مغذيات RSS المتعددة وحسابات X، ثم يعيد نشرها بجدولة متقنة في قنوات تلغرام مخصصة.",
    category: "Telegram",
    tags: ["Python", "Telethon", "RSS Scraping", "Automation"],
    demoUrl: "#",
    githubUrl: "https://github.com/kingmounib8/stream-to-telegram"
  }
];
