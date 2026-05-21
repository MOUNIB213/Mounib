import React, { useState, useRef, useEffect } from 'react';
import { 
  Code2, Terminal, Cpu, Send, Github, Mail, MessageSquare, ExternalLink, 
  ChevronRight, Sparkles, Languages, Settings, Check, Phone, FileText, 
  Layers, Lock, Sparkle, AlertCircle, HelpCircle, ArrowRight
} from 'lucide-react';
import { BioInfo, Skill, Project, ContactMessage } from '../types';
import LucideIcon from './LucideIcon';

interface PortfolioViewProps {
  bio: BioInfo;
  skills: Skill[];
  projects: Project[];
  messages: ContactMessage[];
  setMessages: (m: ContactMessage[]) => void;
  currentLocale: 'en' | 'ar';
  setCurrentLocale: (lang: 'en' | 'ar') => void;
  onOpenAdmin: () => void;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

export default function PortfolioView({
  bio,
  skills,
  projects,
  messages,
  setMessages,
  currentLocale,
  setCurrentLocale,
  onOpenAdmin
}: PortfolioViewProps) {
  const isRtl = currentLocale === 'ar';
  
  // Tag Filter states
  const [selectedCategory, setSelectedCategory] = useState<'ALL' | 'AI' | 'Python' | 'Web' | 'Telegram'>('ALL');
  
  // Contact Form states
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [contactSubject, setContactSubject] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactSuccess, setContactSuccess] = useState<boolean>(false);

  // Chatbot states
  const [chatOpen, setChatOpen] = useState<boolean>(true);
  const [chatInput, setChatInput] = useState<string>('');
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  // Seed default greetings for Mounib's AI Assistant on load
  useEffect(() => {
    if (currentLocale === 'ar') {
      setChatHistory([
        {
          id: 'welcome',
          role: 'assistant',
          content: `مرحباً بك! أنا المساعد الذكي لمنيب خالدي. 🤖✨\n\nلقد قمت بقراءة كامل السيرة الذاتية لمنيب، ومشاريع بوتات تلغرام وبايثون التي برمجها. كيف يمكنني مساعدتك اليوم؟ يمكنك سؤالي عن مهاراته أو طلب فكرة لبوت تلغرام مبرمج ببايثون!`
        }
      ]);
    } else {
      setChatHistory([
        {
          id: 'welcome',
          role: 'assistant',
          content: `Hello! I am Mounib Khaldi's virtual AI Assistant. 🤖✨\n\nI have complete access to Mounib's verified Python automation suite, AI integrations, and Telegram bots documentation. How can I assist you? Ask me about his tech stack, or inquire about ideas for Telegram channel tools!`
        }
      ]);
    }
  }, [currentLocale]);

