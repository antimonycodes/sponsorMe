import { motion } from 'framer-motion';
import { Search, MapPin, ArrowRight, Briefcase, Users, Building2, TrendingUp } from 'lucide-react';
import { Button, Badge, Container } from '@/components/ui';

const stats = [
  { icon: Briefcase, value: '8,500+', label: 'Sponsored Jobs' },
  { icon: Building2, value: '2,100+', label: 'Sponsors' },
  { icon: Users, value: '350K+', label: 'Visa Seekers' },
  { icon: TrendingUp, value: '92%', label: 'Success Rate' },
];

const popularTags = ['H-1B', 'Remote', 'Software Engineer', 'Data Science', 'UK Skilled Worker', 'Canada PR'];

export function HeroSection() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(176,124,58,0.08),transparent)]" />

      <Container size="xl">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Text */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="relative z-10"
          >
            <Badge variant="accent" size="md" className="mb-6">
              🌍 8,500+ visa-sponsored jobs available now
            </Badge>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-text-primary leading-[1.1] tracking-tight">
              Land a job with
              <span className="block text-accent">visa sponsorship</span>
              anywhere in the world
            </h1>

            <p className="mt-6 text-lg text-text-secondary max-w-lg leading-relaxed">
              The only platform built for international talent. Find employers who sponsor
              work visas — H-1B, Skilled Worker, Blue Card and more.
            </p>

            {/* Search Bar */}
            <div className="mt-8 bg-surface rounded-2xl border border-border shadow-card p-2">
              <div className="flex flex-col sm:flex-row gap-2">
                <div className="relative flex-1">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-text-muted" />
                  <input
                    type="text"
                    placeholder="Job title, skill, or visa type"
                    className="w-full h-12 pl-11 pr-4 bg-background rounded-xl text-sm placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-accent border border-transparent focus:border-transparent"
                  />
                </div>
                <div className="relative flex-1">
                  <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-text-muted" />
                  <input
                    type="text"
                    placeholder="Country or Remote"
                    className="w-full h-12 pl-11 pr-4 bg-background rounded-xl text-sm placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-accent border border-transparent focus:border-transparent"
                  />
                </div>
                <Button size="lg" icon={<ArrowRight className="w-4 h-4" />} iconPosition="right" className="sm:w-auto">
                  Find Sponsored Jobs
                </Button>
              </div>
            </div>

            {/* Popular Tags */}
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span className="text-xs text-text-muted font-medium">Popular:</span>
              {popularTags.map((tag) => (
                <button
                  key={tag}
                  className="px-3 py-1.5 text-xs font-medium text-text-secondary bg-background hover:bg-surface-hover border border-border rounded-lg transition-colors cursor-pointer"
                >
                  {tag}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Right Column - Stats & Dashboard Preview */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
            className="relative hidden lg:block"
          >
            {/* Dashboard Preview Card */}
            <div className="relative bg-surface rounded-2xl border border-border shadow-card-hover overflow-hidden">
              {/* Mini Dashboard Header */}
              <div className="px-6 py-4 border-b border-border flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-danger" />
                  <div className="w-3 h-3 rounded-full bg-warning" />
                  <div className="w-3 h-3 rounded-full bg-success" />
                </div>
                <span className="text-xs text-text-muted font-medium">SponsorMe Dashboard</span>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-4 p-6">
                {stats.map((stat) => (
                  <div key={stat.label} className="bg-background rounded-xl p-4 border border-border-light">
                    <div className="flex items-center gap-2 mb-2">
                      <stat.icon className="w-4 h-4 text-accent" />
                      <span className="text-xs text-text-muted">{stat.label}</span>
                    </div>
                    <span className="text-2xl font-bold text-text-primary">{stat.value}</span>
                  </div>
                ))}
              </div>

              {/* Mini Chart Placeholder */}
              <div className="px-6 pb-6">
                <div className="bg-background rounded-xl p-4 border border-border-light">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-medium text-text-secondary">Applications This Week</span>
                    <Badge variant="success" size="sm">+24%</Badge>
                  </div>
                  <div className="flex items-end gap-1.5 h-16">
                    {[40, 65, 45, 80, 55, 90, 70].map((h, i) => (
                      <motion.div
                        key={i}
                        initial={{ height: 0 }}
                        animate={{ height: `${h}%` }}
                        transition={{ duration: 0.5, delay: 0.4 + i * 0.08 }}
                        className="flex-1 bg-accent/20 rounded-t-sm relative overflow-hidden"
                      >
                        <div className="absolute bottom-0 left-0 right-0 bg-accent rounded-t-sm" style={{ height: '60%' }} />
                      </motion.div>
                    ))}
                  </div>
                  <div className="flex justify-between mt-2">
                    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => (
                      <span key={d} className="text-[10px] text-text-muted flex-1 text-center">{d}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Floating notification card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="absolute -bottom-4 -left-8 bg-surface rounded-xl border border-border shadow-dropdown p-4 max-w-[240px]"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-success-light flex items-center justify-center">
                  <Briefcase className="w-5 h-5 text-success" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-text-primary">New sponsored match!</p>
                  <p className="text-xs text-text-muted">Senior Frontend @ TechCorp · H-1B</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
