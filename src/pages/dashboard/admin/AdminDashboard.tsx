import { motion } from 'framer-motion';
import { BarChart, Bar, LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Users, Briefcase, Building2, DollarSign, ArrowUpRight, ArrowDownRight, Activity } from 'lucide-react';
import { Card, Badge } from '@/components/ui';
import { useAuthStore } from '@/store/authStore';

const stats = [
  { label: 'Total Users', value: '24,847', change: '+12%', up: true, icon: Users, color: 'text-accent bg-accent-light' },
  { label: 'Active Jobs', value: '3,219', change: '+8%', up: true, icon: Briefcase, color: 'text-emerald-600 bg-emerald-50' },
  { label: 'Companies', value: '1,482', change: '+5%', up: true, icon: Building2, color: 'text-violet-600 bg-violet-50' },
  { label: 'Revenue', value: '$284K', change: '+22%', up: true, icon: DollarSign, color: 'text-amber-600 bg-amber-50' },
];

const growthData = Array.from({ length: 12 }, (_, i) => ({
  name: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][i],
  users: Math.floor(1000 + i * 400 + Math.random() * 300),
  jobs: Math.floor(200 + i * 80 + Math.random() * 100),
}));

const revenueData = Array.from({ length: 7 }, (_, i) => ({
  name: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i],
  revenue: Math.floor(3000 + Math.random() * 5000),
}));

const activityLog = [
  { action: 'New company registered', detail: 'SpaceIO Inc.', time: '5 min ago', type: 'info' },
  { action: 'Job flagged for review', detail: 'Suspicious posting #4281', time: '22 min ago', type: 'warning' },
  { action: 'User suspended', detail: 'spam_account@fake.com', time: '1 hour ago', type: 'danger' },
  { action: 'New employer verified', detail: 'HealthPlus Corp', time: '3 hours ago', type: 'success' },
  { action: 'Payout processed', detail: '$12,400 to premium plan', time: '5 hours ago', type: 'info' },
];

const typeColor: Record<string, string> = {
  info: 'default', warning: 'warning', danger: 'danger', success: 'success',
};

const anim = (i: number) => ({
  initial: { opacity: 0, y: 12 } as const,
  animate: { opacity: 1, y: 0 } as const,
  transition: { duration: 0.3, delay: i * 0.05 },
});

export function AdminDashboard() {
  const user = useAuthStore((s) => s.user);

  return (
    <div className="space-y-8">
      <motion.div {...anim(0)}>
        <h2 className="text-2xl font-bold text-text-primary">Platform Overview</h2>
        <p className="text-sm text-text-secondary mt-1">Welcome back, {user?.name?.split(' ')[0]}</p>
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
                <span className={`flex items-center gap-0.5 text-xs font-medium ${stat.up ? 'text-success' : 'text-danger'}`}>
                  {stat.up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                  {stat.change}
                </span>
              </div>
              <p className="text-2xl font-bold text-text-primary">{stat.value}</p>
              <p className="text-xs text-text-muted mt-1">{stat.label}</p>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Growth Chart */}
        <motion.div {...anim(5)} className="lg:col-span-2">
          <Card>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-base font-semibold text-text-primary">Platform Growth</h3>
              <Badge variant="default" size="sm">Last 12 months</Badge>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={growthData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" vertical={false} />
                  <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: '#fff', border: '1px solid #E5E7EB', borderRadius: '12px', fontSize: '12px' }} />
                  <Area type="monotone" dataKey="users" stroke="#B07C3A" fill="#FBF1DE" strokeWidth={2} />
                  <Area type="monotone" dataKey="jobs" stroke="#16A34A" fill="#DCFCE7" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </motion.div>

        {/* Revenue */}
        <motion.div {...anim(6)}>
          <Card>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-semibold text-text-primary">Revenue</h3>
              <Badge variant="success" size="sm">+22%</Badge>
            </div>
            <p className="text-3xl font-bold text-text-primary mb-1">$284,200</p>
            <p className="text-xs text-text-muted mb-4">This month</p>
            <div className="h-32">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={revenueData}>
                  <Bar dataKey="revenue" fill="#B07C3A" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </motion.div>
      </div>

      {/* Activity Log */}
      <motion.div {...anim(7)}>
        <Card padding="none">
          <div className="flex items-center justify-between p-5 pb-3">
            <h3 className="text-base font-semibold text-text-primary flex items-center gap-2">
              <Activity className="w-4 h-4 text-text-muted" /> Activity Log
            </h3>
          </div>
          <div className="divide-y divide-border">
            {activityLog.map((log, i) => (
              <div key={i} className="flex items-center gap-4 px-5 py-3.5">
                <Badge variant={typeColor[log.type] as 'default' | 'warning' | 'danger' | 'success'} size="sm" dot>
                  {log.type}
                </Badge>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-text-primary">{log.action}</p>
                  <p className="text-xs text-text-muted">{log.detail}</p>
                </div>
                <span className="text-xs text-text-muted whitespace-nowrap">{log.time}</span>
              </div>
            ))}
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