  // Scroll target chat to bottom when conversational turns append
  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory, isTyping]);

  // Handle Contact submission
  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !contactMessage.trim()) return;

    const newInquiry: ContactMessage = {
      id: "msg_" + Date.now(),
      senderName,
      senderEmail,
      subject: contactSubject || (isRtl ? "تواصل عام" : "General Inquiry"),
      message: contactMessage,
      date: new Date().toLocaleDateString(currentLocale === 'ar' ? 'ar-EG' : 'en-US', {
        year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
      }),
      read: false
    };

    setMessages([newInquiry, ...messages]);
    setSenderName('');
    setSenderEmail('');
    setContactSubject('');
    setContactMessage('');
    setContactSuccess(true);
    setTimeout(() => setContactSuccess(false), 5000);
  };

  // Handle Client Chat message submission to Gemini
  const handleSendChat = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsgText = chatInput;
    const userMessage: ChatMessage = {
      id: "user_" + Date.now(),
      role: 'user',
      content: userMsgText
    };

    setChatHistory(prev => [...prev, userMessage]);
    setChatInput('');
    setIsTyping(true);

    try {
      // Package conversation and Mounib's context parameters to Server route
      const cleanMessages = [...chatHistory, userMessage].map(m => ({
        role: m.role,
        content: m.content
      }));

      const res = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          messages: cleanMessages,
          bio,
          skills,
          projects,
          currentLocale
        })
      });

      const data = await res.json();
      if (res.ok && data.text) {
        setChatHistory(prev => [...prev, {
          id: "assistant_" + Date.now(),
          role: 'assistant',
          content: data.text
        }]);
      } else {
        throw new Error(data.error || "Internal response error");
      }
    } catch (err: any) {
      console.error(err);
      const errorMsg = isRtl
        ? "عذراً، حدث خطأ أثناء معالجة رد الذكاء الاصطناعي. يرجى إعادة المحاولة."
        : "Apologies, an error occurred while processing the AI response. Please try again.";
      
      setChatHistory(prev => [...prev, {
        id: "err_" + Date.now(),
        role: 'assistant',
        content: errorMsg
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  // Filter project lists against active tag selection
  const filteredProjects = selectedCategory === 'ALL'
    ? projects
    : projects.filter(p => p.category === selectedCategory);

  return (
    <div 
      className={`min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-teal-550/30 selection:text-white transition-all`}
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      {/* Dynamic Animated background visual rings */}
      <div className="absolute top-0 left-0 right-0 h-[600px] bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-indigo-950/25 via-slate-950 to-transparent pointer-events-none z-0" />

      {/* 1. Header Navigation */}
      <header className="sticky top-0 z-40 bg-slate-950/80 backdrop-blur-md border-b border-slate-900/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-teal-500 to-emerald-500 font-black text-slate-950 flex items-center justify-center text-base tracking-tighter shadow-xl shadow-teal-500/10">
              MK
            </div>
            <div>
              <span className="font-bold text-base text-white tracking-tight">{isRtl ? bio.nameAr : bio.name}</span>
              <span className="hidden sm:inline-block mx-2 text-slate-700">|</span>
              <span className="hidden sm:inline-block text-xs font-mono text-teal-400">{isRtl ? "مطور بوتات وتكامل ذكاء" : "AI & Python Bots Specialist"}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Language switcher button */}
            <button
              onClick={() => setCurrentLocale(isRtl ? 'en' : 'ar')}
              className="px-3 py-1.5 bg-slate-900 hover:bg-slate-850 border border-slate-800 rounded-lg text-xs font-semibold text-slate-300 transition-all flex items-center gap-1.5 cursor-pointer"
              title={isRtl ? "Switch to English" : "التبديل للعربية"}
            >
              <Languages className="w-3.5 h-3.5 text-teal-400" />
              <span>{isRtl ? 'English' : 'العربية'}</span>
            </button>

            {/* Admin toggle Button */}
            <button
              onClick={onOpenAdmin}
              className="px-3 py-1.5 bg-slate-900 hover:bg-slate-850 hover:text-teal-355 border border-slate-800 rounded-lg text-xs font-semibold text-slate-300 transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Settings className="w-3.5 h-3.5 text-slate-400" />
              <span>{isRtl ? 'لوحة التحكم بورتفوليو' : 'Admin Area'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* 2. Primary Page Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 relative z-10 space-y-16">
        
        {/* HERO SHOWCASE CARD */}
        <section className="bg-gradient-to-b from-slate-900 to-slate-950/40 border border-slate-900 rounded-2xl p-6 sm:p-10 relative overflow-hidden shadow-2xl">
          {/* Accent decoration bars */}
          <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-teal-500 via-emerald-500 to-indigo-600"></div>
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Biography textual details */}
            <div className={`space-y-6 lg:col-span-7 ${isRtl ? 'text-right' : 'text-left'}`}>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-teal-550/10 border border-teal-500/15 rounded-full text-teal-450 text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5 text-teal-400 animate-spin" />
                <span>{isRtl ? 'متاح للعمل على المشاريع' : 'Available for Automation Work'}</span>
              </div>

              <div className="space-y-2">
                <span className="block text-slate-400 font-mono tracking-widest text-xs uppercase">
                  {isRtl ? "مرحباً بك في عالم البرمجة والأتمتة" : "WELCOME TO PYTHONIC AUTOMATION"}
                </span>
                <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-none">
                  {isRtl ? bio.nameAr : bio.name}
                </h1>
                <h2 className="text-lg sm:text-2xl font-bold bg-gradient-to-r from-teal-450 via-emerald-450 to-indigo-400 bg-clip-text text-transparent">
                  {isRtl ? bio.titleAr : bio.title}
                </h2>
              </div>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
                {isRtl ? bio.summaryAr : bio.summary}
              </p>

              {/* Quick links buttons widgets */}
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${bio.email}`}
                  className="px-5 py-2.5 bg-gradient-to-r from-teal-500 to-emerald-500 hover:opacity-90 text-black font-semibold rounded-lg text-xs shadow-lg shadow-emerald-500/5 flex items-center gap-2 transition-all cursor-pointer"
                >
                  <Mail className="w-4 h-4" />
                  <span>{isRtl ? 'تواصل معي مباشرة' : 'Direct Email'}</span>
                </a>
                
                <a
                  href={`https://t.me/${bio.telegram.replace('@', '')}`}
                  target="_blank"
                  referrerPolicy="no-referrer"
                  className="px-5 py-2.5 bg-slate-900 hover:bg-slate-850 border border-slate-800 text-slate-200 font-medium rounded-lg text-xs flex items-center gap-2 transition-all cursor-pointer"
                >
                  <Send className="w-4 h-4 text-sky-400" />
                  <span>{isRtl ? `تواصل على تلغرام ${bio.telegram}` : `Telegram Liaison ${bio.telegram}`}</span>
                </a>

                {bio.github && (
                  <a
                    href={`https://github.com/${bio.github}`}
                    target="_blank"
                    referrerPolicy="no-referrer"
                    className="p-2.5 bg-slate-900 hover:bg-slate-850 border border-slate-800 text-slate-400 hover:text-white rounded-lg transition-all cursor-pointer shadow"
                    title="GitHub"
                  >
                    <Github className="w-4.5 h-4.5" />
                  </a>
                )}
              </div>
            </div>

            {/* Profile Graphic/Avatar Box */}
            <div className="lg:col-span-5 flex justify-center relative">
              <div className="w-56 h-56 sm:w-64 sm:h-64 rounded-2xl overflow-hidden border-2 border-slate-800 p-2 bg-slate-950/80 shadow-2xl relative group">
                <div className="absolute inset-0 bg-gradient-to-tr from-teal-500/10 to-emerald-500/10 opacity-60 group-hover:opacity-100 transition-opacity" />
                <img
                  src={bio.avatarUrl}
                  alt={bio.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover rounded-xl border border-slate-850 filter grayscale-[20%] group-hover:grayscale-0 transition-all duration-500"
                />
                
                {/* Tech specifications tag boxes (decorations) */}
                <div className="absolute -bottom-2 -left-2 bg-indigo-950 border border-indigo-500/20 text-[10px] font-mono font-bold text-indigo-400 px-2.5 py-1 rounded shadow-lg">
                  AI = Gemini 1.5/3.5
                </div>

                <div className="absolute -top-2 -right-2 bg-slate-900 border border-emerald-500/25 text-[10px] font-mono font-bold text-emerald-400 px-2.5 py-1 rounded shadow-lg">
                  python_version="3.12"
                </div>
              </div>
            </div>
          </div>
        </section>


        {/* HYBRID BENTO CONTENT: BUST OUT THE DOCK CHATBOT & THE TECH STACK SKELETON */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* COLUMN L: TECH SKILLS DIRECTORY */}
          <div className="lg:col-span-7 space-y-8">
            <div className="flex items-center gap-2.5">
              <Cpu className="w-5.5 h-5.5 text-teal-400" />
              <h3 className="text-xl font-bold tracking-tight text-white">
                {isRtl ? 'المهارات وبنية البرمجة' : 'Technical Core Architecture'}
              </h3>
            </div>

            {/* Micro grid of Pythonic specs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {skills.map(skill => (
                <div 
                  key={skill.id}
                  className="bg-slate-900/60 border border-slate-900 p-4 rounded-xl flex items-center justify-between gap-3 group hover:border-slate-800 transition-all hover:bg-slate-900"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-slate-950 border border-slate-850 rounded-lg text-teal-400 group-hover:bg-slate-950 transition-colors">
                      <LucideIcon name={skill.iconName} className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <span className="block text-xs font-mono text-slate-400">{skill.category}</span>
                      <span className="font-semibold text-sm text-white">{skill.name}</span>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="block text-xs font-mono text-emerald-400 font-bold">{skill.level}%</span>
                    <div className="w-12 h-1 bg-slate-800 rounded-full mt-1.5 overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-teal-500 to-emerald-400 rounded-full" 
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Mini prompt reminder to recruiter */}
            <div className="p-4 bg-slate-950/60 border border-slate-900 rounded-xl text-xs text-slate-400 flex items-center gap-2.5 select-none font-mono">
              <Terminal className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>
                {isRtl 
                  ? 'يرجى تجربة لوحة التحكم بالمشاريع بالأعلى لرؤية أتمتة الكتابة بالذكاء الاصطناعي مجرفة ومكتوبة بالكامل بكود يربط بايثون بجيميناي!'
                  : 'Check the Admin Panel link at the header navigation. You can experience first-hand GPT-grade project generation powered by Gemini API.'}
              </span>
            </div>
          </div>


          {/* COLUMN R: THE GEMINI LIVE CHATBOT LIAISON (MOUNIB'S VIRTUAL AGENT) */}
          <div className="lg:col-span-12 xl:col-span-5 lg:sticky lg:top-24 space-y-4">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col h-[460px] relative">
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-teal-550 to-indigo-500" />
              
              {/* Chat Title bar */}
              <div className="bg-slate-900/90 border-b border-slate-850/80 px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="relative">
                    <div className="w-8 h-8 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center">
                      <Cpu className="w-4 h-4 animate-spin text-teal-400" style={{ animationDuration: '6s' }} />
                    </div>
                    <span className="absolute bottom-0 right-0 w-2 h-2 bg-emerald-500 rounded-full border border-slate-900" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white tracking-wide">
                      {isRtl ? 'المساعد الإفتراضي لمنيب' : "Mounib's AI Assistant"}
                    </h4>
                    <p className="text-[9px] text-emerald-400 font-mono tracking-widest uppercase">
                      Gemini model • Online
                    </p>
                  </div>
                </div>

                <div className="px-2 py-0.5 bg-slate-950 border border-slate-800 text-[10px] text-slate-400 font-mono rounded">
                  {isRtl ? "نشط" : "v3.5-flash"}
                </div>
              </div>

              {/* Chat Messages flow body */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-950/40 text-xs">
                {chatHistory.map((m) => (
                  <div 
                    key={m.id}
                    className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'} items-start gap-2.5`}
                  >
                    {m.role === 'assistant' && (
                      <div className="w-6 h-6 rounded bg-indigo-950 border border-indigo-800 text-teal-400 text-[10px] font-bold flex items-center justify-center shrink-0">
                        AI
                      </div>
                    )}
                    <div 
                      className={`p-3 rounded-xl max-w-[85%] leading-relaxed ${
                        m.role === 'user'
                          ? 'bg-teal-500 text-slate-950 font-medium rounded-tr-none'
                          : 'bg-slate-900 border border-slate-800/80 text-slate-200 rounded-tl-none whitespace-pre-line'
                      }`}
                    >
                      {m.content}
                    </div>
                  </div>
                ))}

                {isTyping && (
                  <div className="flex justify-start items-center gap-2.5">
                    <div className="w-6 h-6 rounded bg-indigo-950 border border-indigo-800 text-teal-400 text-[10px] font-bold flex items-center justify-center shrink-0 animate-pulse">
                      AI
                    </div>
                    <div className="p-3 bg-slate-900 border border-slate-800/80 text-slate-400 rounded-xl rounded-tl-none flex items-center gap-1">
                      <span className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                      <span className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                )}
                <div ref={chatBottomRef} />
              </div>

              {/* Chat Input box form */}
              <form onSubmit={handleSendChat} className="bg-slate-900/90 border-t border-slate-850 p-3 flex gap-2">
                <input
                  type="text"
                  placeholder={isRtl ? "اسألني مجدفاً عن مهارات منيب ومقترحات بوتاته..." : "Ask me about Mounib's bot ideas, source code, experience..."}
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  className="flex-1 px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-white focus:outline-none focus:ring-1 focus:ring-teal-500 font-normal outline-none text-xs"
                />
                <button
                  type="submit"
                  className="p-2 bg-teal-500 hover:bg-teal-400 text-slate-950 rounded-lg transition-colors cursor-pointer flex items-center justify-center"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        </section>


        {/* PROJECTS SHOWCASE SECTION (BENTO GRID WITH DYNAMIC TAG SWAPPER) */}
        <section className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-900 pb-5">
            <div className="flex items-center gap-2.5">
              <Layers className="w-5.5 h-5.5 text-indigo-400" />
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                {isRtl ? 'المعرض الحصري للمشاريع والأعمال' : 'Signature Work Portfolio'}
              </h2>
            </div>

            {/* Navigation filters of project list items */}
            <div className="flex flex-wrap gap-1.5 bg-slate-950/60 p-1.5 border border-slate-900 rounded-lg">
              {(['ALL', 'AI', 'Python', 'Web', 'Telegram'] as const).map(catName => (
                <button
                  key={catName}
                  onClick={() => setSelectedCategory(catName)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all cursor-pointer ${
                    selectedCategory === catName
                      ? 'bg-teal-500 text-slate-950 shadow'
                      : 'text-slate-405 hover:text-white'
                  }`}
                >
                  {catName === 'ALL' && (isRtl ? "الكل" : "All Projects")}
                  {catName === 'AI' && "AI 🤖"}
                  {catName === 'Python' && "Python 🐍"}
                  {catName === 'Web' && "Web 🌐"}
                  {catName === 'Telegram' && "Bots 💬"}
                </button>
              ))}
            </div>
          </div>

          {/* Grid display items */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative">
            {filteredProjects.length === 0 ? (
              <div className="col-span-1 md:col-span-2 text-center p-12 bg-slate-900/30 border border-slate-900 rounded-xl text-slate-500">
                <AlertCircle className="w-10 h-10 text-slate-700 mx-auto mb-3" />
                <p className="text-sm font-mono">{isRtl ? "مجموعة البيانات فارغة حالياً للتصنيف المدخل." : "No project records match the active category filter."}</p>
              </div>
            ) : (
              filteredProjects.map((proj) => (
                <article 
                  key={proj.id}
                  className="bg-slate-900/40 border border-slate-900/80 rounded-2xl p-6 sm:p-7 block hover:border-slate-800 transition-all hover:-translate-y-1 relative"
                >
                  {/* Category Pill Tag */}
                  <span className="absolute top-6 right-6 bg-slate-950 border border-slate-800 text-teal-400 text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full">
                    {proj.category}
                  </span>

                  <h3 className="font-bold text-white text-lg sm:text-xl pr-14 tracking-tight leading-snug mb-3">
                    {isRtl ? proj.titleAr : proj.title}
                  </h3>

                  <p className="text-slate-350 text-xs sm:text-sm leading-relaxed mb-6">
                    {isRtl ? proj.descriptionAr : proj.description}
                  </p>

                  {/* Tags list */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {proj.tags.map((tag, idx) => (
                      <span key={idx} className="bg-slate-950 px-2 py-0.5 rounded text-[10px] sm:text-xs font-mono text-slate-450 border border-slate-900">{tag}</span>
                    ))}
                  </div>

                  {/* Footer Action buttons */}
                  <div className="flex items-center gap-4 pt-4 border-t border-slate-900/80">
                    {proj.demoUrl && proj.demoUrl !== '#' && (
                      <a
                        href={proj.demoUrl}
                        target="_blank"
                        referrerPolicy="no-referrer"
                        className="text-xs font-bold text-teal-400 hover:text-teal-300 flex items-center gap-1 transition-all"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>{proj.category === 'Telegram' ? (isRtl ? "افتح البوت بتلغرام" : "Launch Bot") : (isRtl ? "زيارة العرض المباشر" : "Live Demo")}</span>
                      </a>
                    )}

                    {proj.githubUrl && (
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        referrerPolicy="no-referrer"
                        className="text-xs font-bold text-slate-400 hover:text-white flex items-center gap-1 transition-all"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>{isRtl ? "كود المصدر في GitHub" : "Source Code"}</span>
                      </a>
                    )}
                  </div>
                </article>
              ))
            )}
          </div>
        </section>


        {/* MULTILINGUAL VISITOR SUBMISSION FORM */}
        <section className="bg-gradient-to-br from-slate-900/80 to-slate-950 border border-slate-900 rounded-2xl p-6 sm:p-8 relative overflow-hidden">
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="text-center space-y-2">
              <div className="inline-flex items-center justify-center p-2.5 bg-indigo-500/10 rounded-full border border-indigo-500/20 text-indigo-400 shrink-0 mb-2">
                <Mail className="w-5 h-5 text-teal-400" />
              </div>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                {isRtl ? 'هل لديك فكرة أو فرصة عمل تطمح لبنائها؟' : 'Have a project vision you want built ?'}
              </h2>
              <p className="text-slate-400 text-sm max-w-lg mx-auto leading-relaxed">
                {isRtl 
                  ? 'اترك تفاصيل فكرتك أو عرض التوظيف هنا. البيانات تُسجل تلقائياً لتستعرضها من خلال لوحة تحكم منيب المدمجة بكود آمن ملموس.'
                  : 'Enter your project draft or job details. Your request will stream instantly to the administrator inbox for real-time review.'}
              </p>
            </div>

            {contactSuccess && (
              <div className="p-4 bg-emerald-500/10 border border-emerald-500/35 rounded-xl text-emerald-300 text-sm text-center flex items-center justify-center gap-2.5 animate-fadeIn">
                <Check className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>
                  {isRtl 
                    ? 'شكراً لتواصلك! تم تدوين رسالتك بنجاح في صندوق الوارد الخاص بمنيب.' 
                    : 'Success! Your message has been safely logged in Mounib\'s direct administrator dashboard.'}
                </span>
              </div>
            )}

            <form onSubmit={handleContactSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wide">{isRtl ? 'الاسم بالكامل' : 'Your Name'}</label>
                  <input
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder={isRtl ? "مثال: منيب" : "e.g. Abdullah"}
                    className="w-full px-4 py-2.5 bg-slate-950 border border-slate-850 rounded-lg text-white text-xs outline-none focus:ring-1 focus:ring-teal-550"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wide">{isRtl ? 'البريد الإلكتروني للرد' : 'Your Email Address'}</label>
                  <input
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full px-4 py-2.5 bg-slate-950 border border-slate-850 rounded-lg text-white text-xs outline-none focus:ring-1 focus:ring-teal-550"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wide">{isRtl ? 'الموضوع الفكرة' : 'Subject Brief'}</label>
                <input
                  type="text"
                  required
                  value={contactSubject}
                  onChange={(e) => setContactSubject(e.target.value)}
                  placeholder={isRtl ? "طلب بناء بوت تلغرام ذكي ببايثون" : "e.g. API Integration Project Request"}
                  className="w-full px-4 py-2.5 bg-slate-950 border border-slate-850 rounded-lg text-white text-xs outline-none focus:ring-1 focus:ring-teal-550"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wide">{isRtl ? 'الرسالة وتفاصيل الطلب' : 'Message Content Details'}</label>
                <textarea
                  rows={4}
                  required
                  value={contactMessage}
                  onChange={(e) => setContactMessage(e.target.value)}
                  placeholder={isRtl ? "اكتب السكربت أو البوت الذي ترغب في برمجته للبدء..." : "List core script parameters, expected Telegram hooks, API constraints..."}
                  className="w-full px-4 py-2.5 bg-slate-950 border border-slate-850 rounded-lg text-white text-xs outline-none focus:ring-1 focus:ring-teal-550"
                />
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-gradient-to-r from-teal-500 to-emerald-500 hover:opacity-90 text-black font-semibold rounded-lg text-xs shadow-lg shadow-emerald-500/10 hover:shadow-emerald-500/15 transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{isRtl ? 'إرسال الفكرة وادراجها في البريد' : 'Submit Project Specs'}</span>
                </button>
              </div>
            </form>
          </div>
        </section>

      </main>

      {/* 3. Footer */}
      <footer className="border-t border-slate-900 bg-slate-950/80 py-8 text-center text-xs text-slate-500 space-y-2 relative z-10">
        <p>© 2026 Mounib Khaldi. All rights reserved.</p>
        <p className="font-mono text-[10px] uppercase tracking-widest text-slate-600">
          Built with Python logic • React layout • Gemini AI integration
        </p>
      </footer>
    </div>
  );
}
