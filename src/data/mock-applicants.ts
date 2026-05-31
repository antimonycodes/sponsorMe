import type { Job } from '@/types';

export interface MockApplicant {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  title: string;
  location: string;
  experience: string;
  skills: string[];
  matchScore: number;
  status: 'new' | 'screening' | 'interview' | 'offer' | 'rejected';
  appliedAt: string;
  coverLetter: string;
  resumeUrl: string;
  profileSummary: string;
  education: string;
  portfolio?: string;
}

export interface JobWithApplicants {
  jobId: string;
  applicants: MockApplicant[];
  totalViews: number;
  totalApplications: number;
  conversionRate: number;
}

const applicantPool: MockApplicant[] = [
  {
    id: 'ap1', name: 'Sarah Chen', email: 'sarah.chen@gmail.com', title: 'Senior Frontend Engineer',
    location: 'San Francisco, CA', experience: '6 years', skills: ['React', 'TypeScript', 'Next.js', 'GraphQL'],
    matchScore: 95, status: 'interview', appliedAt: '2024-01-12',
    coverLetter: 'I am excited to apply for this role. With 6 years of experience building scalable React applications at companies like Stripe and Vercel, I bring deep expertise in component architecture, performance optimization, and design system development. I led the migration of a 200K LOC codebase to TypeScript, reducing runtime errors by 40%. I am passionate about creating exceptional user experiences and would love to bring my skills to your team.',
    resumeUrl: '/resumes/sarah-chen.pdf',
    profileSummary: 'Full-stack engineer specializing in React and TypeScript. Previously at Stripe and Vercel. Stanford CS graduate with a focus on HCI.',
    education: 'Stanford University — B.S. Computer Science',
    portfolio: 'sarahchen.dev',
  },
  {
    id: 'ap2', name: 'Marcus Johnson', email: 'marcus.j@outlook.com', title: 'DevOps Engineer',
    location: 'Austin, TX', experience: '8 years', skills: ['AWS', 'Docker', 'Kubernetes', 'Terraform', 'CI/CD'],
    matchScore: 88, status: 'screening', appliedAt: '2024-01-11',
    coverLetter: 'As a seasoned DevOps engineer with 8 years of experience, I have designed and maintained infrastructure serving millions of users. At my current role, I reduced deployment time by 75% through automated CI/CD pipelines and containerization. I am particularly drawn to this role because of the scale of your infrastructure challenges.',
    resumeUrl: '/resumes/marcus-johnson.pdf',
    profileSummary: 'Infrastructure and DevOps specialist. AWS Certified Solutions Architect. Built and scaled systems handling 50M+ requests per day.',
    education: 'Georgia Tech — M.S. Computer Science',
  },
  {
    id: 'ap3', name: 'Elena Rodriguez', email: 'elena.r@design.co', title: 'Product Designer',
    location: 'New York, NY', experience: '5 years', skills: ['Figma', 'Design Systems', 'User Research', 'Prototyping'],
    matchScore: 92, status: 'new', appliedAt: '2024-01-13',
    coverLetter: 'Design is about solving real problems for real people. Over the past 5 years, I have designed products used by millions, led design system initiatives, and conducted extensive user research. I believe that great design is invisible — it just works. I would love the opportunity to bring this philosophy to your product team.',
    resumeUrl: '/resumes/elena-rodriguez.pdf',
    profileSummary: 'Product designer with a passion for accessible, human-centered design. Previously at Airbnb and Figma. RISD graduate.',
    education: 'Rhode Island School of Design — B.F.A. Graphic Design',
    portfolio: 'elenarodriguez.design',
  },
  {
    id: 'ap4', name: 'James Kim', email: 'james.kim@proton.me', title: 'Full Stack Developer',
    location: 'Seattle, WA', experience: '4 years', skills: ['React', 'Node.js', 'PostgreSQL', 'Python'],
    matchScore: 90, status: 'offer', appliedAt: '2024-01-08',
    coverLetter: 'I am a full-stack developer who thrives at the intersection of frontend finesse and backend robustness. At my current company, I built a real-time collaboration feature used by 100K+ users and optimized our API response times by 60%. I am eager to tackle complex challenges at scale.',
    resumeUrl: '/resumes/james-kim.pdf',
    profileSummary: 'Full-stack developer passionate about building products that scale. 4 years of experience across startups and mid-size companies.',
    education: 'University of Washington — B.S. Software Engineering',
  },
  {
    id: 'ap5', name: 'Aisha Patel', email: 'aisha.patel@yahoo.com', title: 'Data Scientist',
    location: 'Chicago, IL', experience: '3 years', skills: ['Python', 'TensorFlow', 'SQL', 'Machine Learning'],
    matchScore: 78, status: 'rejected', appliedAt: '2024-01-06',
    coverLetter: 'With a strong foundation in statistics and machine learning, I have built predictive models that have driven significant business impact. At my current role, my recommendation engine increased user engagement by 25%. I am looking for a role where I can apply data science to solve meaningful problems.',
    resumeUrl: '/resumes/aisha-patel.pdf',
    profileSummary: 'Data scientist focused on ML and NLP. Published researcher in recommendation systems. MIT graduate.',
    education: 'MIT — M.S. Data Science',
  },
  {
    id: 'ap6', name: 'David Thompson', email: 'david.t@gmail.com', title: 'Backend Engineer',
    location: 'Denver, CO', experience: '7 years', skills: ['Go', 'PostgreSQL', 'Redis', 'gRPC', 'Microservices'],
    matchScore: 85, status: 'new', appliedAt: '2024-01-13',
    coverLetter: 'I have spent the last 7 years designing and building high-throughput backend systems. I am particularly experienced with Go and distributed architectures. At my current company, I redesigned our payment processing pipeline to handle 10x more transactions without additional infrastructure costs.',
    resumeUrl: '/resumes/david-thompson.pdf',
    profileSummary: 'Backend engineer specializing in distributed systems and Go. Passionate about performance and reliability engineering.',
    education: 'UC Berkeley — B.S. Computer Science',
  },
  {
    id: 'ap7', name: 'Lisa Wang', email: 'lisa.wang@email.com', title: 'Frontend Developer',
    location: 'Portland, OR', experience: '3 years', skills: ['React', 'Vue', 'CSS', 'Accessibility'],
    matchScore: 82, status: 'screening', appliedAt: '2024-01-10',
    coverLetter: 'As a frontend developer with a strong focus on accessibility and performance, I build interfaces that work for everyone. I have contributed to open-source design systems and am passionate about web standards. I would be thrilled to join a team that values craft and user experience.',
    resumeUrl: '/resumes/lisa-wang.pdf',
    profileSummary: 'Frontend developer and accessibility advocate. Active open-source contributor. Focus on performance and inclusive design.',
    education: 'Oregon State University — B.S. Computer Science',
  },
  {
    id: 'ap8', name: 'Robert Brown', email: 'rob.brown@outlook.com', title: 'Engineering Manager',
    location: 'Remote', experience: '10 years', skills: ['Leadership', 'System Design', 'React', 'Node.js', 'AWS'],
    matchScore: 91, status: 'interview', appliedAt: '2024-01-07',
    coverLetter: 'With a decade of engineering experience and 4 years in leadership, I have built and scaled engineering teams from 3 to 25+ members. I believe in servant leadership, technical excellence, and creating environments where engineers do their best work. I am excited about the opportunity to lead your growing engineering organization.',
    resumeUrl: '/resumes/robert-brown.pdf',
    profileSummary: 'Engineering manager with 10 years of experience. Led teams at Amazon and Datadog. Passionate about mentoring and scaling engineering culture.',
    education: 'Carnegie Mellon — M.S. Software Engineering',
  },
];

