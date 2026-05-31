import { motion } from 'framer-motion';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp, Eye, FileText, Target } from 'lucide-react';
import { Badge, Container } from '@/components/ui';

const weeklyData = [
  { name: 'Week 1', views: 1200, applications: 340 },
  { name: 'Week 2', views: 1800, applications: 520 },
  { name: 'Week 3', views: 1600, applications: 480 },
  { name: 'Week 4', views: 2400, applications: 720 },
  { name: 'Week 5', views: 2100, applications: 650 },
  { name: 'Week 6', views: 2800, applications: 890 },
];

const metrics = [
  { icon: Eye, label: 'Total Views', value: '48.2K', change: '+18%', up: true },
  { icon: FileText, label: 'Applications', value: '3,847', change: '+24%', up: true },
  { icon: Target, label: 'Conversion Rate', value: '8.2%', change: '+3.1%', up: true },
  { icon: TrendingUp, label: 'Avg. Time to Hire', value: '12 days', change: '-22%', up: true },
];

export function AnalyticsPreview() {
  return (
    <section className="py-20 lg:py-28 bg-[#F9FAFB]">
      <Container size="xl">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left - Text */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
          >
            <Badge variant="accent" size="md" className="mb-4">Analytics</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold text-text-primary tracking-tight">
              Data-driven hiring decisions
            </h2>
            <p className="mt-4 text-lg text-text-secondary max-w-lg">
              Get real-time insights into your job postings, application funnel, and hiring metrics. Make informed decisions with comprehensive analytics.
            </p>

            <div className="grid grid-cols-2 gap-4 mt-8">
              {metrics.map((m, i) => (
                <motion.div
                  key={m.label}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: i * 0.08 }}
                  className="bg-surface rounded-xl border border-border p-4"
                >
                  <div className="flex items-center gap-2 mb-1">
                    <m.icon className="w-4 h-4 text-text-muted" />
                    <span className="text-xs text-text-muted">{m.label}</span>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-xl font-bold text-text-primary">{m.value}</span>
                    <span className="text-xs font-medium text-success">{m.change}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right - Charts */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-surface rounded-2xl border border-border shadow-card p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-sm font-semibold text-text-primary">Hiring Performance</h3>
              <Badge variant="default" size="sm">Last 6 weeks</Badge>
            </div>

            {/* Bar Chart */}
            <div className="h-48 mb-6">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklyData} barGap={4}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                  <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{ background: '#fff', border: '1px solid #E2E8F0', borderRadius: '12px', fontSize: '12px' }}
                  />
                  <Bar dataKey="views" fill="#FBF1DE" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="applications" fill="#B07C3A" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Line Chart */}
            <div className="h-32">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={weeklyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                  <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{ background: '#fff', border: '1px solid #E2E8F0', borderRadius: '12px', fontSize: '12px' }}
                  />
                  <Line type="monotone" dataKey="applications" stroke="#B07C3A" strokeWidth={2} dot={{ fill: '#B07C3A', r: 3 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
