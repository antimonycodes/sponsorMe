export type NotificationType = 'application' | 'interview' | 'message' | 'offer' | 'system' | 'reminder' | 'rejection';

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  time: string;
  read: boolean;
  actionUrl?: string;
  avatar?: string;
  sender?: string;
}

export const mockNotifications: Notification[] = [
  {
    id: 'n1', type: 'interview', title: 'Interview Scheduled',
    message: 'Your interview for Senior Frontend Engineer at TechCorp has been scheduled for Jan 18 at 2:00 PM PST.',
    time: '10 minutes ago', read: false, actionUrl: '/dashboard/applications', sender: 'TechCorp HR',
  },
  {
    id: 'n2', type: 'message', title: 'New Message',
    message: 'Sarah Chen sent you a message about the DevOps Engineer position.',
    time: '25 minutes ago', read: false, actionUrl: '/dashboard/messages', sender: 'Sarah Chen',
  },
  {
    id: 'n3', type: 'application', title: 'Application Viewed',
    message: 'DesignStudio has viewed your application for Product Designer.',
    time: '1 hour ago', read: false, sender: 'DesignStudio',
  },
  {
    id: 'n4', type: 'offer', title: 'Offer Received! 🎉',
    message: 'Congratulations! CloudScale has extended an offer for Full Stack Developer. Review the details.',
    time: '3 hours ago', read: false, actionUrl: '/dashboard/applications', sender: 'CloudScale',
  },
  {
    id: 'n5', type: 'reminder', title: 'Interview Tomorrow',
    message: 'Reminder: You have an interview with DataMind AI for Data Scientist tomorrow at 10:00 AM.',
    time: '5 hours ago', read: true, sender: 'SponsorMe',
  },
  {
    id: 'n6', type: 'application', title: 'New Applicant',
    message: 'Elena Rodriguez applied for your Product Designer position. Match score: 92%.',
    time: '6 hours ago', read: true, actionUrl: '/dashboard/applicants', sender: 'Elena Rodriguez',
  },
  {
    id: 'n7', type: 'system', title: 'Profile Update Suggested',
    message: 'Adding more skills to your profile can increase your visibility by up to 40%.',
    time: '1 day ago', read: true, actionUrl: '/dashboard/settings', sender: 'SponsorMe',
  },
  {
    id: 'n8', type: 'message', title: 'New Message',
    message: 'Marcus Johnson replied to your conversation about the Backend Engineer role.',
    time: '1 day ago', read: true, actionUrl: '/dashboard/messages', sender: 'Marcus Johnson',
  },
  {
    id: 'n9', type: 'rejection', title: 'Application Update',
    message: 'Unfortunately, FinanceFlow has decided to move forward with other candidates for the Analyst role.',
    time: '2 days ago', read: true, sender: 'FinanceFlow',
  },
  {
    id: 'n10', type: 'interview', title: 'Interview Feedback',
    message: 'Your interviewer at TechCorp has submitted positive feedback. Next steps will follow shortly.',
    time: '2 days ago', read: true, sender: 'TechCorp',
  },
  {
    id: 'n11', type: 'system', title: 'Weekly Job Digest',
    message: '14 new jobs matching your profile were posted this week. Browse your personalized recommendations.',
    time: '3 days ago', read: true, actionUrl: '/dashboard/jobs', sender: 'SponsorMe',
  },
  {
    id: 'n12', type: 'application', title: 'Application Shortlisted',
    message: 'Great news! Your application for Backend Engineer at CloudScale has been shortlisted.',
    time: '4 days ago', read: true, sender: 'CloudScale',
  },
];
