import { motion } from 'framer-motion';
import { Briefcase, FileText, Bookmark, TrendingUp, Clock, ArrowUpRight, MapPin } from 'lucide-react';
import { Card, Badge, Button, Avatar } from '@/components/ui';
import { useAuthStore } from '@/store/authStore';
import { useJobsStore } from '@/store/jobsStore';
import { mockJobs, formatSalary, getTimeAgo } from '@/data/mock-jobs';
import { getCompanyInitials, getCompanyColor } from '@/data/mock-companies';
import { Link } from 'react-router-dom';

const statCards = [
  { label: 'Applied', value: '12', change: '+3 this week', icon: FileText, color: 'text-accent bg-accent-light' },
  { label: 'Interviews', value: '4', change: '2 upcoming', icon: Clock, color: 'text-emerald-600 bg-emerald-50' },
  { label: 'Saved Jobs', value: '28', change: '+5 new matches', icon: Bookmark, color: 'text-violet-600 bg-violet-50' },
  { label: 'Profile Views', value: '142', change: '+18% this week', icon: TrendingUp, color: 'text-amber-600 bg-amber-50' },
];

const recentActivity = [
  { action: 'Applied to', target: 'Senior Frontend Engineer', company: 'TechCorp', time: '2 hours ago' },
  { action: 'Saved', target: 'Product Designer', company: 'DesignStudio', time: '5 hours ago' },
  { action: 'Interview scheduled', target: 'Full Stack Developer', company: 'FinanceFlow', time: '1 day ago' },
  { action: 'Application viewed', target: 'DevOps Engineer', company: 'CloudScale', time: '2 days ago' },
];

const anim = (i: number) => ({
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.3, delay: i * 0.05 },
});

export function SeekerDashboard() {
  const user = useAuthStore((s) => s.user);
  const savedJobs = useJobsStore((s) => s.savedJobs);
  const recommended = mockJobs.slice(0, 4);

  return (
    <div className="space-y-8">
      {/* Greeting */}
      <motion.div {...anim(0)}>
        <h2 className="text-2xl font-bold text-text-primary">
          Welcome back, {user?.name?.split(' ')[0]} 👋
        </h2>
        <p className="text-sm text-text-secondary mt-1">
          Here's what's happening with your job search
        </p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat, i) => (
          <motion.div key={stat.label} {...anim(i + 1)}>
            <Card hover className="!p-5">
              <div className="flex items-center justify-between mb-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${stat.color}`}>
                  <stat.icon className="w-5 h-5" />
                </div>
                <ArrowUpRight className="w-4 h-4 text-text-muted" />
              </div>
              <p className="text-2xl font-bold text-text-primary">{stat.value}</p>
              <p className="text-xs text-text-muted mt-1">{stat.change}</p>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recommended Jobs */}
        <motion.div {...anim(5)} className="lg:col-span-2">
          <Card padding="none">
            <div className="flex items-center justify-between p-5 pb-3">
              <h3 className="text-base font-semibold text-text-primary">Recommended for You</h3>
              <Link to="/dashboard/jobs" className="text-xs font-medium text-accent hover:text-accent-hover">
                View all
              </Link>
            </div>
            <div className="divide-y divide-border">
              {recommended.map((job) => (
                <Link
                  key={job.id}
                  to={`/jobs/${job.id}`}
                  className="flex items-center gap-4 px-5 py-4 hover:bg-surface-hover transition-colors"
                >
                  <div className={`w-10 h-10 rounded-lg flex-shrink-0 flex items-center justify-center text-xs font-bold ${getCompanyColor(job.company.id)}`}>
                    {getCompanyInitials(job.company.name)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-text-primary truncate">{job.title}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-xs text-text-muted">{job.company.name}</span>
                      <span className="text-xs text-text-muted flex items-center gap-0.5">
                        <MapPin className="w-3 h-3" />{job.location}
                      </span>
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0 hidden sm:block">
                    <p className="text-xs font-semibold text-text-primary">{formatSalary(job.salary)}</p>
                    <p className="text-xs text-text-muted">{getTimeAgo(job.postedAt)}</p>
                  </div>
                </Link>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Profile Completion */}
          <motion.div {...anim(6)}>
            <Card>
              <h3 className="text-base font-semibold text-text-primary mb-4">Profile Strength</h3>
              <div className="relative h-2 bg-border rounded-full overflow-hidden mb-3">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: '72%' }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  className="absolute inset-y-0 left-0 bg-accent rounded-full"
                />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-text-muted">72% complete</span>
                <Link to="/dashboard/settings">
                  <Button variant="ghost" size="sm">Complete</Button>
                </Link>
              </div>
            </Card>
          </motion.div>

          {/* Recent Activity */}
          <motion.div {...anim(7)}>
            <Card padding="none">
              <div className="p-5 pb-3">
                <h3 className="text-base font-semibold text-text-primary">Recent Activity</h3>
              </div>
              <div className="divide-y divide-border">
                {recentActivity.map((act, i) => (
                  <div key={i} className="px-5 py-3">
                    <p className="text-sm text-text-primary">
                      <span className="text-text-muted">{act.action}</span>{' '}
                      <span className="font-medium">{act.target}</span>
                    </p>
                    <p className="text-xs text-text-muted mt-0.5">{act.company} · {act.time}</p>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>

          {/* Saved Count */}
          <motion.div {...anim(8)}>
            <Card className="bg-accent-light border-accent/20">
              <div className="flex items-center gap-3">
                <Bookmark className="w-5 h-5 text-accent" />
                <div>
                  <p className="text-sm font-semibold text-accent">{savedJobs.length} saved jobs</p>
                  <p className="text-xs text-accent/70">Review your bookmarked positions</p>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
