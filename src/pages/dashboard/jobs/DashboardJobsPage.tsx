import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, MapPin, SlidersHorizontal, Bookmark, BookmarkCheck, Clock, X, Briefcase } from 'lucide-react';
import { Card, Badge, Button } from '@/components/ui';
import { useJobsStore } from '@/store/jobsStore';
import { formatSalary, getTimeAgo } from '@/data/mock-jobs';
import { getCompanyInitials, getCompanyColor } from '@/data/mock-companies';
import { Link } from 'react-router-dom';

const jobTypes = ['Full-time', 'Part-time', 'Contract', 'Freelance', 'Internship'];
const experienceLevels = ['Entry', 'Mid', 'Senior', 'Lead', 'Executive'];

export function DashboardJobsPage() {
  const { getFilteredJobs, searchQuery, setSearchQuery, filters, setFilters, resetFilters, savedJobs, toggleSaveJob } = useJobsStore();
  const [showFilters, setShowFilters] = useState(false);
  const jobs = getFilteredJobs();

  const hasActiveFilters = filters.type.length > 0 || filters.level.length > 0 || filters.remoteOnly || searchQuery;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-text-primary">Browse Jobs</h2>
        <p className="text-sm text-text-secondary mt-1">{jobs.length} positions available</p>
      </div>

      {/* Search + Filter Bar */}
      <Card className="!p-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
            <input
              type="text"
              placeholder="Search job titles, skills, companies..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-10 pl-10 pr-4 bg-surface-hover rounded-xl text-sm placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-accent border border-transparent"
            />
          </div>
          <Button
            variant={showFilters ? 'primary' : 'outline'}
            size="sm"
            icon={<SlidersHorizontal className="w-4 h-4" />}
            onClick={() => setShowFilters(!showFilters)}
          >
            Filters
          </Button>
          {hasActiveFilters && (
            <Button variant="ghost" size="sm" icon={<X className="w-4 h-4" />} onClick={resetFilters}>
              Clear
            </Button>
          )}
        </div>

        {/* Expanded Filters */}
        {showFilters && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="mt-4 pt-4 border-t border-border"
          >
            <div className="grid sm:grid-cols-3 gap-4">
              <div>
                <label className="text-xs font-medium text-text-secondary mb-2 block">Job Type</label>
                <div className="flex flex-wrap gap-1.5">
                  {jobTypes.map((type) => (
                    <button
                      key={type}
                      onClick={() => {
                        const current = filters.type;
                        setFilters({ type: current.includes(type) ? current.filter((t) => t !== type) : [...current, type] });
                      }}
                      className={`px-2.5 py-1 text-xs rounded-lg border cursor-pointer transition-colors ${
                        filters.type.includes(type)
                          ? 'bg-accent-light text-accent border-accent/30'
                          : 'bg-white text-text-secondary border-border hover:border-text-muted'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-xs font-medium text-text-secondary mb-2 block">Experience</label>
                <div className="flex flex-wrap gap-1.5">
                  {experienceLevels.map((level) => (
                    <button
                      key={level}
                      onClick={() => {
                        const current = filters.level;
                        setFilters({ level: current.includes(level) ? current.filter((l) => l !== level) : [...current, level] });
                      }}
                      className={`px-2.5 py-1 text-xs rounded-lg border cursor-pointer transition-colors ${
                        filters.level.includes(level)
                          ? 'bg-accent-light text-accent border-accent/30'
                          : 'bg-white text-text-secondary border-border hover:border-text-muted'
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-xs font-medium text-text-secondary mb-2 block">Options</label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.remoteOnly}
                    onChange={(e) => setFilters({ remoteOnly: e.target.checked })}
                    className="w-4 h-4 rounded accent-accent"
                  />
                  <span className="text-sm text-text-secondary">Remote only</span>
                </label>
              </div>
            </div>
          </motion.div>
        )}
      </Card>

      {/* Job Listings */}
      <div className="space-y-3">
        {jobs.map((job, i) => (
          <motion.div
            key={job.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: i * 0.03 }}
          >
            <Link to={`/jobs/${job.id}`}>
              <Card hover className="!p-5">
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                  <div className={`w-11 h-11 rounded-xl flex-shrink-0 flex items-center justify-center text-xs font-bold ${getCompanyColor(job.company.id)}`}>
                    {getCompanyInitials(job.company.name)}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start gap-2">
                      <h3 className="text-sm font-semibold text-text-primary">{job.title}</h3>
                      {job.isFeatured && <Badge variant="accent" size="sm">Featured</Badge>}
                    </div>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1">
                      <span className="text-xs text-text-muted">{job.company.name}</span>
                      <span className="text-xs text-text-muted flex items-center gap-0.5"><MapPin className="w-3 h-3" />{job.location}</span>
                      <span className="text-xs text-text-muted flex items-center gap-0.5"><Clock className="w-3 h-3" />{getTimeAgo(job.postedAt)}</span>
                    </div>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {job.skills.slice(0, 4).map((s) => (
                        <Badge key={s} variant="default" size="sm">{s}</Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-3 flex-shrink-0">
                    <div className="text-right hidden md:block">
                      <p className="text-sm font-semibold text-text-primary">{formatSalary(job.salary)}</p>
                      <p className="text-xs text-text-muted">{job.type} · {job.level}</p>
                    </div>
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        toggleSaveJob(job.id);
                      }}
                      className={`p-2 rounded-lg transition-colors cursor-pointer ${
                        savedJobs.includes(job.id) ? 'text-accent bg-accent-light' : 'text-text-muted hover:text-accent hover:bg-accent-light'
                      }`}
                    >
                      {savedJobs.includes(job.id) ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </Card>
            </Link>
          </motion.div>
        ))}

        {jobs.length === 0 && (
          <Card className="text-center py-12">
            <Briefcase className="w-10 h-10 text-text-muted mx-auto mb-3" />
            <p className="text-sm font-medium text-text-primary">No jobs found</p>
            <p className="text-xs text-text-muted mt-1">Try adjusting your filters</p>
            <Button variant="outline" size="sm" className="mt-4" onClick={resetFilters}>Clear Filters</Button>
          </Card>
        )}
      </div>
    </div>
  );
}
