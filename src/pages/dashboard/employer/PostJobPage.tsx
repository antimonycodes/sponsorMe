import { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, MapPin, DollarSign, FileText, CheckCircle2 } from 'lucide-react';
import { Card, Button, Input, Badge } from '@/components/ui';

const jobTypes = ['Full-time', 'Part-time', 'Contract', 'Freelance', 'Internship'];
const levels = ['Entry', 'Mid', 'Senior', 'Lead', 'Executive'];

export function PostJobPage() {
  const [submitted, setSubmitted] = useState(false);
  const [selectedType, setSelectedType] = useState('Full-time');
  const [selectedLevel, setSelectedLevel] = useState('Mid');

  if (submitted) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
          <Card className="text-center py-12 px-8 max-w-md">
            <div className="w-16 h-16 rounded-full bg-success-light flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8 text-success" />
            </div>
            <h2 className="text-xl font-bold text-text-primary mb-2">Job Posted Successfully!</h2>
            <p className="text-sm text-text-secondary mb-6">Your job listing is now live and visible to candidates.</p>
            <div className="flex gap-3 justify-center">
              <Button variant="outline" onClick={() => setSubmitted(false)}>Post Another</Button>
              <Button>View Listing</Button>
            </div>
          </Card>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-text-primary">Post a New Job</h2>
        <p className="text-sm text-text-secondary mt-1">Fill in the details to create a new job listing</p>
      </div>

      <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="space-y-6">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <Card>
            <div className="flex items-center gap-2 mb-4"><Briefcase className="w-5 h-5 text-text-muted" /><h3 className="text-base font-semibold">Job Details</h3></div>
            <div className="grid sm:grid-cols-2 gap-4">
              <Input label="Job Title" placeholder="e.g. Senior Frontend Engineer" />
              <Input label="Department" placeholder="e.g. Engineering" />
            </div>
            <div className="mt-4">
              <label className="text-sm font-medium text-text-primary block mb-1.5">Description</label>
              <textarea rows={5} placeholder="Describe the role, team, and what makes it great..."
                className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-accent resize-none" />
            </div>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
          <Card>
            <div className="flex items-center gap-2 mb-4"><FileText className="w-5 h-5 text-text-muted" /><h3 className="text-base font-semibold">Requirements & Skills</h3></div>
            <div>
              <label className="text-sm font-medium text-text-primary block mb-1.5">Requirements (one per line)</label>
              <textarea rows={4} placeholder="5+ years of experience with React&#10;Strong TypeScript skills&#10;Experience with design systems"
                className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-accent resize-none" />
            </div>
            <div className="mt-4">
              <Input label="Skills (comma separated)" placeholder="React, TypeScript, Node.js, AWS" />
            </div>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Card>
            <div className="flex items-center gap-2 mb-4"><MapPin className="w-5 h-5 text-text-muted" /><h3 className="text-base font-semibold">Location & Type</h3></div>
            <div className="grid sm:grid-cols-2 gap-4">
              <Input label="Location" placeholder="San Francisco, CA" />
              <div>
                <label className="text-sm font-medium text-text-primary block mb-1.5">Job Type</label>
                <div className="flex flex-wrap gap-1.5">
                  {jobTypes.map((t) => (
                    <button key={t} type="button" onClick={() => setSelectedType(t)}
                      className={`px-3 py-1.5 text-xs rounded-lg border cursor-pointer transition-colors ${selectedType === t ? 'bg-accent-light text-accent border-accent/30' : 'bg-white text-text-secondary border-border hover:border-text-muted'}`}>
                      {t}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-text-primary block mb-1.5">Experience Level</label>
                <div className="flex flex-wrap gap-1.5">
                  {levels.map((l) => (
                    <button key={l} type="button" onClick={() => setSelectedLevel(l)}
                      className={`px-3 py-1.5 text-xs rounded-lg border cursor-pointer transition-colors ${selectedLevel === l ? 'bg-accent-light text-accent border-accent/30' : 'bg-white text-text-secondary border-border hover:border-text-muted'}`}>
                      {l}
                    </button>
                  ))}
                </div>
              </div>
              <label className="flex items-center gap-2 cursor-pointer self-end">
                <input type="checkbox" className="w-4 h-4 rounded accent-accent" />
                <span className="text-sm text-text-secondary">Remote friendly</span>
              </label>
            </div>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
          <Card>
            <div className="flex items-center gap-2 mb-4"><DollarSign className="w-5 h-5 text-text-muted" /><h3 className="text-base font-semibold">Compensation</h3></div>
            <div className="grid sm:grid-cols-3 gap-4">
              <Input label="Min Salary" type="number" placeholder="80000" />
              <Input label="Max Salary" type="number" placeholder="140000" />
              <div>
                <label className="text-sm font-medium text-text-primary block mb-1.5">Currency</label>
                <select className="w-full h-10 px-4 bg-white border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-accent">
                  <option>USD</option>
                  <option>EUR</option>
                  <option>GBP</option>
                </select>
              </div>
            </div>
          </Card>
        </motion.div>

        <div className="flex items-center justify-end gap-3 pt-2">
          <Button variant="outline" type="button">Save as Draft</Button>
          <Button type="submit" size="lg">Publish Job</Button>
        </div>
      </form>
    </div>
  );
}
