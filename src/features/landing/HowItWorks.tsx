import { motion } from 'framer-motion';
import { UserPlus, Search, Send, BarChart3 } from 'lucide-react';
import { Container } from '@/components/ui';

const steps = [
  {
    icon: UserPlus, title: 'Create Your Profile',
    description: 'Set up your profile with your skills, visa requirements, and target countries. We match you with the right sponsors.',
    step: '01',
  },
  {
    icon: Search, title: 'Browse Sponsored Jobs',
    description: 'Filter by visa type — H-1B, UK Skilled Worker, EU Blue Card, Canada Express Entry — and find employers ready to sponsor.',
    step: '02',
  },
  {
    icon: Send, title: 'Apply with Confidence',
    description: 'Every listing is verified for sponsorship eligibility. Apply directly to employers committed to hiring international talent.',
    step: '03',
  },
  {
    icon: BarChart3, title: 'Track Your Journey',
    description: 'Monitor application status, interview schedules, and visa timelines — all in one dashboard.',
    step: '04',
  },
];

export function HowItWorks() {
  return (
    <section className="py-20 lg:py-28">
      <Container size="xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-text-primary tracking-tight">
            How SponsorMe works
          </h2>
          <p className="mt-4 text-lg text-text-secondary">
            From profile to sponsored offer in four simple steps. We handle the complexity of visa hiring.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative group"
            >
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-10 left-[calc(50%+40px)] w-[calc(100%-40px)] h-px border-t border-dashed border-border" />
              )}

              <div className="bg-surface rounded-2xl border border-border p-6 hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300">
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl bg-accent-light flex items-center justify-center">
                    <step.icon className="w-5 h-5 text-accent" />
                  </div>
                  <span className="text-3xl font-extrabold text-border group-hover:text-accent-light transition-colors">
                    {step.step}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-text-primary mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
