import { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Clock, CheckCircle2, XCircle, AlertCircle, Eye, MapPin, Building2 } from 'lucide-react';
import { Card, Badge } from '@/components/ui';
import { mockJobs, formatSalary } from '@/data/mock-jobs';
import { getCompanyInitials, getCompanyColor } from '@/data/mock-companies';
import { Link } from 'react-router-dom';

type AppStatus = 'applied' | 'screening' | 'interview' | 'offer' | 'rejected';

interface Application {
  id: string;
  jobId: string;
  status: AppStatus;
  appliedAt: string;
  lastUpdated: string;
  notes?: string;
}

const statusConfig: Record<AppStatus, { label: string; icon: React.ReactNode; variant: string; color: string }> = {
  applied: { label: 'Applied', icon: <FileText className="w-3.5 h-3.5" />, variant: 'default', color: 'text-text-muted' },
  screening: { label: 'Screening', icon: <Eye className="w-3.5 h-3.5" />, variant: 'warning', color: 'text-warning' },
  interview: { label: 'Interview', icon: <AlertCircle className="w-3.5 h-3.5" />, variant: 'accent', color: 'text-accent' },
  offer: { label: 'Offer', icon: <CheckCircle2 className="w-3.5 h-3.5" />, variant: 'success', color: 'text-success' },
  rejected: { label: 'Rejected', icon: <XCircle className="w-3.5 h-3.5" />, variant: 'danger', color: 'text-danger' },
};

const mockApplications: Application[] = [
  { id: 'a1', jobId: '1', status: 'interview', appliedAt: '2024-01-08', lastUpdated: '2024-01-12', notes: 'Technical round scheduled for Jan 15' },
  { id: 'a2', jobId: '2', status: 'screening', appliedAt: '2024-01-10', lastUpdated: '2024-01-11', notes: 'Resume under review' },
  { id: 'a3', jobId: '3', status: 'applied', appliedAt: '2024-01-12', lastUpdated: '2024-01-12' },
  { id: 'a4', jobId: '4', status: 'offer', appliedAt: '2023-12-20', lastUpdated: '2024-01-10', notes: 'Offer letter sent - $145K base' },
  { id: 'a5', jobId: '5', status: 'rejected', appliedAt: '2023-12-15', lastUpdated: '2024-01-05', notes: 'Position filled internally' },
  { id: 'a6', jobId: '6', status: 'interview', appliedAt: '2024-01-06', lastUpdated: '2024-01-11', notes: 'Final round with VP Engineering' },
  { id: 'a7', jobId: '7', status: 'applied', appliedAt: '2024-01-13', lastUpdated: '2024-01-13' },
  { id: 'a8', jobId: '8', status: 'screening', appliedAt: '2024-01-09', lastUpdated: '2024-01-12', notes: 'Skills assessment pending' },
];

const statusCounts = {
  all: mockApplications.length,
  applied: mockApplications.filter((a) => a.status === 'applied').length,
  screening: mockApplications.filter((a) => a.status === 'screening').length,
  interview: mockApplications.filter((a) => a.status === 'interview').length,
  offer: mockApplications.filter((a) => a.status === 'offer').length,
  rejected: mockApplications.filter((a) => a.status === 'rejected').length,
};

export function ApplicationsPage() {
  const [filter, setFilter] = useState<AppStatus | 'all'>('all');
  const filtered = filter === 'all' ? mockApplications : mockApplications.filter((a) => a.status === filter);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-text-primary">My Applications</h2>
        <p className="text-sm text-text-secondary mt-1">Track the status of your job applications</p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {([['all', 'All', 'bg-gray-50 text-text-primary'] as const,
          ['applied', 'Applied', 'bg-gray-50 text-text-muted'] as const,
          ['screening', 'Screening', 'bg-warning-light text-warning'] as const,
          ['interview', 'Interview', 'bg-accent-light text-accent'] as const,
          ['offer', 'Offer', 'bg-success-light text-success'] as const,
          ['rejected', 'Rejected', 'bg-danger-light text-danger'] as const,
        ]).map(([key, label, color]) => (
          <button key={key} onClick={() => setFilter(key)}
            className={`p-3 rounded-xl border text-center transition-all cursor-pointer ${
              filter === key ? 'border-accent bg-accent-light' : 'border-border bg-white hover:border-text-muted'
            }`}>
            <p className="text-xl font-bold text-text-primary">{statusCounts[key]}</p>
            <p className="text-xs text-text-muted">{label}</p>
          </button>
        ))}
      </div>

      {/* Application list */}
      <div className="space-y-3">
        {filtered.map((app, i) => {
          const job = mockJobs.find((j) => j.id === app.jobId);
          if (!job) return null;
          const config = statusConfig[app.status];

          return (
            <motion.div key={app.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
              <Link to={`/jobs/${job.id}`}>
                <Card hover className="!p-5">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                    <div className={`w-11 h-11 rounded-xl flex-shrink-0 flex items-center justify-center text-xs font-bold ${getCompanyColor(job.company.id)}`}>
                      {getCompanyInitials(job.company.name)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-semibold text-text-primary">{job.title}</h3>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1">
                        <span className="text-xs text-text-muted flex items-center gap-1"><Building2 className="w-3 h-3" />{job.company.name}</span>
                        <span className="text-xs text-text-muted flex items-center gap-1"><MapPin className="w-3 h-3" />{job.location}</span>
                        <span className="text-xs text-text-muted">{formatSalary(job.salary)}</span>
                      </div>
                      {app.notes && <p className="text-xs text-text-muted mt-2 italic">"{app.notes}"</p>}
                    </div>
                    <div className="flex items-center gap-3 flex-shrink-0">
                      <div className="text-right hidden sm:block">
                        <p className="text-xs text-text-muted">Applied {new Date(app.appliedAt).toLocaleDateString()}</p>
                        <p className="text-xs text-text-muted">Updated {new Date(app.lastUpdated).toLocaleDateString()}</p>
                      </div>
                      <Badge variant={config.variant as 'default' | 'accent' | 'success' | 'warning' | 'danger'} size="sm" dot>
                        {config.label}
                      </Badge>
                    </div>
                  </div>
                </Card>
              </Link>
            </motion.div>
          );
        })}

        {filtered.length === 0 && (
          <Card className="text-center py-12">
            <FileText className="w-10 h-10 text-text-muted mx-auto mb-3" />
            <p className="text-sm font-medium text-text-primary">No applications found</p>
            <p className="text-xs text-text-muted mt-1">You haven't applied to any jobs with this status yet</p>
          </Card>
        )}
      </div>
    </div>
  );
}

