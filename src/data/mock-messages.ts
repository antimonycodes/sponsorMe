export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
  read: boolean;
}

export interface Conversation {
  id: string;
  participantName: string;
  participantTitle: string;
  participantAvatar?: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  isOnline: boolean;
  jobTitle?: string;
  messages: Message[];
}

export const mockConversations: Conversation[] = [
  {
    id: 'c1',
    participantName: 'Sarah Chen',
    participantTitle: 'HR Manager at TechCorp',
    lastMessage: 'Great! We\'d love to schedule a follow-up interview. Are you available next Tuesday?',
    lastMessageTime: '10 min ago',
    unreadCount: 2,
    isOnline: true,
    jobTitle: 'Senior Frontend Engineer',
    messages: [
      { id: 'm1', senderId: 'them', text: 'Hi! Thank you for applying to the Senior Frontend Engineer position at TechCorp. We were impressed by your profile.', timestamp: '9:00 AM', read: true },
      { id: 'm2', senderId: 'me', text: 'Thank you so much! I\'m really excited about this opportunity. TechCorp\'s work on scalable design systems is exactly what I\'m passionate about.', timestamp: '9:15 AM', read: true },
      { id: 'm3', senderId: 'them', text: 'That\'s wonderful to hear! Your experience with React and TypeScript aligns perfectly with what we\'re looking for.', timestamp: '9:30 AM', read: true },
      { id: 'm4', senderId: 'them', text: 'We\'d like to move forward with a technical interview. Would you be comfortable with a live coding session?', timestamp: '9:32 AM', read: true },
      { id: 'm5', senderId: 'me', text: 'Absolutely! I\'d be happy to do a live coding session. I\'m most comfortable with React and TypeScript problems.', timestamp: '10:00 AM', read: true },
      { id: 'm6', senderId: 'them', text: 'Perfect. The session will be about 60 minutes — system design and a small React component build.', timestamp: '10:15 AM', read: true },
      { id: 'm7', senderId: 'me', text: 'Sounds great! When were you thinking?', timestamp: '10:20 AM', read: true },
      { id: 'm8', senderId: 'them', text: 'Great! We\'d love to schedule a follow-up interview. Are you available next Tuesday?', timestamp: '10:25 AM', read: false },
    ],
  },
  {
    id: 'c2',
    participantName: 'Marcus Johnson',
    participantTitle: 'Engineering Lead at CloudScale',
    lastMessage: 'I\'ve shared the offer letter details. Please review and let me know if you have questions.',
    lastMessageTime: '2 hours ago',
    unreadCount: 1,
    isOnline: false,
    jobTitle: 'Full Stack Developer',
    messages: [
      { id: 'm1', senderId: 'them', text: 'Hey! Thanks for going through our interview process. The team really enjoyed meeting you.', timestamp: 'Yesterday 2:00 PM', read: true },
      { id: 'm2', senderId: 'me', text: 'Thank you! I had a great time as well. The technical challenges were really engaging.', timestamp: 'Yesterday 2:30 PM', read: true },
      { id: 'm3', senderId: 'them', text: 'I\'m happy to let you know that we\'d like to extend an offer! 🎉', timestamp: 'Yesterday 3:00 PM', read: true },
      { id: 'm4', senderId: 'me', text: 'That\'s amazing news! I\'m very excited. Could you share the details?', timestamp: 'Yesterday 3:15 PM', read: true },
      { id: 'm5', senderId: 'them', text: 'I\'ve shared the offer letter details. Please review and let me know if you have questions.', timestamp: 'Today 8:00 AM', read: false },
    ],
  },
  {
    id: 'c3',
    participantName: 'Elena Rodriguez',
    participantTitle: 'Recruiter at DesignStudio',
    lastMessage: 'We\'d like to invite you for an onsite design challenge. It would be a half-day exercise.',
    lastMessageTime: '1 day ago',
    unreadCount: 0,
    isOnline: true,
    jobTitle: 'Product Designer',
    messages: [
      { id: 'm1', senderId: 'them', text: 'Hello! I\'m Elena from DesignStudio. We\'ve reviewed your portfolio and are very impressed!', timestamp: 'Mon 10:00 AM', read: true },
      { id: 'm2', senderId: 'me', text: 'Hi Elena! Thank you for reaching out. I\'ve admired DesignStudio\'s product work for a long time.', timestamp: 'Mon 11:00 AM', read: true },
      { id: 'm3', senderId: 'them', text: 'We\'d like to invite you for an onsite design challenge. It would be a half-day exercise.', timestamp: 'Tue 9:00 AM', read: true },
    ],
  },
  {
    id: 'c4',
    participantName: 'James Kim',
    participantTitle: 'CTO at DataMind AI',
    lastMessage: 'Looking forward to our sync tomorrow. I\'ll send the meeting link shortly.',
    lastMessageTime: '2 days ago',
    unreadCount: 0,
    isOnline: false,
    jobTitle: 'Data Scientist',
    messages: [
      { id: 'm1', senderId: 'them', text: 'Hi there! I wanted to personally reach out about the Data Scientist role at DataMind.', timestamp: 'Sat 3:00 PM', read: true },
      { id: 'm2', senderId: 'me', text: 'Hi James! I\'m very interested in the role. The ML pipeline work you\'re doing is fascinating.', timestamp: 'Sat 4:00 PM', read: true },
      { id: 'm3', senderId: 'them', text: 'Great to hear! Could we schedule a brief chat to discuss the role and your experience?', timestamp: 'Sun 10:00 AM', read: true },
      { id: 'm4', senderId: 'me', text: 'Absolutely! I\'m available most days this week. What works best for you?', timestamp: 'Sun 11:00 AM', read: true },
      { id: 'm5', senderId: 'them', text: 'Looking forward to our sync tomorrow. I\'ll send the meeting link shortly.', timestamp: 'Mon 9:00 AM', read: true },
    ],
  },
  {
    id: 'c5',
    participantName: 'Lisa Wang',
    participantTitle: 'Hiring Manager at FinanceFlow',
    lastMessage: 'Thank you for your interest. Unfortunately, we\'ve decided to proceed with other candidates.',
    lastMessageTime: '5 days ago',
    unreadCount: 0,
    isOnline: false,
    jobTitle: 'Backend Engineer',
    messages: [
      { id: 'm1', senderId: 'them', text: 'Thank you for applying to the Backend Engineer role at FinanceFlow.', timestamp: 'Last week', read: true },
      { id: 'm2', senderId: 'me', text: 'Thank you for the update. I really enjoyed learning about FinanceFlow\'s architecture.', timestamp: 'Last week', read: true },
      { id: 'm3', senderId: 'them', text: 'Thank you for your interest. Unfortunately, we\'ve decided to proceed with other candidates.', timestamp: 'Last week', read: true },
    ],
  },
];
