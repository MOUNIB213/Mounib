export interface Project {
  id: string;
  title: string;
  titleAr: string;
  description: string;
  descriptionAr: string;
  category: 'AI' | 'Python' | 'Web' | 'Telegram';
  tags: string[];
  imageUrl?: string;
  demoUrl?: string;
  githubUrl?: string;
}

export interface Skill {
  id: string;
  name: string;
  category: 'AI' | 'Python' | 'Web' | 'Telegram' | 'Database' | 'Other';
  level: number; // 0 to 100
  iconName: string; // Name of Lucide icon
}

export interface BioInfo {
  name: string;
  nameAr: string;
  title: string;
  titleAr: string;
  summary: string;
  summaryAr: string;
  email: string;
  telegram: string;
  github: string;
  avatarUrl: string;
}

export interface ContactMessage {
  id: string;
  senderName: string;
  senderEmail: string;
  subject: string;
  message: string;
  date: string;
  read: boolean;
}
