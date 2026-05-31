import type { Company } from '@/types';

export const mockCompanies: Company[] = [
  {
    id: '1', name: 'TechCorp', logo: '', description: 'Building the future of enterprise software with AI-powered solutions.',
    industry: 'Technology', size: '1,000-5,000', location: 'San Francisco, CA', website: 'https://techcorp.example.com',
    openRoles: 24, isHiring: true, founded: '2015',
    culture: ['Innovation-driven', 'Remote-first', 'Flat hierarchy'],
    benefits: ['Unlimited PTO', 'Health insurance', 'Stock options', 'Learning budget'],
    techStack: ['React', 'Node.js', 'Python', 'AWS'],
  },
  {
    id: '2', name: 'DesignStudio', logo: '', description: 'World-class design consultancy for Fortune 500 brands.',
    industry: 'Design', size: '200-500', location: 'New York, NY', website: 'https://designstudio.example.com',
    openRoles: 12, isHiring: true, founded: '2018',
    culture: ['Creative freedom', 'Collaboration', 'Diversity-first'],
    benefits: ['Flexible hours', 'Design tools budget', 'Conference sponsorship'],
    techStack: ['Figma', 'React', 'Framer', 'Webflow'],
  },
  {
    id: '3', name: 'CloudScale', logo: '', description: 'Enterprise cloud infrastructure powering millions of applications.',
    industry: 'Cloud Computing', size: '5,000-10,000', location: 'Seattle, WA', website: 'https://cloudscale.example.com',
    openRoles: 45, isHiring: true, founded: '2012',
    culture: ['Engineering excellence', 'Customer obsession', 'Data-driven'],
    benefits: ['Competitive salary', 'RSUs', '401k matching', 'Parental leave'],
    techStack: ['Go', 'Kubernetes', 'Terraform', 'gRPC'],
  },
  {
    id: '4', name: 'FinanceFlow', logo: '', description: 'Modern fintech revolutionizing payments and treasury management.',
    industry: 'Fintech', size: '500-1,000', location: 'London, UK', website: 'https://financeflow.example.com',
    openRoles: 18, isHiring: true, founded: '2019',
    culture: ['Move fast', 'Security-first', 'Transparent'],
    benefits: ['Remote-friendly', 'Equity', 'Wellness stipend'],
    techStack: ['TypeScript', 'Rust', 'PostgreSQL', 'Kafka'],
  },
  {
    id: '5', name: 'DataMind', logo: '', description: 'AI and ML platform helping companies unlock data insights.',
    industry: 'Artificial Intelligence', size: '200-500', location: 'Austin, TX', website: 'https://datamind.example.com',
    openRoles: 15, isHiring: true, founded: '2020',
    culture: ['Research-oriented', 'Open source', 'Learning culture'],
    benefits: ['Conference budget', 'GPU credits', 'Publication support'],
    techStack: ['Python', 'PyTorch', 'Spark', 'Kubernetes'],
  },
  {
    id: '6', name: 'GreenEnergy', logo: '', description: 'Clean energy tech accelerating sustainable power transition.',
    industry: 'CleanTech', size: '1,000-5,000', location: 'Berlin, Germany', website: 'https://greenenergy.example.com',
    openRoles: 22, isHiring: true, founded: '2016',
    culture: ['Mission-driven', 'Sustainability', 'Impact-focused'],
    benefits: ['Bike stipend', 'Carbon offset', 'Sabbatical program'],
    techStack: ['Python', 'React', 'IoT', 'TensorFlow'],
  },
  {
    id: '7', name: 'HealthPlus', logo: '', description: 'Digital health platform for seamless telemedicine experiences.',
    industry: 'HealthTech', size: '500-1,000', location: 'Boston, MA', website: 'https://healthplus.example.com',
    openRoles: 20, isHiring: true, founded: '2017',
    culture: ['Patient-first', 'HIPAA-compliant', 'Empathy-driven'],
    benefits: ['Health insurance', 'Mental health support', 'Flexible scheduling'],
    techStack: ['React Native', 'Node.js', 'FHIR', 'AWS'],
  },
  {
    id: '8', name: 'MediaPulse', logo: '', description: 'Next-gen media streaming for major content networks.',
    industry: 'Media', size: '1,000-5,000', location: 'Los Angeles, CA', website: 'https://mediapulse.example.com',
    openRoles: 16, isHiring: true, founded: '2014',
    culture: ['Creative tech', 'Scale-thinking', 'User-centric'],
    benefits: ['Free subscriptions', 'Studio access', 'Content creation budget'],
    techStack: ['Elixir', 'React', 'CDN', 'FFmpeg'],
  },
  {
    id: '9', name: 'SecureNet', logo: '', description: 'Cybersecurity protecting enterprises with zero-trust architecture.',
    industry: 'Cybersecurity', size: '500-1,000', location: 'Washington, DC', website: 'https://securenet.example.com',
    openRoles: 14, isHiring: true, founded: '2013',
  },
  {
    id: '10', name: 'EduLearn', logo: '', description: 'EdTech making quality education accessible via AI learning paths.',
    industry: 'EdTech', size: '200-500', location: 'Toronto, Canada', website: 'https://edulearn.example.com',
    openRoles: 10, isHiring: true, founded: '2021',
  },
  {
    id: '11', name: 'LogiTrack', logo: '', description: 'Supply chain visibility platform for global commerce.',
    industry: 'Logistics', size: '1,000-5,000', location: 'Singapore', website: 'https://logitrack.example.com',
    openRoles: 19, isHiring: true, founded: '2016',
  },
  {
    id: '12', name: 'SpaceIO', logo: '', description: 'Satellite communication systems for global connectivity.',
    industry: 'Space Tech', size: '100-200', location: 'Denver, CO', website: 'https://spaceio.example.com',
    openRoles: 8, isHiring: true, founded: '2022',
  },
];

export function getCompanyInitials(name: string): string {
  return name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
}

export function getCompanyColor(id: string): string {
  const colors = [
    'bg-amber-100 text-amber-700', 'bg-emerald-100 text-emerald-700',
    'bg-violet-100 text-violet-700', 'bg-amber-100 text-amber-700',
    'bg-rose-100 text-rose-700', 'bg-cyan-100 text-cyan-700',
    'bg-indigo-100 text-indigo-700', 'bg-orange-100 text-orange-700',
    'bg-teal-100 text-teal-700', 'bg-pink-100 text-pink-700',
    'bg-sky-100 text-sky-700', 'bg-lime-100 text-lime-700',
  ];
  return colors[parseInt(id, 10) % colors.length] || colors[0];
}
