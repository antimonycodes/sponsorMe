import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button, Container } from '@/components/ui';

export function CTASection() {
  return (
    <section className="py-20 lg:py-28">
      <Container size="lg">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="relative bg-primary rounded-3xl p-10 lg:p-16 text-center overflow-hidden"
        >
          {/* Subtle background accent */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(176,124,58,0.15),transparent_50%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(176,124,58,0.1),transparent_50%)]" />

          <div className="relative z-10">
            <h2 className="text-3xl lg:text-5xl font-bold text-white tracking-tight max-w-2xl mx-auto leading-tight">
              Ready to work abroad with full visa sponsorship?
            </h2>
            <p className="mt-4 text-lg text-slate-400 max-w-lg mx-auto">
              Join thousands of international professionals landing sponsored roles through SponsorMe.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                size="lg"
                className="bg-white text-primary hover:bg-slate-100 w-full sm:w-auto"
                icon={<ArrowRight className="w-4 h-4" />}
                iconPosition="right"
              >
                Find Sponsored Jobs
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-white/20 text-white hover:bg-white/10 w-full sm:w-auto"
              >
                Hire International Talent
              </Button>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
