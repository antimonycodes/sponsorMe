import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, Eye, EyeOff, Briefcase, Building2, Shield } from 'lucide-react';
import { Button, Input, Logo } from '@/components/ui';
import { useAuthStore } from '@/store/authStore';
import type { UserRole } from '@/types';

const roles: { value: UserRole; label: string; icon: React.ReactNode; desc: string }[] = [
  { value: 'seeker', label: 'Job Seeker', icon: <Briefcase className="w-5 h-5" />, desc: 'Find your dream job' },
  { value: 'employer', label: 'Employer', icon: <Building2 className="w-5 h-5" />, desc: 'Hire top talent' },
  { value: 'admin', label: 'Admin', icon: <Shield className="w-5 h-5" />, desc: 'Manage platform' },
];

export function LoginPage() {
  const navigate = useNavigate();
  const login = useAuthStore((s) => s.login);
  const [email, setEmail] = useState('demo@joob.com');
  const [name, setName] = useState('Alex Johnson');
  const [showPassword, setShowPassword] = useState(false);
  const [selectedRole, setSelectedRole] = useState<UserRole>('seeker');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login(email, name, selectedRole);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex">
      {/* Left panel — branding with banner */}
      <div className="hidden lg:flex lg:w-[45%] relative overflow-hidden">
        <img
          src="/auth-banner.png"
          alt="Career growth illustration"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-primary/70" />
        <div className="relative z-10 flex flex-col justify-between p-12 w-full">
          <Logo size="md" className="[&_span]:text-white [&_img]:brightness-200" />
          <div>
            <h2 className="text-4xl font-bold text-white leading-tight mb-4">
              Welcome back to<br />the future of hiring
            </h2>
            <p className="text-lg text-slate-300 max-w-md">
              Join thousands of professionals using SponsorMe to advance their careers and build exceptional teams.
            </p>
            <div className="mt-10 flex items-center gap-6">
              {[{ v: '12K+', l: 'Active Jobs' }, { v: '3.2K+', l: 'Companies' }, { v: '500K+', l: 'Professionals' }].map((s, i) => (
                <div key={i} className="text-center">
                  <p className="text-2xl font-bold text-white">{s.v}</p>
                  <p className="text-sm text-slate-400">{s.l}</p>
                </div>
              ))}
            </div>
          </div>
          <p className="text-sm text-slate-500">© {new Date().getFullYear()} SponsorMe. All rights reserved.</p>
        </div>
      </div>

      {/* Right panel — form */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12 bg-white">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="w-full max-w-md"
        >
          <div className="lg:hidden mb-8"><Logo size="sm" /></div>
          <h1 className="text-2xl font-bold text-text-primary mb-2">Sign in to SponsorMe</h1>
          <p className="text-sm text-text-secondary mb-8">Enter your details to access your dashboard</p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <Input label="Full Name" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} />
            <Input label="Email" type="email" placeholder="you@example.com" icon={<Mail className="w-4 h-4" />} value={email} onChange={(e) => setEmail(e.target.value)} />
            <div className="relative">
              <Input label="Password" type={showPassword ? 'text' : 'password'} placeholder="••••••••" icon={<Lock className="w-4 h-4" />} defaultValue="password123" />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-9 text-text-muted hover:text-text-primary cursor-pointer">
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            <div>
              <label className="text-sm font-medium text-text-primary block mb-2">Sign in as</label>
              <div className="grid grid-cols-3 gap-2">
                {roles.map((role) => (
                  <button key={role.value} type="button" onClick={() => setSelectedRole(role.value)}
                    className={`flex flex-col items-center gap-1.5 p-3 rounded-xl border text-center transition-all cursor-pointer ${
                      selectedRole === role.value ? 'border-accent bg-accent-light text-accent' : 'border-border text-text-secondary hover:border-text-muted'
                    }`}>
                    {role.icon}
                    <span className="text-xs font-medium">{role.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <Button type="submit" size="lg" className="w-full">Sign In</Button>
          </form>

          <p className="mt-6 text-sm text-text-muted text-center">
            Don't have an account?{' '}
            <Link to="/register" className="text-accent hover:text-accent-hover font-medium">Create account</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
