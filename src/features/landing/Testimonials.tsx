import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { Container } from '@/components/ui';
import { mockTestimonials } from '@/data/mock-testimonials';

export function Testimonials() {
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
            Trusted by professionals worldwide
          </h2>
          <p className="mt-4 text-lg text-text-secondary">
            See what people are saying about their experience with SponsorMe
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {mockTestimonials.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="relative bg-surface rounded-2xl border border-border p-6 hover:shadow-card-hover transition-all duration-300"
            >
              <Quote className="w-8 h-8 text-accent-light mb-4" />

              <p className="text-sm text-text-secondary leading-relaxed mb-6">
                "{t.quote}"
              </p>

              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star
                    key={idx}
                    className="w-3.5 h-3.5"
                    fill={idx < t.rating ? '#D97706' : 'transparent'}
                    stroke={idx < t.rating ? '#D97706' : '#CBD5E1'}
                  />
                ))}
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-border">
                <div className="w-10 h-10 rounded-full bg-accent-light flex items-center justify-center text-xs font-bold text-accent">
                  {t.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <p className="text-sm font-semibold text-text-primary">{t.name}</p>
                  <p className="text-xs text-text-muted">{t.role} at {t.company}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
