import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Search, ChevronDown, ChevronRight, Eye, FileText, TrendingUp, Users, MapPin, Clock, Star, Mail, Globe, Briefcase, MessageSquare } from 'lucide-react';
import { Card, Badge, Button } from '@/components/ui';
import { getAllApplicantsByJob, type MockApplicant } from '@/data/mock-applicants';
import { mockJobs, formatSalary, getTimeAgo } from '@/data/mock-jobs';
import { getCompanyInitials, getCompanyColor } from '@/data/mock-companies';

const statusVariant: Record<string, 'default' | 'accent' | 'success' | 'warning' | 'danger'> = {
  new: 'default', screening: 'warning', interview: 'accent', offer: 'success', rejected: 'danger',
};

function ExpandedApplicant({ applicant }: { applicant: MockApplicant }) {
  return (
    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} className="border-t border-border">
      <div className="p-5 space-y-4">
        <div>
          <h4 className="text-xs font-semibold text-text-secondary uppercase tracking-wider mb-1.5">Profile Summary</h4>
          <p className="text-sm text-text-secondary leading-relaxed">{applicant.profileSummary}</p>
        </div>
        <div className="grid sm:grid-cols-2 gap-3 text-sm">
          <div className="flex items-center gap-2 text-text-muted"><MapPin className="w-3.5 h-3.5" />{applicant.location}</div>
          <div className="flex items-center gap-2 text-text-muted"><Mail className="w-3.5 h-3.5" />{applicant.email}</div>
          <div className="flex items-center gap-2 text-text-muted"><Briefcase className="w-3.5 h-3.5" />{applicant.education}</div>
          {applicant.portfolio && <div className="flex items-center gap-2 text-text-muted"><Globe className="w-3.5 h-3.5" />{applicant.portfolio}</div>}
        </div>
        <div>
          <h4 className="text-xs font-semibold text-text-secondary uppercase tracking-wider mb-1.5">Skills</h4>
          <div className="flex flex-wrap gap-1.5">{applicant.skills.map(s => <Badge key={s} variant="default" size="sm">{s}</Badge>)}</div>
        </div>
        <div>
          <h4 className="text-xs font-semibold text-text-secondary uppercase tracking-wider mb-1.5">Cover Letter</h4>
          <div className="bg-surface-hover rounded-xl p-4">
            <p className="text-sm text-text-secondary leading-relaxed italic">"{applicant.coverLetter}"</p>
          </div>
        </div>
        <div className="flex items-center justify-between bg-accent-light/50 rounded-xl p-3">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-accent" />
            <div>
              <p className="text-sm font-medium text-text-primary">Resume</p>
              <p className="text-xs text-text-muted">{applicant.name.replace(' ', '-').toLowerCase()}-resume.pdf</p>
            </div>
          </div>
          <Button variant="outline" size="sm">Download</Button>
        </div>
        <div className="flex gap-2 pt-2">
          <Button variant="outline" size="sm" className="flex-1">Reject</Button>
          <Button variant="outline" size="sm" className="flex-1">Schedule Interview</Button>
          <Button size="sm" className="flex-1">Shortlist</Button>
        </div>
      </div>
    </motion.div>
  );
}

