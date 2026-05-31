import { motion } from 'framer-motion';
import { BarChart3, Zap, Filter, Users, LineChart } from 'lucide-react';
import { Badge, Container } from '@/components/ui';

const features = [
  {
    icon: BarChart3, title: 'Sponsorship Analytics',
    description: 'Track sponsored applications, visa approval rates, and time-to-hire for international candidates.',
    badge: 'Analytics',
  },
  {
    icon: Zap, title: 'Visa-Ready Candidates',
    description: 'Access a pre-vetted pool of international professionals actively seeking visa sponsorship.',
    badge: 'Talent Pool',
  },
  {
    icon: Filter, title: 'Smart Candidate Matching',
    description: 'AI-powered matching considers skills, visa eligibility, and relocation readiness for perfect fits.',
    badge: 'AI-Powered',
  },
  {
    icon: Users, title: 'Immigration Compliance',
    description: 'Built-in guidance for H-1B, Skilled Worker, Blue Card, and other visa categories. Stay compliant.',
    badge: 'Compliance',
  },
  {
    icon: LineChart, title: 'Global Hiring Pipeline',
    description: 'Visual pipeline tracking from application to visa approval to Day 1 onboarding — across borders.',
    badge: 'Pipeline',
  },
];

export function EmployerBenefits() {
  return (
    <section className="py-20 lg:py-28 bg-primary text-text-inverse">
      <Container size="xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <Badge variant="accent" size="md" className="mb-4">For Employers & Sponsors</Badge>
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight">
            Hire the world's best talent — and sponsor their visas
          </h2>
          <p className="mt-4 text-lg text-slate-400">
            From posting roles to managing visa applications, SponsorMe gives you the tools to hire internationally.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300 group"
            >
              <div className="w-11 h-11 rounded-xl bg-accent/20 flex items-center justify-center mb-4">
                <feature.icon className="w-5 h-5 text-accent" />
              </div>
              <div className="flex items-center gap-2 mb-2">
                <h3 className="text-base font-semibold">{feature.title}</h3>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
