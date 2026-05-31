import { motion } from 'framer-motion';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Briefcase, Users, Eye, TrendingUp, ArrowUpRight, Clock } from 'lucide-react';
import { Card, Badge } from '@/components/ui';
import { useAuthStore } from '@/store/authStore';

const stats = [
  { label: 'Active Jobs', value: '8', change: '+2', icon: Briefcase, color: 'text-accent bg-accent-light' },
  { label: 'Total Applicants', value: '247', change: '+34', icon: Users, color: 'text-emerald-600 bg-emerald-50' },
  { label: 'Total Views', value: '3.2K', change: '+18%', icon: Eye, color: 'text-violet-600 bg-violet-50' },
  { label: 'Hire Rate', value: '24%', change: '+5%', icon: TrendingUp, color: 'text-amber-600 bg-amber-50' },
];

const weeklyData = [
  { name: 'Mon', views: 120, apps: 34 },
  { name: 'Tue', views: 180, apps: 52 },
  { name: 'Wed', views: 160, apps: 48 },
  { name: 'Thu', views: 240, apps: 72 },
  { name: 'Fri', views: 210, apps: 65 },
  { name: 'Sat', views: 80, apps: 20 },
  { name: 'Sun', views: 60, apps: 15 },
];

const pipelineData = [
  { name: 'Applied', value: 120, color: '#9CA3AF' },
  { name: 'Screening', value: 64, color: '#B07C3A' },
  { name: 'Interview', value: 28, color: '#C9944E' },
  { name: 'Offer', value: 8, color: '#16A34A' },
];

const recentApplicants = [
  { name: 'Sarah Chen', role: 'Senior Frontend', time: '2h ago', status: 'New' },
  { name: 'Marcus Johnson', role: 'DevOps Engineer', time: '4h ago', status: 'Screening' },
  { name: 'Elena Rodriguez', role: 'Product Designer', time: '1d ago', status: 'Interview' },
  { name: 'James Kim', role: 'Full Stack Dev', time: '2d ago', status: 'Offer' },
];

const statusColor: Record<string, string> = {
  New: 'accent', Screening: 'warning', Interview: 'accent', Offer: 'success',
};

const anim = (i: number) => ({
  initial: { opacity: 0, y: 12 } as const,
  animate: { opacity: 1, y: 0 } as const,
  transition: { duration: 0.3, delay: i * 0.05 },
});

export function EmployerDashboard() {
  const user = useAuthStore((s) => s.user);

  return (
    <div className="space-y-8">
      <motion.div {...anim(0)}>
        <h2 className="text-2xl font-bold text-text-primary">Welcome back, {user?.name?.split(' ')[0]} 👋</h2>
        <p className="text-sm text-text-secondary mt-1">Your hiring pipeline at a glance</p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div key={stat.label} {...anim(i + 1)}>
            <Card hover className="!p-5">
              <div className="flex items-center justify-between mb-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${stat.color}`}>
                  <stat.icon className="w-5 h-5" />
                </div>
                <Badge variant="success" size="sm">{stat.change}</Badge>
              </div>
              <p className="text-2xl font-bold text-text-primary">{stat.value}</p>
              <p className="text-xs text-text-muted mt-1">{stat.label}</p>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Chart */}
        <motion.div {...anim(5)} className="lg:col-span-2">
          <Card>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-base font-semibold text-text-primary">Views & Applications</h3>
              <Badge variant="default" size="sm">This week</Badge>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklyData} barGap={4}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" vertical={false} />
                  <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: '#fff', border: '1px solid #E5E7EB', borderRadius: '12px', fontSize: '12px' }} />
                  <Bar dataKey="views" fill="#FBF1DE" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="apps" fill="#B07C3A" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </motion.div>

        {/* Pipeline */}
        <motion.div {...anim(6)}>
          <Card>
            <h3 className="text-base font-semibold text-text-primary mb-4">Hiring Pipeline</h3>
            <div className="h-48 flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={pipelineData} cx="50%" cy="50%" innerRadius={50} outerRadius={75} paddingAngle={3} dataKey="value">
                    {pipelineData.map((entry, idx) => (
                      <Cell key={idx} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ borderRadius: '12px', fontSize: '12px' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-2">
              {pipelineData.map((item) => (
                <div key={item.name} className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ background: item.color }} />
                  <span className="text-xs text-text-muted">{item.name}</span>
                  <span className="text-xs font-semibold text-text-primary ml-auto">{item.value}</span>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>

      {/* Recent Applicants */}
      <motion.div {...anim(7)}>
        <Card padding="none">
          <div className="flex items-center justify-between p-5 pb-3">
            <h3 className="text-base font-semibold text-text-primary">Recent Applicants</h3>
            <a href="/dashboard/applicants" className="text-xs font-medium text-accent hover:text-accent-hover">View all</a>
          </div>
          <div className="divide-y divide-border">
            {recentApplicants.map((a, i) => (
              <div key={i} className="flex items-center gap-4 px-5 py-3.5 hover:bg-surface-hover transition-colors">
                <div className="w-9 h-9 rounded-full bg-accent-light flex items-center justify-center text-xs font-bold text-accent">
                  {a.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-text-primary">{a.name}</p>
                  <p className="text-xs text-text-muted">{a.role}</p>
                </div>
                <Badge variant={statusColor[a.status] as 'accent' | 'warning' | 'success'} size="sm" dot>{a.status}</Badge>
                <span className="text-xs text-text-muted flex items-center gap-1 hidden sm:flex"><Clock className="w-3 h-3" />{a.time}</span>
              </div>
            ))}
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
