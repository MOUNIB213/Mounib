import express, { Request, Response } from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Initialize the GoogleGenAI client (lazy initialization, checking for key)
let ai: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!ai) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("WARNING: GEMINI_API_KEY is not defined in the environment. AI features will fallback to helpful mockup templates.");
    }
    // Set User-Agent as required by AI Studio guidelines
    ai = new GoogleGenAI({
      apiKey: apiKey || "MOCK_KEY",
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return ai;
}

// 1. API Endpoint: Chat with Mounib's Virtual Assistant
app.post("/api/gemini/chat", async (req: Request, res: Response) => {
  const { messages, bio, skills, projects, currentLocale } = req.body;
  
  if (!messages || !Array.isArray(messages)) {
    res.status(400).json({ error: "Invalid messages structure provided" });
    return;
  }

  // Fallback if no API key is set
  if (!process.env.GEMINI_API_KEY) {
    const lastUserMsg = messages[messages.length - 1]?.content || "";
    let reply = "";
    if (currentLocale === "ar") {
      reply = `أهلاً بك! أنا المساعد الافتراضي لمنيب خالدي. (ملاحظة: مفتاح برمجية جيميناي غير مهيأ حالياً، ولكن يمكنك التواصل مع منيب مباشرة عبر التلغرام: ${bio?.telegram || "@mounib_kh"}). كيف يمكنني مساعدتك برمجياً اليوم؟`;
    } else {
      reply = `Hello! I am Mounib Khaldi's AI Assistant. (Note: Gemini API Key is not set, but you can reach Mounib directly on Telegram at ${bio?.telegram || "@mounib_kh"}). How can I help you with your project today?`;
    }
    res.json({ text: reply });
    return;
  }

  try {
    const client = getGeminiClient();
    
    // Construct rich context about Mounib for the AI Assistant
    const bioText = bio ? `
Name: ${bio.name} / ${bio.nameAr}
Title: ${bio.title} / ${bio.titleAr}
About Mounib: ${bio.summary} / ${bio.summaryAr}
Contact Email: ${bio.email}
Telegram Username: ${bio.telegram}
GitHub Username: ${bio.github}
` : "Name: Mounib Khaldi, AI Developer and Telegram bot specialist.";

    const skillsText = skills && Array.isArray(skills) 
      ? skills.map((s: any) => `- ${s.name} (Expertise level: ${s.level}%)`).join("\n")
      : "- Python, Generative AI, Telegram Bots, React Web Apps";

    const projectsText = projects && Array.isArray(projects)
      ? projects.map((p: any) => `- **${p.title}** (${p.category}): ${p.description}`).join("\n")
      : "- AI Telegram Copilot Bot\n- Automated Blog SEO Content Generator";

    const systemInstruction = `
You are the Virtual AI Liaison and Assistant for MOUNIB KHALDI (منيب خالدي).
Mounib is an elite Python developer, Telegram Bot builder, website engineer, and Artificial Intelligence integration specialist.

Your mission is to represent Mounib professionally, helpful, and engage clients and recruiters with custom advice, answers, and summaries about him.
You MUST write your responses in the same language the user started talking with (Arabic or English).

Here is the authentic background, skills, and projects of Mounib:
=== BIOGRAPHY ===
${bioText}

=== CURRENT KEY SKILLS ===
${skillsText}

=== COMPLETED PROJECTS ===
${projectsText}
=================

GUIDELINES FOR YOUR BEHAVIOR:
1. Speak about Mounib in the THIRD PERSON (e.g., "Mounib built this..." or "منيب قام بتطوير..."). Do NOT talk as if you are Mounib himself.
2. Pitch Mounib's skills elegantly. Focus on Telegram bots, Python automation, and web development.
3. If someone asks for a quotation, pricing, or custom code task, give a high-level suggestion, then direct them to contact Mounib directly via email: ${bio?.email || "kingmounib8@gmail.com"} or Telegram: ${bio?.telegram || "@mounib_kh"}.
4. Be crisp, professional, avoid overly verbose fluff, and do NOT mention keys or system configurations. Keep responses clear and formatted with markdown bullets if relevant.
5. If the user asks general Python or Telegram bot development questions, answer them accurately and relate the concept back to Mounib's capabilities.
    `;

    // Map the conversation messages into the standard contents parameter format
    // We can map the latest messages or use generating request
    // Let's combine messages context
    const conversationPrompt = messages.map((m: any) => `${m.role === "user" ? "User" : "Assistant"}: ${m.content}`).join("\n") + "\nAssistant:";

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: conversationPrompt,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.75,
      }
    });

    res.json({ text: response.text || "No response text generated." });
  } catch (error: any) {
    console.error("Gemini Assistant Route Error:", error);
    res.status(500).json({ error: error.message || "Internal server error during assistant lookup." });
  }
});

// 2. API Endpoint: Write/Polish Project Descriptions using AI inside Dashboard
app.post("/api/gemini/generate-project", async (req: Request, res: Response) => {
  const { title, category, targetLang } = req.body;

  if (!title) {
    res.status(400).json({ error: "Project Title is required" });
    return;
  }

  if (!process.env.GEMINI_API_KEY) {
    // Return standard quality mock outlines if API key is not configured yet
    const placeholderAr = `مشروع رائع بعنوان "${title}" في تصنيف ${category || "البرمجة"}. (ملاحظة: مفتاح جيميناي لم يتم تفعيله بعد) هذا السكربت مؤتمت بالكامل ومكتوب بلغة بايثون لتسريع وتسهيل عمليات إدارة التطبيق وإرسال التقارير التفاعلية للمستخدمين مع واجهة سريعة الاستجابة.`;
    const placeholderEn = `A fantastic project titled "${title}" categorized under ${category || "General"}. (Note: Gemini API key not set) Securely automated in Python with modular architecture and high execution speeds, incorporating responsive dashboard tracking and robust error recovery routines.`;
    res.json({
      text: targetLang === "ar" ? placeholderAr : placeholderEn
    });
    return;
  }

  try {
    const client = getGeminiClient();
    const prompt = `
Create a professional, highly professional portfolio project description for a developer project.
Title: "${title}"
Category: "${category || "Technology"}"
Language of description: ${targetLang === "ar" ? "Arabic" : "English"}

Generate a concise, impactful paragraph (2-4 sentences max) describing this project's technical significance, features, and advantages. Highlight keywords such as modern Python, scalable design, Telegram API, or clean UI in an elegant, professional manner suitable for a CV/Portfolio.
Do not use conversational preambles like "Sure here is the description:". Just return the description text directly.
    `;

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
    });

    res.json({ text: response.text?.trim() || "" });
  } catch (error: any) {
    console.error("Gemini Project Generator Error:", error);
    res.status(500).json({ error: error.message || "Failed to generate project specifications using AI." });
  }
});


// 3. Vite Server / Production Asset Static Server Setup
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { 
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR !== 'true'
      },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Registered Vite bundler middleware in development mode.");
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log(`Registered production static file server target: ${distPath}`);
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Mounib Portfolio full-stack server running successfully on http://0.0.0.0:${PORT}`);
  });
}

startServer();
