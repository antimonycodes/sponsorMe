import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Clock, DollarSign, Briefcase, Users, Globe, Bookmark, BookmarkCheck, ArrowLeft, Share2, Building2, Eye, FileText, TrendingUp, Star, ChevronDown, ChevronUp, Mail } from 'lucide-react';
import { Button, Badge, Card, Container } from '@/components/ui';
import { Navbar } from '@/features/landing/Navbar';
import { Footer } from '@/features/landing/Footer';
import { mockJobs, formatSalary, getTimeAgo } from '@/data/mock-jobs';
import { getCompanyInitials, getCompanyColor } from '@/data/mock-companies';
import { getApplicantsForJob, type MockApplicant } from '@/data/mock-applicants';
import { useJobsStore } from '@/store/jobsStore';
import { useAuthStore } from '@/store/authStore';
import { ApplyModal } from '@/components/ApplyModal';

const statusVariant: Record<string, 'default' | 'accent' | 'success' | 'warning' | 'danger'> = {
  new: 'default', screening: 'warning', interview: 'accent', offer: 'success', rejected: 'danger',
};

function ApplicantCard({ applicant }: { applicant: MockApplicant }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <Card className="!p-0 overflow-hidden">
      {/* Summary Row */}
      <button onClick={() => setExpanded(!expanded)} className="w-full flex items-center gap-4 p-4 hover:bg-surface-hover transition-colors cursor-pointer text-left">
        <div className="w-10 h-10 rounded-full bg-accent-light flex items-center justify-center text-sm font-bold text-accent flex-shrink-0">
          {applicant.name.split(' ').map(n => n[0]).join('')}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-text-primary">{applicant.name}</p>
          <p className="text-xs text-text-muted">{applicant.title} · {applicant.experience}</p>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          <span className={`text-sm font-bold ${applicant.matchScore >= 90 ? 'text-success' : applicant.matchScore >= 80 ? 'text-accent' : 'text-text-muted'}`}>
            {applicant.matchScore}%
          </span>
          <Badge variant={statusVariant[applicant.status]} size="sm" dot className="capitalize">{applicant.status}</Badge>
          {expanded ? <ChevronUp className="w-4 h-4 text-text-muted" /> : <ChevronDown className="w-4 h-4 text-text-muted" />}
        </div>
      </button>

      {/* Expanded Details */}
      {expanded && (
        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} className="border-t border-border">
          <div className="p-5 space-y-4">
            {/* Profile Summary */}
            <div>
              <h4 className="text-xs font-semibold text-text-secondary uppercase tracking-wider mb-1.5">Profile</h4>
              <p className="text-sm text-text-secondary leading-relaxed">{applicant.profileSummary}</p>
            </div>

            {/* Details grid */}
            <div className="grid sm:grid-cols-2 gap-3 text-sm">
              <div className="flex items-center gap-2 text-text-muted"><MapPin className="w-3.5 h-3.5" />{applicant.location}</div>
              <div className="flex items-center gap-2 text-text-muted"><Mail className="w-3.5 h-3.5" />{applicant.email}</div>
              <div className="flex items-center gap-2 text-text-muted"><Briefcase className="w-3.5 h-3.5" />{applicant.education}</div>
              {applicant.portfolio && <div className="flex items-center gap-2 text-text-muted"><Globe className="w-3.5 h-3.5" />{applicant.portfolio}</div>}
            </div>

            {/* Skills */}
            <div>
              <h4 className="text-xs font-semibold text-text-secondary uppercase tracking-wider mb-1.5">Skills</h4>
              <div className="flex flex-wrap gap-1.5">{applicant.skills.map(s => <Badge key={s} variant="default" size="sm">{s}</Badge>)}</div>
            </div>

            {/* Cover Letter */}
            <div>
              <h4 className="text-xs font-semibold text-text-secondary uppercase tracking-wider mb-1.5">Cover Letter</h4>
              <div className="bg-surface-hover rounded-xl p-4">
                <p className="text-sm text-text-secondary leading-relaxed italic">"{applicant.coverLetter}"</p>
              </div>
            </div>

            {/* Resume */}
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

            {/* Actions */}
            <div className="flex gap-2 pt-2">
              <Button variant="outline" size="sm" className="flex-1">Reject</Button>
              <Button variant="outline" size="sm" className="flex-1">Schedule Interview</Button>
              <Button size="sm" className="flex-1">Shortlist</Button>
            </div>
          </div>
        </motion.div>
      )}
    </Card>
  );
}

