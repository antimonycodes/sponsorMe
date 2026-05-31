import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Building2, MapPin, Users, Briefcase, Globe, CheckCircle2, Clock, MoreHorizontal } from 'lucide-react';
import { Card, Badge, Button } from '@/components/ui';
import { mockCompanies, getCompanyInitials, getCompanyColor } from '@/data/mock-companies';

const statusVariant: Record<string, 'success' | 'warning' | 'danger'> = { verified: 'success', pending: 'warning', suspended: 'danger' };

export function CompaniesPage() {
  const [search, setSearch] = useState('');
  const companies = mockCompanies.filter((c) =>
    !search || c.name.toLowerCase().includes(search.toLowerCase()) || c.industry.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-text-primary">Companies</h2>
          <p className="text-sm text-text-secondary mt-1">{mockCompanies.length} registered companies on the platform</p>
        </div>
        <Button size="sm" icon={<Building2 className="w-4 h-4" />}>Export</Button>
      </div>

      <Card className="!p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
          <input type="text" placeholder="Search companies or industry..." value={search} onChange={(e) => setSearch(e.target.value)}
            className="w-full h-10 pl-10 pr-4 bg-surface-hover rounded-xl text-sm placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-accent border border-transparent" />
        </div>
      </Card>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {companies.map((company, i) => (
          <motion.div key={company.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
            <Card hover className="!p-5">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-sm font-bold ${getCompanyColor(company.id)}`}>
                    {getCompanyInitials(company.name)}
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-text-primary">{company.name}</h3>
                    <p className="text-xs text-text-muted">{company.industry}</p>
                  </div>
                </div>
                <Badge variant={statusVariant[company.isHiring ? 'verified' : 'pending']} size="sm" dot>
                  {company.isHiring ? 'Verified' : 'Pending'}
                </Badge>
              </div>
              <p className="text-xs text-text-secondary mb-4 line-clamp-2">{company.description}</p>
              <div className="space-y-2 text-xs text-text-muted">
                <div className="flex items-center gap-2"><MapPin className="w-3.5 h-3.5" />{company.location}</div>
                <div className="flex items-center gap-2"><Users className="w-3.5 h-3.5" />{company.size} employees</div>
                <div className="flex items-center gap-2"><Briefcase className="w-3.5 h-3.5" />{company.openRoles} open roles</div>
              </div>
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
                <div className="flex flex-wrap gap-1">
                  {company.benefits.slice(0, 2).map((b) => <Badge key={b} variant="default" size="sm">{b}</Badge>)}
                </div>
                <button className="p-1.5 text-text-muted hover:text-text-primary hover:bg-surface-hover rounded-lg cursor-pointer"><MoreHorizontal className="w-4 h-4" /></button>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
