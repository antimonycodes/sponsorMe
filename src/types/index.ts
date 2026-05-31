// ─── User ────────────────────────────────────────────────
export type UserRole = 'admin' | 'employer' | 'seeker';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  title?: string;
  company?: string;
  bio?: string;
  skills?: string[];
  location?: string;
  createdAt: string;
}

// ─── Company ─────────────────────────────────────────────
export interface Company {
  id: string;
  name: string;
  logo: string;
  description: string;
  industry: string;
  size: string;
  location: string;
  website: string;
  openRoles: number;
  isHiring: boolean;
  founded: string;
  culture?: string[];
  benefits?: string[];
  techStack?: string[];
}

// ─── Job ─────────────────────────────────────────────────
export type JobType = 'Full-time' | 'Part-time' | 'Contract' | 'Freelance' | 'Internship';
export type ExperienceLevel = 'Entry' | 'Mid' | 'Senior' | 'Lead' | 'Executive';
export type JobStatus = 'active' | 'paused' | 'closed' | 'draft';

export interface SalaryRange {
  min: number;
  max: number;
  currency: string;
  period: 'year' | 'month' | 'hour';
}

export interface Job {
  id: string;
  title: string;
  company: Company;
  description: string;
  requirements: string[];
  responsibilities: string[];
  salary: SalaryRange;
  location: string;
  type: JobType;
  level: ExperienceLevel;
  skills: string[];
  benefits: string[];
  isRemote: boolean;
  status: JobStatus;
  postedAt: string;
  expiresAt: string;
  applicantCount: number;
  isFeatured: boolean;
}

// ─── Application ─────────────────────────────────────────
export type ApplicationStatus =
  | 'applied'
  | 'screening'
  | 'interview'
  | 'assessment'
  | 'offer'
  | 'hired'
  | 'rejected'
  | 'withdrawn';

export interface ApplicationStage {
  status: ApplicationStatus;
  date: string;
  note?: string;
}

export interface Application {
  id: string;
  jobId: string;
  job: Job;
  userId: string;
  status: ApplicationStatus;
  appliedAt: string;
  updatedAt: string;
  stages: ApplicationStage[];
  coverLetter?: string;
  resumeUrl?: string;
}

// ─── Testimonial ─────────────────────────────────────────
export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  quote: string;
  rating: number;
}

// ─── Category ────────────────────────────────────────────
export interface JobCategory {
  id: string;
  name: string;
  slug: string;
  icon: string;
  jobCount: number;
  description: string;
}

// ─── Analytics ───────────────────────────────────────────
export interface AnalyticsData {
  label: string;
  value: number;
}

export interface DashboardMetric {
  title: string;
  value: string | number;
  change: number;
  changeType: 'increase' | 'decrease';
  icon: string;
}

// ─── Notification ────────────────────────────────────────
export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  isRead: boolean;
  createdAt: string;
}
