import { motion } from 'framer-motion';
import { BarChart, Bar, LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp, Eye, FileText, Target, Users, ArrowUpRight } from 'lucide-react';
import { Card, Badge } from '@/components/ui';

const monthlyData = Array.from({ length: 6 }, (_, i) => ({
  name: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'][i],
  views: Math.floor(800 + i * 300 + Math.random() * 200),
  applications: Math.floor(200 + i * 80 + Math.random() * 100),
  hires: Math.floor(10 + i * 5 + Math.random() * 8),
}));

const metrics = [
  { icon: Eye, label: 'Total Views', value: '48.2K', change: '+18%' },
  { icon: FileText, label: 'Applications', value: '3,847', change: '+24%' },
  { icon: Target, label: 'Conversion', value: '8.2%', change: '+3.1%' },
  { icon: Users, label: 'Hires', value: '142', change: '+12%' },
];

export function AnalyticsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-text-primary">Analytics</h2>
        <p className="text-sm text-text-secondary mt-1">Track your performance metrics</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((m, i) => (
          <motion.div key={m.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
            <Card hover className="!p-5">
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 rounded-xl bg-accent-light flex items-center justify-center">
                  <m.icon className="w-5 h-5 text-accent" />
                </div>
                <span className="text-xs font-medium text-success flex items-center gap-0.5">
                  <ArrowUpRight className="w-3 h-3" />{m.change}
                </span>
              </div>
              <p className="text-2xl font-bold text-text-primary">{m.value}</p>
              <p className="text-xs text-text-muted mt-1">{m.label}</p>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-base font-semibold">Views & Applications</h3>
            <Badge variant="default" size="sm">6 months</Badge>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: '#fff', border: '1px solid #E5E7EB', borderRadius: '12px', fontSize: '12px' }} />
                <Area type="monotone" dataKey="views" stroke="#B07C3A" fill="#FBF1DE" strokeWidth={2} />
                <Area type="monotone" dataKey="applications" stroke="#16A34A" fill="#DCFCE7" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-base font-semibold">Hiring Trend</h3>
            <Badge variant="success" size="sm">+12%</Badge>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: '#fff', border: '1px solid #E5E7EB', borderRadius: '12px', fontSize: '12px' }} />
                <Bar dataKey="hires" fill="#B07C3A" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </div>
  );
}
