import React, { useState } from 'react';
import { 
  Lock, Unlock, Save, Plus, Trash2, Cpu, FileCode2, Send, Layout, Server, Sparkles, 
  Database, Terminal, CheckCircle2, User, Mail, Github, MessageSquare, AlertCircle, 
  Wand2, ArrowLeft, RefreshCw, Layers, Check, Calendar, Globe
} from 'lucide-react';
import { BioInfo, Skill, Project, ContactMessage } from '../types';
import LucideIcon from './LucideIcon';

interface DashboardViewProps {
  bio: BioInfo;
  setBio: (b: BioInfo) => void;
  skills: Skill[];
  setSkills: (s: Skill[]) => void;
  projects: Project[];
  setProjects: (p: Project[]) => void;
  messages: ContactMessage[];
  setMessages: (m: ContactMessage[]) => void;
  currentLocale: 'en' | 'ar';
  onClose: () => void;
}

export default function DashboardView({
  bio, setBio,
  skills, setSkills,
  projects, setProjects,
  messages, setMessages,
  currentLocale,
  onClose
}: DashboardViewProps) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [passwordInput, setPasswordInput] = useState<string>('');
  const [passwordError, setPasswordError] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'bio' | 'skills' | 'projects' | 'messages'>('bio');
  
  // Save Feedback flags
  const [saveStatus, setSaveStatus] = useState<string | null>(null);

  // Skill Add States
  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillCategory, setNewSkillCategory] = useState<'AI' | 'Python' | 'Web' | 'Telegram' | 'Database' | 'Other'>('Python');
  const [newSkillLevel, setNewSkillLevel] = useState(85);
  const [newSkillIcon, setNewSkillIcon] = useState('FileCode2');

  // Project Add States
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [projectTitle, setProjectTitle] = useState('');
  const [projectTitleAr, setProjectTitleAr] = useState('');
  const [projectDesc, setProjectDesc] = useState('');
  const [projectDescAr, setProjectDescAr] = useState('');
  const [projectCategory, setProjectCategory] = useState<'AI' | 'Python' | 'Web' | 'Telegram'>('AI');
  const [projectTags, setProjectTags] = useState('');
  const [projectDemoUrl, setProjectDemoUrl] = useState('');
  const [projectGithubUrl, setProjectGithubUrl] = useState('');

  // AI Generation Loading States
  const [isAiGenerating, setIsAiGenerating] = useState<'en' | 'ar' | null>(null);

  // Key codes for dynamic Lucide Icons selection
  const iconList = [
    'FileCode2', 'Cpu', 'Send', 'Layout', 'Server', 'Sparkles', 'Database', 
    'Terminal', 'Bot', 'Code2', 'User', 'Layers', 'Globe', 'Briefcase', 'Workflow'
  ];

  // Simple password gating
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === 'mounib123') {
      setIsAuthenticated(true);
      setPasswordError('');
    } else {
      setPasswordError(currentLocale === 'ar' ? 'كلمة المرور غير صحيحة! جرب mounib123' : 'Incorrect PIN! Try mounib123');
    }
  };

  const handleDemoBypass = () => {
    setIsAuthenticated(true);
    setPasswordError('');
  };

  // Trigger brief alert feedback
  const triggerSaveNotification = (msg: string) => {
    setSaveStatus(msg);
    setTimeout(() => setSaveStatus(null), 3500);
  };

  // 1. Save Bio Info
  const handleBioSave = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const updatedBio: BioInfo = {
      name: formData.get('name') as string,
      nameAr: formData.get('nameAr') as string,
      title: formData.get('title') as string,
      titleAr: formData.get('titleAr') as string,
      summary: formData.get('summary') as string,
      summaryAr: formData.get('summaryAr') as string,
      email: formData.get('email') as string,
      telegram: formData.get('telegram') as string,
      github: formData.get('github') as string,
      avatarUrl: formData.get('avatarUrl') as string,
    };
    setBio(updatedBio);
    triggerSaveNotification(currentLocale === 'ar' ? 'تم حفظ السيرة الذاتية بنجاح!' : 'Biography updated successfully!');
  };

  // 2. Add custom skill
  const handleAddSkill = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSkillName.trim()) return;

    const added: Skill = {
      id: "skill_" + Date.now(),
      name: newSkillName,
      category: newSkillCategory,
      level: Number(newSkillLevel),
      iconName: newSkillIcon
    };

    setSkills([...skills, added]);
    setNewSkillName('');
    triggerSaveNotification(currentLocale === 'ar' ? 'تم إضافة المهارة الجديدة!' : 'New skill added successfully!');
  };

  // Delete skill
  const handleDeleteSkill = (id: string) => {
    setSkills(skills.filter(s => s.id !== id));
    triggerSaveNotification(currentLocale === 'ar' ? 'تم حذف المهارة!' : 'Skill deleted!');
  };

  // Update Skill Level directly
  const handleSkillLevelChange = (id: string, val: number) => {
    const updated = skills.map(s => {
      if (s.id === id) {
        return { ...s, level: val };
      }
      return s;
    });
    setSkills(updated);
  };

  // 3. Select Project for Editor
  const handleSelectProject = (project: Project) => {
    setEditingProjectId(project.id);
    setProjectTitle(project.title);
    setProjectTitleAr(project.titleAr);
    setProjectDesc(project.description);
    setProjectDescAr(project.descriptionAr);
    setProjectCategory(project.category);
    setProjectTags(project.tags.join(', '));
    setProjectDemoUrl(project.demoUrl || '');
    setProjectGithubUrl(project.githubUrl || '');
  };

  // Setup blank project state
  const handleNewProjectState = () => {
    setEditingProjectId('NEW');
    setProjectTitle('');
    setProjectTitleAr('');
    setProjectDesc('');
    setProjectDescAr('');
    setProjectCategory('AI');
    setProjectTags('');
    setProjectDemoUrl('');
    setProjectGithubUrl('');
  };

  // Delete project
  const handleDeleteProject = (id: string) => {
    setProjects(projects.filter(p => p.id !== id));
    if (editingProjectId === id) {
      setEditingProjectId(null);
    }
    triggerSaveNotification(currentLocale === 'ar' ? 'تم حذف المشروع!' : 'Project deleted!');
  };

  // Save Project Action (Edit or New)
  const handleSaveProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!projectTitle.trim() || !projectTitleAr.trim()) {
      alert(currentLocale === 'ar' ? 'يرجى ملء العناوين بالعربية والإنجليزية!' : 'Please enter project titles in English and Arabic!');
      return;
    }

    const parsedTags = projectTags.split(',').map(t => t.trim()).filter(t => t.length > 0);

    const targetProjectData: Project = {
      id: editingProjectId === 'NEW' ? 'proj_' + Date.now() : (editingProjectId || ''),
      title: projectTitle,
      titleAr: projectTitleAr,
      description: projectDesc,
      descriptionAr: projectDescAr,
      category: projectCategory,
      tags: parsedTags,
      demoUrl: projectDemoUrl,
      githubUrl: projectGithubUrl
    };

    if (editingProjectId === 'NEW') {
      setProjects([...projects, targetProjectData]);
    } else {
      setProjects(projects.map(p => p.id === editingProjectId ? targetProjectData : p));
    }

    setEditingProjectId(null);
    triggerSaveNotification(currentLocale === 'ar' ? 'تم حفظ بيانات المشروع!' : 'Project saved successfully!');
  };

  // Ask AI to generate realistic project template description from Title
  const handleGenerateDescriptionWithAi = async (lang: 'en' | 'ar') => {
    const titleToUse = lang === 'en' ? projectTitle : projectTitleAr;
    if (!titleToUse.trim()) {
      alert(currentLocale === 'ar' ? 'أدخل عنوان المشروع أولاً للسماح للمساعد بالكتابة!' : 'Enter a project title first to let Gemini generate content!');
      return;
    }

    setIsAiGenerating(lang);
    try {
      const response = await fetch('/api/gemini/generate-project', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          title: titleToUse,
          category: projectCategory,
          targetLang: lang
        })
      });

      const data = await response.json();
      if (response.ok && data.text) {
        if (lang === 'en') {
          setProjectDesc(data.text);
        } else {
          setProjectDescAr(data.text);
        }
      } else {
        throw new Error(data.error || "Generation error");
      }
    } catch (err: any) {
      console.error(err);
      alert(currentLocale === 'ar' ? 'فشل الاتصال بذكاء جيميناي. تم تفعيل قالب افتراضي.' : 'Failed to prompt Gemini. Applied fallback layout.');
    } finally {
      setIsAiGenerating(null);
    }
  };

  // View Messages Actions
  const handleMarkMessageRead = (id: string, read: boolean) => {
    setMessages(messages.map(m => m.id === id ? { ...m, read } : m));
  };

  const handleDeleteMessage = (id: string) => {
    setMessages(messages.filter(m => m.id !== id));
  };


  // If the admin is not authenticated, show login layout
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-indigo-950 to-black text-white flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-slate-900/85 backdrop-blur-xl rounded-2xl border border-slate-700/60 p-8 shadow-2xl relative overflow-hidden">
          {/* Neon header bars */}
          <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-teal-500 via-emerald-500 to-indigo-600"></div>
          
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center p-3 bg-indigo-500/10 rounded-full border border-indigo-500/20 text-indigo-400 mb-4">
              <Lock className="w-10 h-10 animate-pulse" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight">
              {currentLocale === 'ar' ? 'لوحة تحكم منيب خالدي' : 'Mounib Admin Portal'}
            </h1>
            <p className="text-slate-400 text-sm mt-2">
              {currentLocale === 'ar' ? 'قم بإدخال الرقم السري للتحكم بالمشاريع والمهارات' : 'Authenticate to sync portfolio details & check inquiries'}
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-400 uppercase tracking-widest mb-2">
                {currentLocale === 'ar' ? 'رمز الحماية (الرمز السري)' : 'Security PasscodePIN'}
              </label>
              <input
                type="password"
                placeholder="• • • • • •"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                className="w-full px-4 py-3 bg-slate-950/80 border border-slate-700 rounded-lg text-center text-xl tracking-widest focus:outline-none focus:ring-2 focus:ring-teal-500/50 text-emerald-400"
              />
              <p className="text-xs text-slate-500 mt-2 text-center">
                {currentLocale === 'ar' ? 'الرمز الافتراضي للتجربة: mounib123' : 'Hint PIN for preview: mounib123'}
              </p>
            </div>

            {passwordError && (
              <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{passwordError}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-400 hover:to-emerald-400 text-black font-semibold rounded-lg shadow-lg hover:shadow-emerald-500/10 transition-all cursor-pointer text-center"
            >
              {currentLocale === 'ar' ? 'تأكيد الدخول' : 'Confirm Access'}
            </button>
          </form>

          <div className="relative my-6 text-center">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-slate-800" />
            </div>
            <span className="relative bg-slate-900 px-3 text-xs text-slate-500 uppercase tracking-widest">
              {currentLocale === 'ar' ? 'أو للتجربة المباشرة' : 'Or Interactive Trial'}
            </span>
          </div>

          <button
            onClick={handleDemoBypass}
            className="w-full py-2.5 bg-slate-800 hover:bg-slate-755 border border-slate-700/80 text-slate-200 text-sm font-medium rounded-lg hover:shadow-lg transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            <Unlock className="w-4 h-4 text-emerald-400" />
            {currentLocale === 'ar' ? 'تجاوز الدخول للتجربة كضيف' : 'Bypass as Guest Tester'}
          </button>

          {/* Go Back Portfolio */}
          <button
            onClick={onClose}
            className="mt-6 w-full flex items-center justify-center gap-2 text-xs text-slate-400 hover:text-white transition-all cursor-pointer mt-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            {currentLocale === 'ar' ? 'العودة لمعرض الأعمال العام' : 'Back to Public Portfolio'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[slate-950] bg-slate-950 text-slate-100 flex flex-col md:flex-row">
      {/* 1. Sidebar Nav */}
      <aside className="w-full md:w-64 bg-slate-900 border-b md:border-b-0 md:border-r border-slate-800 flex flex-col shrink-0">
        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded bg-teal-500 flex items-center justify-center font-bold text-black text-sm">MK</div>
            <div>
              <h2 className="text-sm font-bold tracking-tight">Mounib Control</h2>
              <p className="text-[10px] text-slate-500 font-mono tracking-widest uppercase">Admin Active</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 hover:bg-slate-800 rounded text-slate-400 hover:text-white transition-colors cursor-pointer"
            title={currentLocale === 'ar' ? 'خروج' : 'Exit to Portfolio'}
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <nav className="p-4 flex-1 space-y-1">
          <button
            onClick={() => { setActiveTab('bio'); setEditingProjectId(null); }}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all cursor-pointer ${
              activeTab === 'bio' 
                ? 'bg-gradient-to-r from-teal-550/15 to-emerald-550/10 text-teal-400 border-l-2 border-teal-500' 
                : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
            }`}
          >
            <User className="w-4 h-4" />
            {currentLocale === 'ar' ? 'شخصية منيب (Bio)' : 'Bio / General Info'}
          </button>
          
          <button
            onClick={() => { setActiveTab('skills'); setEditingProjectId(null); }}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all cursor-pointer ${
              activeTab === 'skills' 
                ? 'bg-gradient-to-r from-teal-550/15 to-emerald-550/10 text-teal-400 border-l-2 border-teal-500' 
                : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
            }`}
          >
            <Cpu className="w-4 h-4" />
            {currentLocale === 'ar' ? 'إدارة المهارات' : 'Skills & Levels'}
          </button>

          <button
            onClick={() => { setActiveTab('projects'); setEditingProjectId(null); }}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all cursor-pointer ${
              activeTab === 'projects' 
                ? 'bg-gradient-to-r from-teal-550/15 to-emerald-550/10 text-teal-400 border-l-2 border-teal-500' 
                : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
            }`}
          >
            <Layers className="w-4 h-4" />
            {currentLocale === 'ar' ? 'إدارة المشاريع' : 'Projects Manager'}
          </button>

          <button
            onClick={() => { setActiveTab('messages'); setEditingProjectId(null); }}
            className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-all cursor-pointer ${
              activeTab === 'messages' 
                ? 'bg-gradient-to-r from-teal-550/15 to-emerald-550/10 text-teal-400 border-l-2 border-teal-500' 
                : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
            }`}
          >
            <div className="flex items-center gap-3">
              <MessageSquare className="w-4 h-4" />
              <span>{currentLocale === 'ar' ? 'الرسائل الواردة' : 'Recruiters Inquiries'}</span>
            </div>
            {messages.filter(m => !m.read).length > 0 && (
              <span className="bg-emerald-500 text-black text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                {messages.filter(m => !m.read).length}
              </span>
            )}
          </button>
        </nav>

        {/* Footer info logs inside side-bar */}
        <div className="p-4 border-t border-slate-800 text-xs text-slate-500 space-y-1">
          <p>Local Mode: Permanent</p>
          <p>Database: LocalStorage</p>
          <button
            onClick={() => setIsAuthenticated(false)}
            className="text-red-400 hover:text-red-300 w-full text-left mt-2 flex items-center gap-1.5 cursor-pointer"
          >
            <Lock className="w-3.5 h-3.5" />
            {currentLocale === 'ar' ? 'قفل لوحة التحكم' : 'Logout Security Lock'}
          </button>
        </div>
      </aside>

      {/* 2. Main Module Body */}
      <main className="flex-1 p-6 md:p-8 overflow-y-auto max-w-5xl">
        {/* Banner with save feedback status indicators */}
        <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-slate-800 mb-8">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
              {activeTab === 'bio' && (currentLocale === 'ar' ? 'تعديل السيرة الذاتية لمنيب' : 'Edit Mounib Biography & General')}
              {activeTab === 'skills' && (currentLocale === 'ar' ? 'إدارة المهارات التقنية وبايثون' : 'Manage Python, AI & Bots Skills')}
              {activeTab === 'projects' && (currentLocale === 'ar' ? 'لوحة إدارة وصياغة المشاريع' : 'Manage Portfolio Project Slates')}
              {activeTab === 'messages' && (currentLocale === 'ar' ? 'صندوق الرسائل والفرص المستلمة' : 'Incoming Inquiries Directory')}
            </h1>
            <p className="text-slate-400 text-sm mt-1">
              {currentLocale === 'ar' 
                ? 'التعديلات التي تقوم بها تنعكس مباشرة وتلقائياً على بورتفوليو منيب خالدي'
                : 'All changes made here are instantly persistent and feed directly to live portfolio view.'}
            </p>
          </div>
          
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-850 hover:bg-slate-800 border border-slate-700/80 rounded-lg text-sm font-medium transition-all text-teal-400 cursor-pointer text-center"
          >
            {currentLocale === 'ar' ? 'استعراض البورتفوليو ↗' : 'View Live Portfolio ↗'}
          </button>
        </header>

        {/* Active feedback banner */}
        {saveStatus && (
          <div className="mb-6 p-4 bg-emerald-500/10 border border-emerald-500/35 rounded-xl text-emerald-300 text-sm flex items-center gap-2.5 animate-fadeIn">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            <span>{saveStatus}</span>
          </div>
        )}

        {/* TAB 1: BIOGRAPHY MODULE */}
        {activeTab === 'bio' && (
          <form onSubmit={handleBioSave} className="space-y-6 bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl">
            <h2 className="text-lg font-semibold text-white border-b border-slate-800 pb-3">{currentLocale === 'ar' ? 'تعديل البيانات الأساسية' : 'Personal & Contact Information'}</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wider">{currentLocale === 'ar' ? 'الاسم بالإنجليزية' : 'Name (English)'}</label>
                <input
                  type="text"
                  name="name"
                  defaultValue={bio.name}
                  required
                  className="w-full px-4 py-2.5 bg-slate-950/80 border border-slate-700/80 rounded-lg focus:outline-none focus:ring-1 focus:ring-teal-500 text-white"
                />
              </div>
              
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wider">{currentLocale === 'ar' ? 'الاسم بالعربية' : 'Name (Arabic)'}</label>
                <input
                  type="text"
                  name="nameAr"
                  defaultValue={bio.nameAr}
                  required
                  className="w-full px-4 py-2.5 bg-slate-950/80 border border-slate-700/80 rounded-lg text-right focus:outline-none focus:ring-1 focus:ring-teal-500 text-white"
                  dir="rtl"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wider">{currentLocale === 'ar' ? 'المسمى الوظيفي (بالإنجليزية)' : 'Job Title (English)'}</label>
                <input
                  type="text"
                  name="title"
                  defaultValue={bio.title}
                  required
                  className="w-full px-4 py-2.5 bg-slate-950/80 border border-slate-700/80 rounded-lg focus:outline-none focus:ring-1 focus:ring-teal-500 text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wider">{currentLocale === 'ar' ? 'المسمى الوظيفي (بالعربية)' : 'Job Title (Arabic)'}</label>
                <input
                  type="text"
                  name="titleAr"
                  defaultValue={bio.titleAr}
                  required
                  className="w-full px-4 py-2.5 bg-slate-950/80 border border-slate-700/80 rounded-lg text-right focus:outline-none focus:ring-1 focus:ring-teal-500 text-white"
                  dir="rtl"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wider">{currentLocale === 'ar' ? 'نبذة تعريفية سريعة (بالإنكليزية)' : 'Biography Summary (English)'}</label>
                <textarea
                  name="summary"
                  defaultValue={bio.summary}
                  required
                  rows={3}
                  className="w-full px-4 py-2.5 bg-slate-950/80 border border-slate-700/80 rounded-lg focus:outline-none focus:ring-1 focus:ring-teal-500 text-white"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wider">{currentLocale === 'ar' ? 'نبذة تعريفية سريعة (بالعربية)' : 'Biography Summary (Arabic)'}</label>
                <textarea
                  name="summaryAr"
                  defaultValue={bio.summaryAr}
                  required
                  rows={3}
                  className="w-full px-4 py-2.5 bg-slate-950/80 border border-slate-700/80 rounded-lg text-right focus:outline-none focus:ring-1 focus:ring-teal-500 text-white"
                  dir="rtl"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wider">{currentLocale === 'ar' ? 'البريد الإلكتروني للاتصال' : 'Email Address'}</label>
                <input
                  type="email"
                  name="email"
                  defaultValue={bio.email}
                  required
                  className="w-full px-4 py-2.5 bg-slate-950/80 border border-slate-700/80 rounded-lg focus:outline-none focus:ring-1 focus:ring-teal-500 text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wider">{currentLocale === 'ar' ? 'رابط/معرف تلغرام' : 'Telegram Username/Link'}</label>
                <input
                  type="text"
                  name="telegram"
                  defaultValue={bio.telegram}
                  required
                  placeholder="@mounib_kh"
                  className="w-full px-4 py-2.5 bg-slate-950/80 border border-slate-700/80 rounded-lg focus:outline-none focus:ring-1 focus:ring-teal-500 text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wider">{currentLocale === 'ar' ? 'اسم الحساب في جيت هاب' : 'GitHub Account Username'}</label>
                <input
                  type="text"
                  name="github"
                  defaultValue={bio.github}
                  required
                  className="w-full px-4 py-2.5 bg-slate-950/80 border border-slate-700/80 rounded-lg focus:outline-none focus:ring-1 focus:ring-teal-500 text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wider">{currentLocale === 'ar' ? 'رابط الصورة الشخصية' : 'Avatar image Link (Unsplash/URL)'}</label>
                <input
                  type="url"
                  name="avatarUrl"
                  defaultValue={bio.avatarUrl}
                  required
                  className="w-full px-4 py-2.5 bg-slate-950/80 border border-slate-700/80 rounded-lg focus:outline-none focus:ring-1 focus:ring-teal-500 text-white"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800 flex justify-end">
              <button
                type="submit"
                className="px-6 py-2.5 bg-gradient-to-r from-teal-550 to-emerald-500 text-black hover:opacity-90 font-semibold rounded-lg shadow-lg flex items-center gap-2 transition-all cursor-pointer"
              >
                <Save className="w-4 h-4" />
                {currentLocale === 'ar' ? 'حفظ التحديثات' : 'Save General Bio'}
              </button>
            </div>
          </form>
        )}

        {/* TAB 2: SKILLS MODULE */}
        {activeTab === 'skills' && (
          <div className="space-y-8">
            {/* Create Skill */}
            <form onSubmit={handleAddSkill} className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl">
              <h2 className="text-lg font-semibold text-white border-b border-slate-800 pb-3 mb-5 flex items-center gap-2">
                <Plus className="w-5 h-5 text-teal-400 animate-pulse" />
                {currentLocale === 'ar' ? 'إضافة مهارة تقنية جديدة' : 'Insert New Technical Skill Slot'}
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                <div className="md:col-span-2">
                  <label className="block text-xs font-semibold text-slate-400 mb-2 tracking-widest uppercase">{currentLocale === 'ar' ? 'اسم المهارة التقنية (مع اللغات)' : 'Skill Name (e.g. Python Asyncio)'}</label>
                  <input
                    type="text"
                    required
                    placeholder="Python FastAPI"
                    value={newSkillName}
                    onChange={(e) => setNewSkillName(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-950/80 border border-slate-700/80 rounded-lg focus:outline-none focus:ring-1 focus:ring-teal-500 text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-2 tracking-widest uppercase">{currentLocale === 'ar' ? 'التصنيف الرئيسي' : 'Category'}</label>
                  <select
                    value={newSkillCategory}
                    onChange={(e) => setNewSkillCategory(e.target.value as any)}
                    className="w-full px-4 py-2.5 bg-slate-950/80 border border-slate-700/80 rounded-lg focus:outline-none focus:ring-1 focus:ring-teal-500 text-white"
                  >
                    <option value="Python">Python</option>
                    <option value="AI">Artificial Intelligence</option>
                    <option value="Telegram">Telegram Bots</option>
                    <option value="Web">Web Development</option>
                    <option value="Database">Databases</option>
                    <option value="Other">Other Tools</option>
                  </select>
                </div>

                <div>
                  <button
                    type="submit"
                    className="w-full px-5 py-2.5 bg-teal-500 hover:bg-teal-400 text-black font-semibold rounded-lg flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    {currentLocale === 'ar' ? 'إضافة المهارة' : 'Add Skill'}
                  </button>
                </div>

                {/* Optional Skill Settings on Icon Selector */}
                <div className="md:col-span-2 mt-2">
                  <label className="block text-xs font-semibold text-slate-400 mb-2 tracking-widest uppercase">{currentLocale === 'ar' ? 'أيقونة المهارة' : 'Representing Icon'}</label>
                  <div className="flex flex-wrap gap-2.5 bg-slate-950/50 p-3 rounded-lg border border-slate-800">
                    {iconList.map(iconType => (
                      <button
                        type="button"
                        key={iconType}
                        onClick={() => setNewSkillIcon(iconType)}
                        className={`p-2 rounded border transition-all ${
                          newSkillIcon === iconType 
                            ? 'bg-teal-500/10 border-teal-500 text-teal-400' 
                            : 'border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-350'
                        }`}
                        title={iconType}
                      >
                        <LucideIcon name={iconType} className="w-4 h-4" />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-semibold text-slate-400 mb-2 tracking-widest uppercase">
                    {currentLocale === 'ar' ? `مستوى الاحتراف: ${newSkillLevel}%` : `Skill Level: ${newSkillLevel}%`}
                  </label>
                  <div className="flex items-center gap-4">
                    <input
                      type="range"
                      min="10"
                      max="100"
                      value={newSkillLevel}
                      onChange={(e) => setNewSkillLevel(Number(e.target.value))}
                      className="w-full accent-teal-500 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
                    />
                  </div>
                </div>
              </div>
            </form>

            {/* List Skills for dynamic Level & deletion */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl space-y-4">
              <h2 className="text-lg font-semibold text-white border-b border-slate-800 pb-3">{currentLocale === 'ar' ? 'المهارات الحالية والتحكم بها' : 'Existing Skills Directory'}</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {skills.map((skill) => (
                  <div 
                    key={skill.id} 
                    className="p-4 bg-slate-950/70 border border-slate-800/80 rounded-lg flex items-center justify-between gap-4 group hover:border-slate-700/85 transition-all"
                  >
                    <div className="flex items-center gap-3 shrink-0">
                      <div className="p-2 bg-slate-900 border border-slate-850 rounded text-teal-400">
                        <LucideIcon name={skill.iconName} className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="font-medium text-white text-sm">{skill.name}</div>
                        <div className="text-[10px] text-slate-500 font-mono mt-0.5">{skill.category}</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 w-1/2 justify-end">
                      <div className="flex-1 flex items-center gap-2">
                        <input
                          type="range"
                          min="10"
                          max="100"
                          value={skill.level}
                          onChange={(e) => handleSkillLevelChange(skill.id, Number(e.target.value))}
                          className="w-full accent-teal-400 cursor-pointer h-1 bg-slate-850 rounded-lg"
                        />
                        <span className="text-xs font-mono font-semibold text-emerald-400 w-8 text-right">{skill.level}%</span>
                      </div>

                      <button
                        onClick={() => handleDeleteSkill(skill.id)}
                        className="p-1.5 hover:bg-red-500/10 hover:text-red-400 rounded text-slate-550 transition-colors cursor-pointer"
                        title={currentLocale === 'ar' ? 'حذف' : 'Delete Skill'}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: PROJECTS MODULE */}
        {activeTab === 'projects' && (
          <div className="space-y-8">
            {/* Project add / edit view */}
            {editingProjectId !== null ? (
              <form onSubmit={handleSaveProject} className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl space-y-6 animate-fadeIn">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                    <Wand2 className="w-5 h-5 text-teal-400" />
                    {editingProjectId === 'NEW' 
                      ? (currentLocale === 'ar' ? 'إنشاء مشروع تقني جديد' : 'Formulate Brand New Project Spec')
                      : (currentLocale === 'ar' ? `تعديل مشروع: ${projectTitle}` : `Adjust Project: ${projectTitle}`)}
                  </h2>
                  <button
                    type="button"
                    onClick={() => setEditingProjectId(null)}
                    className="text-xs text-slate-400 hover:text-white flex items-center gap-1.5 cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    {currentLocale === 'ar' ? 'إلغاء' : 'Cancel Form'}
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Category select */}
                  <div className="md:col-span-2">
                    <label className="block text-xs font-semibold text-slate-400 mb-2 tracking-widest uppercase">{currentLocale === 'ar' ? 'تصنيف المشروع الرئيسي' : 'Core Focus / Tag Category'}</label>
                    <div className="flex gap-2.5">
                      {['AI', 'Python', 'Web', 'Telegram'].map((cat) => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setProjectCategory(cat as any)}
                          className={`px-4 py-2 text-xs font-semibold rounded-lg border transition-all cursor-pointer ${
                            projectCategory === cat 
                              ? 'bg-teal-550/15 border-teal-500 text-teal-300 shadow'
                              : 'bg-slate-950/60 border-slate-800 text-slate-500 hover:border-slate-700 hover:text-slate-300'
                          }`}
                        >
                          {cat} {cat === 'AI' && '🤖'} {cat === 'Python' && '🐍'} {cat === 'Web' && '🌐'} {cat === 'Telegram' && '💬'}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-2 tracking-widest uppercase">{currentLocale === 'ar' ? 'عنوان المشروع (بالإنجليزية)' : 'Project Title (English)'}</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. AI Automation Assistant"
                      value={projectTitle}
                      onChange={(e) => setProjectTitle(e.target.value)}
                      className="w-full px-4 py-2.5 bg-slate-950/85 border border-slate-700/80 rounded-lg focus:outline-none focus:ring-1 focus:ring-teal-500 text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-2 tracking-widest uppercase">{currentLocale === 'ar' ? 'عنوان المشروع (بالعربية)' : 'Project Title (Arabic)'}</label>
                    <input
                      type="text"
                      required
                      placeholder="مثال: مؤتمت الذكاء الاصطناعي"
                      value={projectTitleAr}
                      onChange={(e) => setProjectTitleAr(e.target.value)}
                      className="w-full px-4 py-2.5 bg-slate-950/85 border border-slate-700/80 rounded-lg text-right focus:outline-none focus:ring-1 focus:ring-teal-500 text-white"
                      dir="rtl"
                    />
                  </div>

                  {/* AI Content Helper block for English Description */}
                  <div className="md:col-span-2 p-4 bg-slate-950/90 border border-slate-800 rounded-xl space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-rose-910/10 pb-3">
                      <div>
                        <span className="text-xs font-bold text-white tracking-wide uppercase flex items-center gap-1">
                          <Sparkles className="w-3.5 h-3.5 text-orange-400 animate-pulse" />
                          {currentLocale === 'ar' ? 'مساعد الكتابة بالذكاء الاصطناعي (Gemini Pilot)' : 'AI Description Helper (English Module)'}
                        </span>
                        <p className="text-[11px] text-slate-400 mt-0.5">
                          {currentLocale === 'ar' ? 'يكتب جيميناي نبذة تقنية جذابة لمشروعك بضغطة زر' : 'Gemini reads project title to blueprint highly interactive descriptions.'}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleGenerateDescriptionWithAi('en')}
                        disabled={isAiGenerating !== null}
                        className="px-3 bg-indigo-600 hover:bg-indigo-500 active:scale-95 text-xs text-white h-8 rounded-md font-medium flex items-center gap-1.5 shadow-lg transition-all cursor-pointer disabled:opacity-50 disabled:pointer-events-none"
                      >
                        {isAiGenerating === 'en' ? (
                          <>
                            <RefreshCw className="w-3 h-3 animate-spin" />
                            <span>{currentLocale === 'ar' ? 'جاري الصياغة...' : 'Generating...'}</span>
                          </>
                        ) : (
                          <>
                            <Wand2 className="w-3 h-3" />
                            <span>{currentLocale === 'ar' ? 'أكتب بالإنجليزية تِلقائياً' : 'Auto-Write (EN)'}</span>
                          </>
                        )}
                      </button>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wider">{currentLocale === 'ar' ? 'نبذة ووصف المشروع (بالإنجليزية)' : 'Project Description (English)'}</label>
                      <textarea
                        rows={3}
                        value={projectDesc}
                        onChange={(e) => setProjectDesc(e.target.value)}
                        placeholder="Provide details about the tech used, how the bot or system runs..."
                        className="w-full px-4 py-2.5 bg-slate-950 text-slate-200 border border-slate-800 rounded-lg focus:outline-none focus:ring-1 focus:ring-teal-500 text-sm"
                      />
                    </div>
                  </div>

                  {/* AI Content Helper block for Arabic Description */}
                  <div className="md:col-span-2 p-4 bg-slate-950/90 border border-slate-800 rounded-xl space-y-4">
                    <div className="flex flex-col sm:flex-row-reverse sm:items-center justify-between gap-3 border-b border-rose-910/10 pb-3" dir="rtl">
                      <div>
                        <span className="text-xs font-bold text-white tracking-wide uppercase flex items-center gap-1">
                          <Sparkles className="w-3.5 h-3.5 text-orange-400 animate-pulse" />
                          {currentLocale === 'ar' ? 'مساعد الكتابة الذكي بالعربية (Gemini Pilot)' : 'AI Description Helper (Arabic Module)'}
                        </span>
                        <p className="text-[11px] text-slate-400 mt-0.5">
                          {currentLocale === 'ar' ? 'صياغة جيميناي لنبذة احترافية باللغة العربية متوافقة مع الويب' : 'Prompt Gemini to craft pristine Arabic portfolio summaries.'}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleGenerateDescriptionWithAi('ar')}
                        disabled={isAiGenerating !== null}
                        className="px-3 bg-emerald-600 hover:bg-emerald-500 active:scale-95 text-xs text-white h-8 rounded-md font-medium flex items-center gap-1.5 shadow-lg transition-all cursor-pointer disabled:opacity-50 disabled:pointer-events-none"
                      >
                        {isAiGenerating === 'ar' ? (
                          <>
                            <RefreshCw className="w-3 h-3 animate-spin" />
                            <span>{currentLocale === 'ar' ? 'جاري توليد النص...' : 'Writing...'}</span>
                          </>
                        ) : (
                          <>
                            <Wand2 className="w-3 h-3" />
                            <span>{currentLocale === 'ar' ? 'أكتب بالعربية تِلقائياً' : 'Auto-Write (AR)'}</span>
                          </>
                        )}
                      </button>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wide tracking-wider" dir="rtl">{currentLocale === 'ar' ? 'شرح ووصف المشروع (بالعربية)' : 'Project Description (Arabic)'}</label>
                      <textarea
                        rows={3}
                        value={projectDescAr}
                        onChange={(e) => setProjectDescAr(e.target.value)}
                        placeholder="اكتب خلاصة آلية عمل المشروع التقني، اللغات المستخدمة كبايثون وجيميناي وغيرها..."
                        className="w-full px-4 py-2.5 bg-slate-950 text-slate-200 border border-slate-800 rounded-lg text-right focus:outline-none focus:ring-1 focus:ring-teal-500 text-sm"
                        dir="rtl"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-2 tracking-widest uppercase">{currentLocale === 'ar' ? 'الكلمات المفتاحية / لغات البرمجة (مفصولة بفاصلة)' : 'Technology Tags (comma-separated)'}</label>
                    <input
                      type="text"
                      placeholder="Python, FastAPI, Aiogram, Redis, DB"
                      value={projectTags}
                      onChange={(e) => setProjectTags(e.target.value)}
                      className="w-full px-4 py-2.5 bg-slate-950/85 border border-slate-700/80 rounded-lg focus:outline-none focus:ring-1 focus:ring-teal-500 text-white"
                    />
                    <p className="text-[10px] text-slate-500 mt-1">
                      {currentLocale === 'ar' ? 'افصل بين الكلمات باستخدام فاصلة زرقاء (مثال: Python, React, AI)' : 'Provide tag list split with commas'}
                    </p>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-2 tracking-widest uppercase">{currentLocale === 'ar' ? 'رابط المشروع المباشر أو ديمو تلغرام' : 'Live Demo / Telegram Bot link URL'}</label>
                    <input
                      type="text"
                      placeholder="https://t.me/MounibBot"
                      value={projectDemoUrl}
                      onChange={(e) => setProjectDemoUrl(e.target.value)}
                      className="w-full px-4 py-2.5 bg-slate-950/85 border border-slate-700/80 rounded-lg focus:outline-none focus:ring-1 focus:ring-teal-500 text-white"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-xs font-semibold text-slate-400 mb-2 tracking-widest uppercase">{currentLocale === 'ar' ? 'رابط سكربت الكود في GitHub' : 'GitHub Source Code Repository URL'}</label>
                    <input
                      type="url"
                      placeholder="https://github.com/kingmounib8/..."
                      value={projectGithubUrl}
                      onChange={(e) => setProjectGithubUrl(e.target.value)}
                      className="w-full px-4 py-2.5 bg-slate-950/85 border border-slate-700/80 rounded-lg focus:outline-none focus:ring-1 focus:ring-teal-500 text-white"
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-800 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setEditingProjectId(null)}
                    className="px-5 py-2.5 bg-slate-800 border border-slate-700 hover:bg-slate-700 text-slate-200 text-sm font-semibold rounded-lg transition-all cursor-pointer"
                  >
                    {currentLocale === 'ar' ? 'إلغاء وتراجع' : 'Cancel'}
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-gradient-to-r from-teal-500 to-emerald-500 text-black font-semibold rounded-lg hover:opacity-90 flex items-center gap-2 shadow-lg transition-all cursor-pointer"
                  >
                    <Save className="w-4 h-4" />
                    {currentLocale === 'ar' ? 'حفظ المشروع ونشره' : 'Save & Publish Project'}
                  </button>
                </div>
              </form>
            ) : (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-white">{currentLocale === 'ar' ? 'المشاريع الحالية المبرمجة' : 'Currently Programmed Projects'}</h3>
                  <button
                    onClick={handleNewProjectState}
                    className="px-4 py-2 bg-teal-500 hover:bg-teal-400 text-black font-semibold text-xs rounded-lg flex items-center gap-1.5 shadow-lg transition-all cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    {currentLocale === 'ar' ? 'إنشاء مشروع جديد' : 'Formulate New Project'}
                  </button>
                </div>

                {/* Grid Projects display */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {projects.map((proj) => (
                    <div 
                      key={proj.id} 
                      className="p-5 bg-slate-900 border border-slate-800/85 rounded-xl block hover:border-slate-750 transition-all relative group"
                    >
                      <span className="absolute top-4 right-4 bg-slate-950 border border-slate-800 text-teal-400 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                        {proj.category}
                      </span>

                      <h4 className="font-bold text-white text-base group-hover:text-teal-400 transition-colors pr-14 mb-2">
                        {currentLocale === 'ar' ? proj.titleAr : proj.title}
                      </h4>

                      <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed mb-4">
                        {currentLocale === 'ar' ? proj.descriptionAr : proj.description}
                      </p>

                      <div className="flex flex-wrap gap-1 mb-4">
                        {proj.tags.slice(0, 3).map((tag, idx) => (
                          <span key={idx} className="bg-slate-950 px-2 py-0.5 rounded text-[10px] font-mono text-slate-500">{tag}</span>
                        ))}
                        {proj.tags.length > 3 && (
                          <span className="bg-slate-950 px-2 py-0.5 rounded text-[10px] font-mono text-slate-500">+{proj.tags.length - 3}</span>
                        )}
                      </div>

                      <div className="pt-3 border-t border-slate-850 flex justify-between items-center">
                        <button
                          onClick={() => handleSelectProject(proj)}
                          className="text-xs font-semibold text-teal-400 hover:text-teal-300 transition-colors cursor-pointer"
                        >
                          {currentLocale === 'ar' ? 'تحرير وتعديل التفاصيل ←' : 'Edit Specs & Description →'}
                        </button>
                        
                        <button
                          onClick={() => handleDeleteProject(proj.id)}
                          className="p-1.5 hover:bg-red-500/10 hover:text-red-400 rounded text-slate-500 transition-colors cursor-pointer"
                          title={currentLocale === 'ar' ? 'حذف المشروع' : 'Delete Project Record'}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 4: MESSAGES LOG VIEW */}
        {activeTab === 'messages' && (
          <div className="space-y-6">
            <h2 className="text-lg font-semibold text-white border-b border-slate-800 pb-3">{currentLocale === 'ar' ? 'فرص التواصل من الزوار والشركات' : 'Client Inquiries Vault'}</h2>
            
            {messages.length === 0 ? (
              <div className="bg-slate-900 border border-dashed border-slate-800 rounded-xl p-12 text-center text-slate-500">
                <MessageSquare className="w-12 h-12 text-slate-700 mx-auto mb-4 animate-bounce" />
                <p className="text-sm">{currentLocale === 'ar' ? 'لا توجد أي رسائل واردة حالياً.' : 'Your inbox is completely clear. Visitors will see your form live.'}</p>
              </div>
            ) : (
              <div className="space-y-4">
                {messages.map((msg) => (
                  <div 
                    key={msg.id} 
                    className={`border rounded-xl p-5 shadow transition-all ${
                      msg.read 
                        ? 'bg-slate-900/60 border-slate-850/80 opacity-75' 
                        : 'bg-slate-900 border-teal-500/30 shadow-indigo-500/5'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-850 mb-3 text-xs text-slate-400">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="font-bold text-white text-sm">{msg.senderName}</span>
                        <span className="font-mono text-teal-400">{msg.senderEmail}</span>
                        {!msg.read && (
                          <span className="bg-emerald-500 text-black font-bold text-[9px] px-1.5 py-0.5 rounded-full uppercase tracking-widest animate-pulse">
                            {currentLocale === 'ar' ? 'جديد' : 'New'}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-1.5 font-mono text-[11px] text-slate-500">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{msg.date}</span>
                      </div>
                    </div>

                    <h4 className="font-semibold text-white text-sm mb-2">
                      <span className="text-slate-500 text-xs font-normal">{currentLocale === 'ar' ? 'الموضوع: ' : 'Subject: '}</span>
                      {msg.subject}
                    </h4>

                    <p className="text-xs text-slate-300 bg-slate-950/40 p-3 rounded-lg leading-relaxed whitespace-pre-wrap mb-4">
                      {msg.message}
                    </p>

                    <div className="flex justify-end items-center gap-3">
                      {msg.read ? (
                        <button
                          onClick={() => handleMarkMessageRead(msg.id, false)}
                          className="px-3 py-1.5 bg-slate-800 hover:bg-slate-750 rounded text-slate-400 text-[11px] font-medium transition-colors cursor-pointer"
                        >
                          {currentLocale === 'ar' ? 'تحديد كغير مقروء' : 'Mark as Unread'}
                        </button>
                      ) : (
                        <button
                          onClick={() => handleMarkMessageRead(msg.id, true)}
                          className="px-3 py-1.5 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 border border-indigo-500/20 rounded text-[11px] font-semibold transition-colors cursor-pointer"
                        >
                          {currentLocale === 'ar' ? 'مقروء ✓' : 'Mark as Read ✓'}
                        </button>
                      )}

                      <button
                        onClick={() => handleDeleteMessage(msg.id)}
                        className="p-1.5 hover:bg-red-500/15 text-slate-500 hover:text-red-400 rounded transition-colors cursor-pointer"
                        title={currentLocale === 'ar' ? 'حذف الرسالة' : 'Delete Message Record'}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
