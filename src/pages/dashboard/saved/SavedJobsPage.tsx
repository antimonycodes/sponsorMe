import { motion } from 'framer-motion';
import { Bookmark, BookmarkCheck, Trash2, MapPin, Clock, Briefcase } from 'lucide-react';
import { Card, Badge, Button } from '@/components/ui';
import { useJobsStore } from '@/store/jobsStore';
import { mockJobs, formatSalary, getTimeAgo } from '@/data/mock-jobs';
import { getCompanyInitials, getCompanyColor } from '@/data/mock-companies';
import { Link } from 'react-router-dom';

export function SavedJobsPage() {
  const { savedJobs, toggleSaveJob } = useJobsStore();
  const saved = mockJobs.filter((j) => savedJobs.includes(j.id));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-text-primary">Saved Jobs</h2>
          <p className="text-sm text-text-secondary mt-1">{saved.length} bookmarked positions</p>
        </div>
        {saved.length > 0 && (
          <Link to="/dashboard/jobs">
            <Button variant="outline" size="sm" icon={<Briefcase className="w-4 h-4" />}>Browse more</Button>
          </Link>
        )}
      </div>

      {saved.length === 0 ? (
        <Card className="text-center py-16">
          <Bookmark className="w-12 h-12 text-text-muted mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-text-primary mb-2">No saved jobs yet</h3>
          <p className="text-sm text-text-secondary mb-6 max-w-sm mx-auto">
            Bookmark jobs you're interested in and they'll show up here for easy access later.
          </p>
          <Link to="/dashboard/jobs">
            <Button>Browse Jobs</Button>
          </Link>
        </Card>
      ) : (
        <div className="space-y-3">
          {saved.map((job, i) => (
            <motion.div
              key={job.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              layout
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
                        {job.skills.slice(0, 4).map((s) => <Badge key={s} variant="default" size="sm">{s}</Badge>)}
                      </div>
                    </div>
                    <div className="flex items-center gap-3 flex-shrink-0">
                      <div className="text-right hidden md:block">
                        <p className="text-sm font-semibold text-text-primary">{formatSalary(job.salary)}</p>
                        <p className="text-xs text-text-muted">{job.type} · {job.level}</p>
                      </div>
                      <div className="flex gap-1">
                        <Button variant="primary" size="sm">Apply</Button>
                        <button
                          onClick={(e) => { e.preventDefault(); toggleSaveJob(job.id); }}
                          className="p-2 text-danger hover:bg-danger-light rounded-lg transition-colors cursor-pointer"
                          title="Remove from saved"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
