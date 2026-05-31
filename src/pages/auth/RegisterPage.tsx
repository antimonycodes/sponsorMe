import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, User, Briefcase, Building2, Shield } from 'lucide-react';
import { Button, Input, Logo } from '@/components/ui';
import { useAuthStore } from '@/store/authStore';
import type { UserRole } from '@/types';

const roles: { value: UserRole; label: string; icon: React.ReactNode; desc: string }[] = [
  { value: 'seeker', label: 'Job Seeker', icon: <Briefcase className="w-5 h-5" />, desc: 'Find your next role' },
  { value: 'employer', label: 'Employer', icon: <Building2 className="w-5 h-5" />, desc: 'Post jobs and hire' },
  { value: 'admin', label: 'Admin', icon: <Shield className="w-5 h-5" />, desc: 'Platform management' },
];

export function RegisterPage() {
  const navigate = useNavigate();
  const register = useAuthStore((s) => s.register);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [selectedRole, setSelectedRole] = useState<UserRole>('seeker');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    register({ name: name || 'New User', email: email || 'user@joob.com', role: selectedRole });
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex">
      {/* Left panel — banner */}
      <div className="hidden lg:flex lg:w-[45%] relative overflow-hidden">
        <img src="/auth-banner.png" alt="Join SponsorMe" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-primary/70" />
        <div className="relative z-10 flex flex-col justify-between p-12 w-full">
          <Logo size="md" className="[&_span]:text-white [&_img]:brightness-200" />
          <div>
            <h2 className="text-4xl font-bold text-white leading-tight mb-4">
              Start your journey<br />with SponsorMe today
            </h2>
            <p className="text-lg text-slate-300 max-w-md">
              Whether you're looking for your next role or building a team, SponsorMe has the tools you need to succeed.
            </p>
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
          <div className="lg:hidden mb-8 flex justify-center"><Logo size="sm" /></div>
          <h1 className="text-2xl font-bold text-text-primary mb-2">Create your account</h1>
          <p className="text-sm text-text-secondary mb-8">Get started with SponsorMe in minutes</p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="text-sm font-medium text-text-primary block mb-3">I want to...</label>
              <div className="grid grid-cols-3 gap-2">
                {roles.map((role) => (
                  <button key={role.value} type="button" onClick={() => setSelectedRole(role.value)}
                    className={`flex flex-col items-center gap-2 p-4 rounded-xl border text-center transition-all cursor-pointer ${
                      selectedRole === role.value ? 'border-accent bg-accent-light text-accent' : 'border-border text-text-secondary hover:border-text-muted'
                    }`}>
                    {role.icon}
                    <span className="text-xs font-medium">{role.label}</span>
                    <span className="text-[10px] text-text-muted">{role.desc}</span>
                  </button>
                ))}
              </div>
            </div>
            <Input label="Full Name" placeholder="John Doe" icon={<User className="w-4 h-4" />} value={name} onChange={(e) => setName(e.target.value)} />
            <Input label="Email" type="email" placeholder="you@example.com" icon={<Mail className="w-4 h-4" />} value={email} onChange={(e) => setEmail(e.target.value)} />
            <Input label="Password" type="password" placeholder="Create a strong password" icon={<Lock className="w-4 h-4" />} />
            <Button type="submit" size="lg" className="w-full">Create Account</Button>
          </form>

          <p className="mt-6 text-sm text-text-muted text-center">
            Already have an account?{' '}
            <Link to="/login" className="text-accent hover:text-accent-hover font-medium">Sign in</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