export function ApplicantsPage() {
  const [search, setSearch] = useState('');
  const [expandedJobs, setExpandedJobs] = useState<Set<string>>(new Set());
  const [expandedApplicants, setExpandedApplicants] = useState<Set<string>>(new Set());
  const jobApplicants = getAllApplicantsByJob();

  const toggleJob = (jobId: string) => {
    setExpandedJobs((prev) => {
      const next = new Set(prev);
      next.has(jobId) ? next.delete(jobId) : next.add(jobId);
      return next;
    });
  };

  const toggleApplicant = (appId: string) => {
    setExpandedApplicants((prev) => {
      const next = new Set(prev);
      next.has(appId) ? next.delete(appId) : next.add(appId);
      return next;
    });
  };

  // Compute totals
  const totalApplicants = jobApplicants.reduce((sum, j) => sum + j.applicants.length, 0);
  const totalViews = jobApplicants.reduce((sum, j) => sum + j.totalViews, 0);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-text-primary">Applicants</h2>
        <p className="text-sm text-text-secondary mt-1">
          {totalApplicants} applicants across {jobApplicants.length} job listings · {totalViews.toLocaleString()} total views
        </p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Applicants', value: totalApplicants.toString(), icon: Users, color: 'text-accent bg-accent-light' },
          { label: 'Active Jobs', value: jobApplicants.length.toString(), icon: Briefcase, color: 'text-emerald-600 bg-emerald-50' },
          { label: 'Total Views', value: totalViews.toLocaleString(), icon: Eye, color: 'text-violet-600 bg-violet-50' },
          { label: 'Avg. Conversion', value: `${(jobApplicants.reduce((s, j) => s + j.conversionRate, 0) / jobApplicants.length * 100).toFixed(1)}%`, icon: TrendingUp, color: 'text-amber-600 bg-amber-50' },
        ].map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
            <Card className="!p-4">
              <div className="flex items-center gap-3">
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${s.color}`}><s.icon className="w-4 h-4" /></div>
                <div>
                  <p className="text-lg font-bold text-text-primary">{s.value}</p>
                  <p className="text-xs text-text-muted">{s.label}</p>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Search */}
      <Card className="!p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
          <input type="text" placeholder="Search applicants by name, skills..." value={search} onChange={(e) => setSearch(e.target.value)}
            className="w-full h-10 pl-10 pr-4 bg-surface-hover rounded-xl text-sm placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-accent border border-transparent" />
        </div>
      </Card>

      {/* Jobs grouped */}
      <div className="space-y-4">
        {jobApplicants.map((ja, i) => {
          const job = mockJobs.find((j) => j.id === ja.jobId);
          if (!job) return null;

          const isExpanded = expandedJobs.has(ja.jobId);
          const filteredApplicants = search
            ? ja.applicants.filter((a) => a.name.toLowerCase().includes(search.toLowerCase()) || a.skills.some((s) => s.toLowerCase().includes(search.toLowerCase())))
            : ja.applicants;

          if (search && filteredApplicants.length === 0) return null;

          return (
            <motion.div key={ja.jobId} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
              <Card padding="none" className="overflow-hidden">
                {/* Job Header */}
                <button onClick={() => toggleJob(ja.jobId)}
                  className="w-full flex items-center gap-4 p-5 hover:bg-surface-hover transition-colors cursor-pointer text-left">
                  <div className={`w-11 h-11 rounded-xl flex-shrink-0 flex items-center justify-center text-xs font-bold ${getCompanyColor(job.company.id)}`}>
                    {getCompanyInitials(job.company.name)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-semibold text-text-primary">{job.title}</h3>
                    <div className="flex items-center gap-3 mt-0.5 text-xs text-text-muted">
                      <span>{job.company.name}</span>
                      <span className="flex items-center gap-0.5"><MapPin className="w-3 h-3" />{job.location}</span>
                      <span className="flex items-center gap-0.5"><Clock className="w-3 h-3" />{getTimeAgo(job.postedAt)}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 flex-shrink-0">
                    <div className="hidden sm:flex items-center gap-4 text-xs text-text-muted">
                      <span className="flex items-center gap-1"><Eye className="w-3.5 h-3.5" />{ja.totalViews.toLocaleString()}</span>
                      <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" />{ja.applicants.length}</span>
                    </div>
                    <Badge variant="accent" size="sm">{filteredApplicants.length} applicant{filteredApplicants.length !== 1 ? 's' : ''}</Badge>
                    {isExpanded ? <ChevronDown className="w-4 h-4 text-text-muted" /> : <ChevronRight className="w-4 h-4 text-text-muted" />}
                  </div>
                </button>

                {/* Expanded: Applicant List */}
                {isExpanded && (
                  <div className="border-t border-border">
                    {/* Mini metrics bar */}
                    <div className="flex items-center gap-6 px-5 py-3 bg-surface-hover text-xs text-text-muted">
                      <span><strong className="text-text-primary">{ja.totalViews.toLocaleString()}</strong> views</span>
                      <span><strong className="text-text-primary">{ja.totalApplications}</strong> applications</span>
                      <span><strong className="text-text-primary">{(ja.conversionRate * 100).toFixed(1)}%</strong> conversion</span>
                      <Link to={`/jobs/${job.id}`} className="ml-auto text-accent hover:text-accent-hover font-medium">View listing →</Link>
                    </div>

                    <div className="divide-y divide-border">
                      {filteredApplicants.map((applicant) => (
                        <div key={applicant.id}>
                          {/* Applicant summary row */}
                          <button onClick={() => toggleApplicant(applicant.id)}
                            className="w-full flex items-center gap-4 px-5 py-3.5 hover:bg-surface-hover transition-colors cursor-pointer text-left">
                            <div className="w-9 h-9 rounded-full bg-accent-light flex items-center justify-center text-xs font-bold text-accent flex-shrink-0">
                              {applicant.name.split(' ').map(n => n[0]).join('')}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2">
                                <p className="text-sm font-medium text-text-primary">{applicant.name}</p>
                                <div className="flex items-center gap-0.5">
                                  {Array.from({ length: 5 }).map((_, idx) => (
                                    <Star key={idx} className="w-2.5 h-2.5" fill={idx < Math.round(applicant.matchScore / 20) ? '#B07C3A' : 'transparent'} stroke={idx < Math.round(applicant.matchScore / 20) ? '#B07C3A' : '#D1D5DB'} />
                                  ))}
                                </div>
                              </div>
                              <p className="text-xs text-text-muted">{applicant.title} · {applicant.experience}</p>
                            </div>
                            <div className="flex items-center gap-3 flex-shrink-0">
                              <span className={`text-sm font-bold ${applicant.matchScore >= 90 ? 'text-success' : applicant.matchScore >= 80 ? 'text-accent' : 'text-text-muted'}`}>
                                {applicant.matchScore}%
                              </span>
                              <Badge variant={statusVariant[applicant.status]} size="sm" dot className="capitalize">{applicant.status}</Badge>
                              <span className="text-xs text-text-muted hidden sm:inline">{new Date(applicant.appliedAt).toLocaleDateString()}</span>
                              {expandedApplicants.has(applicant.id) ? <ChevronDown className="w-4 h-4 text-text-muted" /> : <ChevronRight className="w-4 h-4 text-text-muted" />}
                            </div>
                          </button>

                          {/* Expanded applicant details */}
                          {expandedApplicants.has(applicant.id) && <ExpandedApplicant applicant={applicant} />}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </Card>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