export function SingleJobPage() {
  const { id } = useParams<{ id: string }>();
  const { savedJobs, toggleSaveJob, addRecentlyViewed } = useJobsStore();
  const user = useAuthStore((s) => s.user);
  const job = mockJobs.find((j) => j.id === id);
  const [applyOpen, setApplyOpen] = useState(false);

  const isEmployer = user?.role === 'employer';
  const jobApplicants = job ? getApplicantsForJob(job.id) : undefined;

  useEffect(() => {
    if (job) addRecentlyViewed(job.id);
  }, [job?.id]);

  if (!job) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center pt-20">
          <Card className="text-center py-12 px-8">
            <Briefcase className="w-12 h-12 text-text-muted mx-auto mb-4" />
            <h2 className="text-xl font-bold text-text-primary mb-2">Job not found</h2>
            <p className="text-sm text-text-secondary mb-4">This position may have been removed or expired.</p>
            <Link to="/jobs"><Button variant="outline">Browse all jobs</Button></Link>
          </Card>
        </div>
        <Footer />
      </div>
    );
  }

  const isSaved = savedJobs.includes(job.id);
  const relatedJobs = mockJobs.filter((j) => j.id !== job.id && j.skills.some((s) => job.skills.includes(s))).slice(0, 3);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-1 pt-24 pb-16">
        <Container size="xl">
          <Link to={isEmployer ? '/dashboard/applicants' : '/jobs'} className="inline-flex items-center gap-1.5 text-sm text-text-muted hover:text-text-primary mb-6">
            <ArrowLeft className="w-4 h-4" /> {isEmployer ? 'Back to my jobs' : 'Back to jobs'}
          </Link>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="lg:col-span-2 space-y-6">
              {/* Header */}
              <div className="flex items-start gap-4">
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center text-base font-bold flex-shrink-0 ${getCompanyColor(job.company.id)}`}>
                  {getCompanyInitials(job.company.name)}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h1 className="text-2xl font-bold text-text-primary">{job.title}</h1>
                    {job.isFeatured && <Badge variant="accent">Featured</Badge>}
                  </div>
                  <div className="flex flex-wrap items-center gap-3 mt-2 text-sm text-text-secondary">
                    <span className="flex items-center gap-1"><Building2 className="w-4 h-4" />{job.company.name}</span>
                    <span className="flex items-center gap-1"><MapPin className="w-4 h-4" />{job.location}</span>
                    <span className="flex items-center gap-1"><Clock className="w-4 h-4" />{getTimeAgo(job.postedAt)}</span>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-3">
                    <Badge variant="default">{job.type}</Badge>
                    <Badge variant="default">{job.level}</Badge>
                    {job.isRemote && <Badge variant="success">Remote</Badge>}
                  </div>
                </div>
              </div>

              {/* Employer: Metrics Bar */}
              {isEmployer && jobApplicants && (
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { label: 'Total Views', value: jobApplicants.totalViews.toLocaleString(), icon: Eye, color: 'text-accent bg-accent-light' },
                    { label: 'Applications', value: jobApplicants.totalApplications.toString(), icon: FileText, color: 'text-emerald-600 bg-emerald-50' },
                    { label: 'Conversion', value: `${(jobApplicants.conversionRate * 100).toFixed(1)}%`, icon: TrendingUp, color: 'text-violet-600 bg-violet-50' },
                  ].map((m) => (
                    <Card key={m.label} className="!p-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${m.color}`}><m.icon className="w-4 h-4" /></div>
                        <div>
                          <p className="text-lg font-bold text-text-primary">{m.value}</p>
                          <p className="text-xs text-text-muted">{m.label}</p>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              )}

              {/* Employer: Applicants Section */}
              {isEmployer && jobApplicants ? (
                <div>
                  <h2 className="text-lg font-semibold text-text-primary mb-4">
                    Applicants ({jobApplicants.applicants.length})
                  </h2>
                  <div className="space-y-3">
                    {jobApplicants.applicants.map((a) => (
                      <ApplicantCard key={a.id} applicant={a} />
                    ))}
                    {jobApplicants.applicants.length === 0 && (
                      <Card className="text-center py-8">
                        <Users className="w-8 h-8 text-text-muted mx-auto mb-2" />
                        <p className="text-sm text-text-muted">No applicants yet</p>
                      </Card>
                    )}
                  </div>
                </div>
              ) : (
                /* Seeker: Job details */
                <>
                  <Card>
                    <h2 className="text-lg font-semibold text-text-primary mb-3">About this role</h2>
                    <p className="text-sm text-text-secondary leading-relaxed">{job.description}</p>
                  </Card>
                  <Card>
                    <h2 className="text-lg font-semibold text-text-primary mb-3">Requirements</h2>
                    <ul className="space-y-2">
                      {job.requirements.map((r, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-text-secondary">
                          <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />{r}
                        </li>
                      ))}
                    </ul>
                  </Card>
                  <Card>
                    <h2 className="text-lg font-semibold text-text-primary mb-3">Responsibilities</h2>
                    <ul className="space-y-2">
                      {job.responsibilities.map((r, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-text-secondary">
                          <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />{r}
                        </li>
                      ))}
                    </ul>
                  </Card>
                  <Card>
                    <h2 className="text-lg font-semibold text-text-primary mb-3">Skills</h2>
                    <div className="flex flex-wrap gap-2">{job.skills.map((s) => <Badge key={s} variant="default" size="md">{s}</Badge>)}</div>
                  </Card>
                  <Card>
                    <h2 className="text-lg font-semibold text-text-primary mb-3">Benefits</h2>
                    <div className="grid sm:grid-cols-2 gap-2">
                      {job.benefits.map((b, i) => (
                        <div key={i} className="flex items-center gap-2 text-sm text-text-secondary">
                          <span className="w-5 h-5 rounded-full bg-success-light flex items-center justify-center text-success text-xs">✓</span>{b}
                        </div>
                      ))}
                    </div>
                  </Card>
                  {relatedJobs.length > 0 && (
                    <div>
                      <h2 className="text-lg font-semibold text-text-primary mb-4">Related positions</h2>
                      <div className="space-y-3">
                        {relatedJobs.map((rj) => (
                          <Link key={rj.id} to={`/jobs/${rj.id}`}>
                            <Card hover className="!p-4">
                              <div className="flex items-center gap-3">
                                <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-xs font-bold ${getCompanyColor(rj.company.id)}`}>{getCompanyInitials(rj.company.name)}</div>
                                <div className="flex-1 min-w-0">
                                  <p className="text-sm font-medium text-text-primary">{rj.title}</p>
                                  <p className="text-xs text-text-muted">{rj.company.name} · {rj.location}</p>
                                </div>
                                <p className="text-xs font-semibold text-text-primary hidden sm:block">{formatSalary(rj.salary)}</p>
                              </div>
                            </Card>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}
            </motion.div>

            {/* Sticky Sidebar */}
            <motion.div initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }} className="space-y-4">
              <Card className="sticky top-24">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-text-muted">Salary Range</p>
                      <p className="text-xl font-bold text-text-primary">{formatSalary(job.salary)}</p>
                      <p className="text-xs text-text-muted">per {job.salary.period}</p>
                    </div>
                    <DollarSign className="w-8 h-8 text-accent-light" />
                  </div>
                  <div className="border-t border-border pt-4 space-y-3">
                    {[['Job type', job.type], ['Experience', job.level], ['Remote', job.isRemote ? 'Yes' : 'No'], ['Applicants', job.applicantCount.toString()]].map(([l, v]) => (
                      <div key={l} className="flex items-center justify-between text-sm">
                        <span className="text-text-muted">{l}</span>
                        <span className="font-medium text-text-primary">{v}</span>
                      </div>
                    ))}
                  </div>
                  <div className="border-t border-border pt-4 space-y-2">
                    {isEmployer ? (
                      <>
                        <Button size="lg" className="w-full" onClick={() => window.location.href = '/dashboard/post-job'}>Edit Listing</Button>
                        <Button variant="outline" size="md" className="w-full" icon={<Share2 className="w-4 h-4" />}>Share Job Link</Button>
                      </>
                    ) : (
                      <>
                        <Button size="lg" className="w-full" onClick={() => setApplyOpen(true)}>Apply Now</Button>
                        <div className="flex gap-2">
                          <Button variant="outline" size="md" className="flex-1" icon={isSaved ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />} onClick={() => toggleSaveJob(job.id)}>
                            {isSaved ? 'Saved' : 'Save'}
                          </Button>
                          <Button variant="outline" size="md" icon={<Share2 className="w-4 h-4" />}>Share</Button>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </Card>
              <Card>
                <h3 className="text-sm font-semibold text-text-primary mb-3">About {job.company.name}</h3>
                <p className="text-xs text-text-secondary mb-3">{job.company.description}</p>
                <div className="space-y-2 text-xs">
                  <div className="flex items-center gap-2 text-text-muted"><Building2 className="w-3.5 h-3.5" />{job.company.industry}</div>
                  <div className="flex items-center gap-2 text-text-muted"><Users className="w-3.5 h-3.5" />{job.company.size} employees</div>
                  <div className="flex items-center gap-2 text-text-muted"><MapPin className="w-3.5 h-3.5" />{job.company.location}</div>
                  <div className="flex items-center gap-2 text-text-muted"><Globe className="w-3.5 h-3.5" />{job.company.openRoles} open roles</div>
                </div>
              </Card>
            </motion.div>
          </div>
        </Container>
      </main>
      <Footer />
      <ApplyModal job={job} isOpen={applyOpen} onClose={() => setApplyOpen(false)} />
    </div>
  );
}
