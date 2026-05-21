import React, { useState, useEffect } from 'react';
import { BioInfo, Skill, Project, ContactMessage } from './types';
import { DEFAULT_BIO, DEFAULT_SKILLS, DEFAULT_PROJECTS } from './data';
import PortfolioView from './components/PortfolioView';
import DashboardView from './components/DashboardView';

export default function App() {
  // Multilingual State: Default to 'ar' (Arabic) to match user language request, with full 'en' switch support
  const [currentLocale, setCurrentLocale] = useState<'en' | 'ar'>('ar');
  const [isAdminOpen, setIsAdminOpen] = useState<boolean>(false);

  // Client Database Persistence States
  const [bio, setBio] = useState<BioInfo>(DEFAULT_BIO);
  const [skills, setSkills] = useState<Skill[]>(DEFAULT_SKILLS);
  const [projects, setProjects] = useState<Project[]>(DEFAULT_PROJECTS);
  const [messages, setMessages] = useState<ContactMessage[]>([]);

  // Load configuration lists on startup
  useEffect(() => {
    try {
      const persistedBio = localStorage.getItem('mounib_bio_info');
      if (persistedBio) {
        setBio(JSON.parse(persistedBio));
      } else {
        localStorage.setItem('mounib_bio_info', JSON.stringify(DEFAULT_BIO));
      }

      const persistedSkills = localStorage.getItem('mounib_skills_list');
      if (persistedSkills) {
        setSkills(JSON.parse(persistedSkills));
      } else {
        localStorage.setItem('mounib_skills_list', JSON.stringify(DEFAULT_SKILLS));
      }

      const persistedProjects = localStorage.getItem('mounib_projects_list');
      if (persistedProjects) {
        setProjects(JSON.parse(persistedProjects));
      } else {
        localStorage.setItem('mounib_projects_list', JSON.stringify(DEFAULT_PROJECTS));
      }

      const persistedMessages = localStorage.getItem('mounib_messages_list');
      if (persistedMessages) {
        setMessages(JSON.parse(persistedMessages));
      } else {
        localStorage.setItem('mounib_messages_list', JSON.stringify([]));
      }
    } catch (e) {
      console.error("Load localStorage persistence failed:", e);
    }
  }, []);

  // Update localStorage when biography data model commits changes
  const handleBioChange = (updatedBio: BioInfo) => {
    setBio(updatedBio);
    localStorage.setItem('mounib_bio_info', JSON.stringify(updatedBio));
  };

  // Update localStorage when skills matrix modifies
  const handleSkillsChange = (updatedSkills: Skill[]) => {
    setSkills(updatedSkills);
    localStorage.setItem('mounib_skills_list', JSON.stringify(updatedSkills));
  };

  // Update localStorage when projects vector changes
  const handleProjectsChange = (updatedProjects: Project[]) => {
    setProjects(updatedProjects);
    localStorage.setItem('mounib_projects_list', JSON.stringify(updatedProjects));
  };

  // Update localStorage helper on messages inquiries
  const handleMessagesChange = (updatedMessages: ContactMessage[]) => {
    setMessages(updatedMessages);
    localStorage.setItem('mounib_messages_list', JSON.stringify(updatedMessages));
  };

  // Switch display between Admin Control board and Public Showcase View
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans antialiased text-sm">
      {isAdminOpen ? (
        <DashboardView
          bio={bio}
          setBio={handleBioChange}
          skills={skills}
          setSkills={handleSkillsChange}
          projects={projects}
          setProjects={handleProjectsChange}
          messages={messages}
          setMessages={handleMessagesChange}
          currentLocale={currentLocale}
          onClose={() => setIsAdminOpen(false)}
        />
      ) : (
        <PortfolioView
          bio={bio}
          skills={skills}
          projects={projects}
          messages={messages}
          setMessages={handleMessagesChange}
          currentLocale={currentLocale}
          setCurrentLocale={setCurrentLocale}
          onOpenAdmin={() => setIsAdminOpen(true)}
        />
      )}
    </div>
  );
}
