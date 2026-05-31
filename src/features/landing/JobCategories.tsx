import { motion } from 'framer-motion';
import { Code2, Palette, Package, Megaphone, DollarSign, Wifi } from 'lucide-react';
import { Container } from '@/components/ui';

const categories = [
  { icon: Code2, name: 'Engineering', count: 4200, color: 'bg-amber-50 text-amber-700 border-amber-100' },
  { icon: Palette, name: 'Design', count: 1800, color: 'bg-violet-50 text-violet-600 border-violet-100' },
  { icon: Package, name: 'Product', count: 1400, color: 'bg-amber-50 text-amber-600 border-amber-100' },
  { icon: Megaphone, name: 'Marketing', count: 2100, color: 'bg-rose-50 text-rose-600 border-rose-100' },
  { icon: DollarSign, name: 'Finance', count: 950, color: 'bg-emerald-50 text-emerald-600 border-emerald-100' },
  { icon: Wifi, name: 'Remote', count: 5600, color: 'bg-cyan-50 text-cyan-600 border-cyan-100' },
];

export function JobCategories() {
  return (
    <section className="py-20 lg:py-28 bg-[#F9FAFB]">
      <Container size="xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-12"
        >
          <div>
            <h2 className="text-3xl lg:text-4xl font-bold text-text-primary tracking-tight">
              Browse by category
            </h2>
            <p className="mt-3 text-lg text-text-secondary">
              Explore opportunities across the most in-demand fields
            </p>
          </div>
          <a href="/jobs" className="mt-4 sm:mt-0 text-sm font-medium text-accent hover:text-accent-hover transition-colors">
            View all categories →
          </a>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map((cat, i) => (
            <motion.a
              key={cat.name}
              href={`/jobs?category=${cat.name.toLowerCase()}`}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="group flex items-center gap-4 p-5 bg-surface rounded-2xl border border-border hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center border ${cat.color}`}>
                <cat.icon className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <h3 className="text-base font-semibold text-text-primary group-hover:text-accent transition-colors">
                  {cat.name}
                </h3>
                <p className="text-sm text-text-muted">{cat.count.toLocaleString()} open positions</p>
              </div>
              <span className="text-text-muted group-hover:text-accent group-hover:translate-x-1 transition-all duration-200">→</span>
            </motion.a>
          ))}
        </div>
      </Container>
    </section>
  );
}
