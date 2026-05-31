import type { Job } from '@/types';
import { mockCompanies } from './mock-companies';

export const mockJobs: Job[] = [
  {
    id: '1', title: 'Senior Frontend Engineer', company: mockCompanies[0],
    description: 'Lead the development of our next-generation React-based platform. You will architect scalable UI systems, mentor junior engineers, and drive frontend best practices across the organization.',
    requirements: ['5+ years React/TypeScript experience', 'Strong system design skills', 'Experience with design systems', 'Performance optimization expertise'],
    responsibilities: ['Architect frontend systems', 'Lead code reviews', 'Mentor team members', 'Drive technical decisions'],
    salary: { min: 150000, max: 200000, currency: 'USD', period: 'year' },
    location: 'San Francisco, CA', type: 'Full-time', level: 'Senior',
    skills: ['React', 'TypeScript', 'GraphQL', 'Next.js', 'Tailwind CSS'],
    benefits: ['Health insurance', 'Stock options', 'Remote work', 'Learning budget'],
    isRemote: true, status: 'active', postedAt: '2025-05-20T10:00:00Z', expiresAt: '2025-06-20T10:00:00Z',
    applicantCount: 42, isFeatured: true,
  },
  {
    id: '2', title: 'Product Designer', company: mockCompanies[1],
    description: 'Shape the future of our design language and create world-class experiences for enterprise clients. Work closely with product and engineering teams.',
    requirements: ['4+ years product design', 'Figma expertise', 'Design systems experience', 'User research skills'],
    responsibilities: ['Create UI/UX designs', 'Conduct user research', 'Build design systems', 'Present to stakeholders'],
    salary: { min: 120000, max: 160000, currency: 'USD', period: 'year' },
    location: 'New York, NY', type: 'Full-time', level: 'Mid',
    skills: ['Figma', 'Prototyping', 'Design Systems', 'User Research', 'UI/UX'],
    benefits: ['Flexible hours', 'Design tools budget', 'Conference sponsorship'],
    isRemote: false, status: 'active', postedAt: '2025-05-18T10:00:00Z', expiresAt: '2025-06-18T10:00:00Z',
    applicantCount: 38, isFeatured: true,
  },
  {
    id: '3', title: 'DevOps Engineer', company: mockCompanies[2],
    description: 'Build and maintain cloud infrastructure at massive scale. Design CI/CD pipelines and ensure 99.99% uptime for critical services.',
    requirements: ['3+ years DevOps/SRE experience', 'Kubernetes expertise', 'IaC with Terraform', 'Monitoring and observability'],
    responsibilities: ['Manage cloud infrastructure', 'Design CI/CD pipelines', 'Incident response', 'Capacity planning'],
    salary: { min: 140000, max: 185000, currency: 'USD', period: 'year' },
    location: 'Seattle, WA', type: 'Full-time', level: 'Senior',
    skills: ['Kubernetes', 'Terraform', 'AWS', 'Docker', 'Prometheus'],
    benefits: ['Competitive salary', 'RSUs', '401k matching'],
    isRemote: true, status: 'active', postedAt: '2025-05-22T10:00:00Z', expiresAt: '2025-06-22T10:00:00Z',
    applicantCount: 29, isFeatured: true,
  },
  {
    id: '4', title: 'Full Stack Developer', company: mockCompanies[3],
    description: 'Build and scale fintech applications processing millions of transactions. Work across the full stack with TypeScript and modern frameworks.',
    requirements: ['3+ years full-stack experience', 'TypeScript proficiency', 'Database design', 'API development'],
    responsibilities: ['Develop full-stack features', 'Design APIs', 'Write tests', 'Code reviews'],
    salary: { min: 110000, max: 150000, currency: 'USD', period: 'year' },
    location: 'London, UK', type: 'Full-time', level: 'Mid',
    skills: ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'Redis'],
    benefits: ['Remote-friendly', 'Equity', 'Wellness stipend'],
    isRemote: true, status: 'active', postedAt: '2025-05-15T10:00:00Z', expiresAt: '2025-06-15T10:00:00Z',
    applicantCount: 56, isFeatured: true,
  },
  {
    id: '5', title: 'Machine Learning Engineer', company: mockCompanies[4],
    description: 'Develop and deploy ML models that power intelligent data analysis at scale. Research and implement state-of-the-art algorithms.',
    requirements: ['MS/PhD in CS or related', 'PyTorch/TensorFlow experience', 'Production ML systems', 'Strong Python skills'],
    responsibilities: ['Build ML models', 'Design data pipelines', 'Research new approaches', 'Deploy to production'],
    salary: { min: 160000, max: 220000, currency: 'USD', period: 'year' },
    location: 'Austin, TX', type: 'Full-time', level: 'Senior',
    skills: ['Python', 'PyTorch', 'MLOps', 'NLP', 'Computer Vision'],
    benefits: ['Conference budget', 'GPU credits', 'Publication support'],
    isRemote: true, status: 'active', postedAt: '2025-05-21T10:00:00Z', expiresAt: '2025-06-21T10:00:00Z',
    applicantCount: 33, isFeatured: true,
  },
  {
    id: '6', title: 'Backend Engineer', company: mockCompanies[5],
    description: 'Design and build the backend systems powering our IoT energy platform. Work with real-time data at massive scale.',
    requirements: ['4+ years backend development', 'Python expertise', 'Event-driven architecture', 'Database optimization'],
    responsibilities: ['Build backend services', 'Design APIs', 'Optimize performance', 'Maintain data pipelines'],
    salary: { min: 120000, max: 165000, currency: 'USD', period: 'year' },
    location: 'Berlin, Germany', type: 'Full-time', level: 'Mid',
    skills: ['Python', 'FastAPI', 'PostgreSQL', 'Kafka', 'Docker'],
    benefits: ['Bike stipend', 'Carbon offset', 'Sabbatical program'],
    isRemote: false, status: 'active', postedAt: '2025-05-19T10:00:00Z', expiresAt: '2025-06-19T10:00:00Z',
    applicantCount: 27, isFeatured: false,
  },
  {
    id: '7', title: 'Mobile Developer (React Native)', company: mockCompanies[6],
    description: 'Build cross-platform mobile applications for our telemedicine platform used by millions of patients.',
    requirements: ['3+ years React Native', 'iOS and Android knowledge', 'Performance optimization', 'Healthcare app experience a plus'],
    responsibilities: ['Develop mobile features', 'Optimize performance', 'Write unit tests', 'Collaborate with designers'],
    salary: { min: 130000, max: 170000, currency: 'USD', period: 'year' },
    location: 'Boston, MA', type: 'Full-time', level: 'Mid',
    skills: ['React Native', 'TypeScript', 'iOS', 'Android', 'GraphQL'],
    benefits: ['Health insurance', 'Mental health support', 'Flexible scheduling'],
    isRemote: true, status: 'active', postedAt: '2025-05-17T10:00:00Z', expiresAt: '2025-06-17T10:00:00Z',
    applicantCount: 31, isFeatured: false,
  },
  {
    id: '8', title: 'Engineering Manager', company: mockCompanies[7],
    description: 'Lead a team of 8-12 engineers building our streaming infrastructure. Drive technical strategy and team growth.',
    requirements: ['7+ years engineering experience', '2+ years management', 'Distributed systems knowledge', 'Strong communication skills'],
    responsibilities: ['Lead engineering team', 'Set technical direction', 'Hire and mentor engineers', 'Manage projects'],
    salary: { min: 180000, max: 240000, currency: 'USD', period: 'year' },
    location: 'Los Angeles, CA', type: 'Full-time', level: 'Lead',
    skills: ['Engineering Management', 'System Design', 'Agile', 'Hiring', 'Mentorship'],
    benefits: ['Free subscriptions', 'Studio access', 'Content creation budget'],
    isRemote: false, status: 'active', postedAt: '2025-05-16T10:00:00Z', expiresAt: '2025-06-16T10:00:00Z',
    applicantCount: 19, isFeatured: false,
  },
];

export function formatSalary(salary: Job['salary']): string {
  const formatter = new Intl.NumberFormat('en-US', { style: 'currency', currency: salary.currency, maximumFractionDigits: 0 });
  return `${formatter.format(salary.min)} - ${formatter.format(salary.max)}`;
}

export function getTimeAgo(dateStr: string): string {
  const now = new Date();
  const date = new Date(dateStr);
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7) return `${diffDays}d ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)}w ago`;
  return `${Math.floor(diffDays / 30)}mo ago`;
}
