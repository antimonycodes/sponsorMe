import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Users, Shield, Building2, Briefcase, MoreHorizontal, Ban, CheckCircle2, Clock } from 'lucide-react';
import { Card, Badge, Button } from '@/components/ui';

interface UserItem {
  id: string;
  name: string;
  email: string;
  role: 'seeker' | 'employer' | 'admin';
  status: 'active' | 'suspended' | 'pending';
  joined: string;
  company?: string;
  applications?: number;
  jobsPosted?: number;
}

const mockUsers: UserItem[] = [
  { id: '1', name: 'Sarah Chen', email: 'sarah@email.com', role: 'seeker', status: 'active', joined: '2024-01-05', applications: 12 },
  { id: '2', name: 'Marcus Johnson', email: 'marcus@techcorp.com', role: 'employer', status: 'active', joined: '2023-11-12', company: 'TechCorp', jobsPosted: 8 },
  { id: '3', name: 'Elena Rodriguez', email: 'elena@email.com', role: 'seeker', status: 'active', joined: '2024-01-10', applications: 5 },
  { id: '4', name: 'James Kim', email: 'james@cloudscale.io', role: 'employer', status: 'active', joined: '2023-12-01', company: 'CloudScale', jobsPosted: 15 },
  { id: '5', name: 'Aisha Patel', email: 'aisha@email.com', role: 'seeker', status: 'suspended', joined: '2023-10-20', applications: 0 },
  { id: '6', name: 'David Thompson', email: 'david@admin.joob.com', role: 'admin', status: 'active', joined: '2023-06-01' },
  { id: '7', name: 'Lisa Wang', email: 'lisa@email.com', role: 'seeker', status: 'pending', joined: '2024-01-14', applications: 0 },
  { id: '8', name: 'Robert Brown', email: 'robert@datamind.ai', role: 'employer', status: 'active', joined: '2024-01-02', company: 'DataMind', jobsPosted: 3 },
];

const roleIcon: Record<string, React.ReactNode> = { seeker: <Briefcase className="w-3.5 h-3.5" />, employer: <Building2 className="w-3.5 h-3.5" />, admin: <Shield className="w-3.5 h-3.5" /> };
const statusVariant: Record<string, 'success' | 'danger' | 'warning'> = { active: 'success', suspended: 'danger', pending: 'warning' };

export function UsersPage() {
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('all');

  const filtered = mockUsers.filter((u) => {
    if (search && !u.name.toLowerCase().includes(search.toLowerCase()) && !u.email.toLowerCase().includes(search.toLowerCase())) return false;
    if (roleFilter !== 'all' && u.role !== roleFilter) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-text-primary">Users</h2>
          <p className="text-sm text-text-secondary mt-1">{mockUsers.length} registered users on the platform</p>
        </div>
        <Button size="sm" icon={<Users className="w-4 h-4" />}>Export</Button>
      </div>

      <Card className="!p-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
            <input type="text" placeholder="Search users..." value={search} onChange={(e) => setSearch(e.target.value)}
              className="w-full h-10 pl-10 pr-4 bg-surface-hover rounded-xl text-sm placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-accent border border-transparent" />
          </div>
          <div className="flex gap-1.5">
            {['all', 'seeker', 'employer', 'admin'].map((r) => (
              <button key={r} onClick={() => setRoleFilter(r)}
                className={`px-3 py-1.5 text-xs rounded-lg border cursor-pointer capitalize transition-colors ${roleFilter === r ? 'bg-accent-light text-accent border-accent/30' : 'bg-white text-text-secondary border-border hover:border-text-muted'}`}>
                {r === 'all' ? 'All Roles' : r}
              </button>
            ))}
          </div>
        </div>
      </Card>

      <div className="space-y-3">
        {filtered.map((user, i) => (
          <motion.div key={user.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
            <Card hover className="!p-5">
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="w-11 h-11 rounded-full bg-accent-light flex items-center justify-center text-sm font-bold text-accent flex-shrink-0">
                  {user.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-semibold text-text-primary">{user.name}</h3>
                  <p className="text-xs text-text-muted">{user.email}</p>
                  {user.company && <p className="text-xs text-text-muted mt-0.5">{user.company}</p>}
                </div>
                <div className="flex items-center gap-4 flex-shrink-0">
                  <Badge variant="default" size="sm" className="flex items-center gap-1 capitalize">{roleIcon[user.role]}{user.role}</Badge>
                  <Badge variant={statusVariant[user.status]} size="sm" dot className="capitalize">{user.status}</Badge>
                  <div className="text-right hidden sm:block">
                    <p className="text-xs text-text-muted flex items-center gap-1"><Clock className="w-3 h-3" />Joined {new Date(user.joined).toLocaleDateString()}</p>
                    {user.applications !== undefined && <p className="text-xs text-text-muted">{user.applications} applications</p>}
                    {user.jobsPosted !== undefined && <p className="text-xs text-text-muted">{user.jobsPosted} jobs posted</p>}
                  </div>
                  <button className="p-1.5 text-text-muted hover:text-text-primary hover:bg-surface-hover rounded-lg cursor-pointer"><MoreHorizontal className="w-4 h-4" /></button>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
