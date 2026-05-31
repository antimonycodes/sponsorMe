import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Upload, FileText, CheckCircle2, Briefcase } from 'lucide-react';
import { Button, Input, Badge } from '@/components/ui';
import type { Job } from '@/types';

interface ApplyModalProps {
  job: Job;
  isOpen: boolean;
  onClose: () => void;
}

export function ApplyModal({ job, isOpen, onClose }: ApplyModalProps) {
  const [step, setStep] = useState<'form' | 'success'>('form');
  const [resumeName, setResumeName] = useState('');
  const [coverLetter, setCoverLetter] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('success');
  };

  const handleClose = () => {
    setStep('form');
    setResumeName('');
    setCoverLetter('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
            onClick={handleClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-white rounded-2xl shadow-modal w-full max-w-lg max-h-[90vh] overflow-y-auto">
              {step === 'form' ? (
                <>
                  {/* Header */}
                  <div className="flex items-center justify-between p-6 border-b border-border">
                    <div>
                      <h2 className="text-lg font-semibold text-text-primary">Apply to {job.company.name}</h2>
                      <p className="text-sm text-text-muted mt-0.5">{job.title}</p>
                    </div>
                    <button onClick={handleClose} className="p-2 text-text-muted hover:text-text-primary hover:bg-surface-hover rounded-lg cursor-pointer">
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Form */}
                  <form onSubmit={handleSubmit} className="p-6 space-y-5">
                    <div className="grid grid-cols-2 gap-4">
                      <Input label="First Name" placeholder="John" required />
                      <Input label="Last Name" placeholder="Doe" required />
                    </div>
                    <Input label="Email" type="email" placeholder="john@example.com" required />
                    <Input label="Phone" type="tel" placeholder="+1 (555) 000-0000" />
                    <Input label="LinkedIn / Portfolio URL" placeholder="https://linkedin.com/in/johndoe" />

                    {/* Resume Upload */}
                    <div>
                      <label className="text-sm font-medium text-text-primary block mb-1.5">Resume / CV *</label>
                      <label className="flex items-center justify-center gap-3 p-6 border-2 border-dashed border-border rounded-xl cursor-pointer hover:border-accent hover:bg-accent-light/30 transition-colors">
                        <input
                          type="file"
                          accept=".pdf,.doc,.docx"
                          className="hidden"
                          onChange={(e) => setResumeName(e.target.files?.[0]?.name || '')}
                        />
                        {resumeName ? (
                          <div className="flex items-center gap-2 text-accent">
                            <FileText className="w-5 h-5" />
                            <span className="text-sm font-medium">{resumeName}</span>
                            <Badge variant="success" size="sm">Uploaded</Badge>
                          </div>
                        ) : (
                          <div className="text-center">
                            <Upload className="w-6 h-6 text-text-muted mx-auto mb-1" />
                            <p className="text-sm text-text-secondary">Click to upload your resume</p>
                            <p className="text-xs text-text-muted mt-0.5">PDF, DOC, DOCX · Max 5MB</p>
                          </div>
                        )}
                      </label>
                    </div>

                    {/* Cover Letter */}
                    <div>
                      <label className="text-sm font-medium text-text-primary block mb-1.5">Cover Letter</label>
                      <textarea
                        value={coverLetter}
                        onChange={(e) => setCoverLetter(e.target.value)}
                        rows={5}
                        placeholder="Tell the hiring team why you're a great fit for this role..."
                        className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-accent resize-none"
                      />
                      <p className="text-xs text-text-muted mt-1 text-right">{coverLetter.length}/2000</p>
                    </div>

                    {/* Skills match */}
                    <div className="bg-surface-hover rounded-xl p-4">
                      <p className="text-xs font-medium text-text-secondary mb-2">Relevant skills for this role:</p>
                      <div className="flex flex-wrap gap-1.5">
                        {job.skills.map((s) => (
                          <Badge key={s} variant="default" size="sm">{s}</Badge>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-3 pt-2">
                      <Button variant="outline" type="button" onClick={handleClose} className="flex-1">Cancel</Button>
                      <Button type="submit" className="flex-1">Submit Application</Button>
                    </div>
                  </form>
                </>
              ) : (
                /* Success State */
                <div className="p-8 text-center">
                  <motion.div initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', damping: 15 }}>
                    <div className="w-16 h-16 rounded-full bg-success-light flex items-center justify-center mx-auto mb-4">
                      <CheckCircle2 className="w-8 h-8 text-success" />
                    </div>
                  </motion.div>
                  <h2 className="text-xl font-bold text-text-primary mb-2">Application Submitted!</h2>
                  <p className="text-sm text-text-secondary mb-1">Your application for <strong>{job.title}</strong> at <strong>{job.company.name}</strong> has been submitted successfully.</p>
                  <p className="text-xs text-text-muted mb-6">You'll receive a confirmation email shortly. Track your application status in your dashboard.</p>
                  <div className="flex gap-3 justify-center">
                    <Button variant="outline" onClick={handleClose}>Close</Button>
                    <Button onClick={() => window.location.href = '/dashboard/applications'} icon={<Briefcase className="w-4 h-4" />}>
                      View Applications
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
