import { motion } from 'framer-motion';
import { MapPin, Clock, Bookmark } from 'lucide-react';
import { Button, Badge, Container } from '@/components/ui';
import { mockJobs, formatSalary, getTimeAgo } from '@/data/mock-jobs';
import { getCompanyInitials, getCompanyColor } from '@/data/mock-companies';

export function FeaturedJobs() {
  const featured = mockJobs.filter(j => j.isFeatured).slice(0, 6);

  return (
    <section className="py-20 lg:py-28">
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
              Featured opportunities
            </h2>
            <p className="mt-3 text-lg text-text-secondary">
              Hand-picked roles from top companies hiring right now
            </p>
          </div>
          <a href="/jobs" className="mt-4 sm:mt-0 text-sm font-medium text-accent hover:text-accent-hover transition-colors">
            View all jobs →
          </a>
        </motion.div>

        <div className="grid gap-4">
          {featured.map((job, i) => (
            <motion.div
              key={job.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
            >
              <a
                href={`/jobs/${job.id}`}
                className="group flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 p-5 sm:p-6 bg-surface rounded-2xl border border-border hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-300"
              >
                {/* Company Logo */}
                <div className={`w-12 h-12 rounded-xl flex-shrink-0 flex items-center justify-center text-sm font-bold ${getCompanyColor(job.company.id)}`}>
                  {getCompanyInitials(job.company.name)}
                </div>

                {/* Job Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-base font-semibold text-text-primary group-hover:text-accent transition-colors">
                        {job.title}
                      </h3>
                      <p className="text-sm text-text-secondary mt-0.5">{job.company.name}</p>
                    </div>
                    <button
                      className="hidden sm:flex p-2 text-text-muted hover:text-accent hover:bg-accent-light rounded-lg transition-colors cursor-pointer flex-shrink-0"
                      aria-label="Bookmark job"
                      onClick={(e) => e.preventDefault()}
                    >
                      <Bookmark className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mt-3">
                    <span className="flex items-center gap-1 text-xs text-text-muted">
                      <MapPin className="w-3.5 h-3.5" />
                      {job.location}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-text-muted">
                      <Clock className="w-3.5 h-3.5" />
                      {getTimeAgo(job.postedAt)}
                    </span>
                    <span className="text-xs font-semibold text-text-primary">
                      {formatSalary(job.salary)}
                    </span>
                  </div>
                </div>

                {/* Skills + Apply */}
                <div className="flex items-center gap-3 sm:gap-4 flex-shrink-0">
                  <div className="hidden md:flex flex-wrap gap-1.5">
                    {job.skills.slice(0, 3).map((skill) => (
                      <Badge key={skill} variant="default" size="sm">{skill}</Badge>
                    ))}
                  </div>
                  <Badge variant={job.type === 'Full-time' ? 'accent' : 'default'} size="sm">
                    {job.type}
                  </Badge>
                  <Button variant="outline" size="sm" className="hidden sm:inline-flex">
                    Apply
                  </Button>
                </div>
              </a>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="mt-10 text-center"
        >
          <Button variant="outline" size="lg">
            Browse all positions
          </Button>
        </motion.div>
      </Container>
    </section>
  );
}