// Map applicants to specific jobs
export const jobApplicantsMap: JobWithApplicants[] = [
  {
    jobId: '1', // Senior Frontend Engineer
    applicants: [applicantPool[0], applicantPool[6], applicantPool[3]],
    totalViews: 1842, totalApplications: 3, conversionRate: 0.16,
  },
  {
    jobId: '2', // Product Designer
    applicants: [applicantPool[2]],
    totalViews: 1204, totalApplications: 1, conversionRate: 0.08,
  },
  {
    jobId: '3', // DevOps Engineer
    applicants: [applicantPool[1], applicantPool[5]],
    totalViews: 956, totalApplications: 2, conversionRate: 0.21,
  },
  {
    jobId: '4', // Full Stack Developer
    applicants: [applicantPool[3], applicantPool[0], applicantPool[6]],
    totalViews: 2310, totalApplications: 3, conversionRate: 0.13,
  },
  {
    jobId: '5', // Data Scientist
    applicants: [applicantPool[4]],
    totalViews: 678, totalApplications: 1, conversionRate: 0.15,
  },
  {
    jobId: '6', // Backend Engineer
    applicants: [applicantPool[5], applicantPool[7], applicantPool[1]],
    totalViews: 1567, totalApplications: 3, conversionRate: 0.19,
  },
];

export function getApplicantsForJob(jobId: string): JobWithApplicants | undefined {
  return jobApplicantsMap.find((j) => j.jobId === jobId);
}

export function getAllApplicantsByJob() {
  return jobApplicantsMap;
}
