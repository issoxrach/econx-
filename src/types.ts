export type NavSection = 'home' | 'about' | 'leaders' | 'activities' | 'news' | 'contact';

export interface SiteContent {
  heroTitle: string;
  heroSubtitle: string;
  heroBadge: string;
  aboutHeading: string;
  aboutStory: string;
  aboutMission: string;
  contactEmail: string;
  contactPhone: string;
  contactAddress: string;
  facebookUrl: string;
  linkedinUrl: string;
  instagramUrl: string;
}

export interface ClubLeader {
  id: string;
  name: string;
  role: string;
  department: string;
  year?: string;
  bio: string;
  image: string;
  email?: string;
  linkedin?: string;
  isFacultyAdvisor?: boolean;
}

export interface ActivityCardData {
  id: string;
  title: string;
  subtitle: string;
  category: 'dialogue' | 'field-trip' | 'workshop' | 'event';
  categoryLabel: string;
  description: string;
  image: string;
  date?: string;
  location?: string;
  highlights: string[];
  keyTakeaways: string;
}

export interface NewsArticle {
  id: string;
  title: string;
  category: 'Announcement' | 'Event' | 'Achievement' | 'Field Trip';
  date: string;
  author: string;
  summary: string;
  content: string;
  imageUrl?: string;
  isPinned?: boolean;
  createdAt: string;
}

export interface JoinFormData {
  id?: string;
  firstName?: string;
  lastName?: string;
  fullName: string;
  email: string;
  phone: string;
  universityId: string;
  department: string;
  academicYear: string;
  primaryInterest?: string;
  motivation: string;
  submittedAt?: string;
  status?: 'Pending' | 'Approved' | 'Rejected';
}

