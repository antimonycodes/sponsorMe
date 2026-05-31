import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Bell, Shield, Palette } from 'lucide-react';
import { Card, Button, Input } from '@/components/ui';
import { useAuthStore } from '@/store/authStore';

export function SettingsPage() {
  const user = useAuthStore((s) => s.user);
  const updateProfile = useAuthStore((s) => s.updateProfile);
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [bio, setBio] = useState(user?.bio || '');
  const [location, setLocation] = useState(user?.location || '');

  const handleSave = () => {
    updateProfile({ name, email, bio, location });
  };

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-text-primary">Settings</h2>
        <p className="text-sm text-text-secondary mt-1">Manage your account preferences</p>
      </div>

      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <Card>
          <div className="flex items-center gap-3 mb-6">
            <User className="w-5 h-5 text-text-muted" />
            <h3 className="text-base font-semibold text-text-primary">Profile</h3>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <Input label="Full Name" value={name} onChange={(e) => setName(e.target.value)} />
            <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            <Input label="Location" value={location} onChange={(e) => setLocation(e.target.value)} />
            <div className="sm:col-span-2">
              <label className="text-sm font-medium text-text-primary block mb-1.5">Bio</label>
              <textarea
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                rows={3}
                className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-accent resize-none"
                placeholder="Tell us about yourself..."
              />
            </div>
          </div>
          <div className="mt-6 flex justify-end">
            <Button onClick={handleSave}>Save Changes</Button>
          </div>
        </Card>
      </motion.div>

      <Card>
        <div className="flex items-center gap-3 mb-4">
          <Bell className="w-5 h-5 text-text-muted" />
          <h3 className="text-base font-semibold text-text-primary">Notifications</h3>
        </div>
        <div className="space-y-3">
          {['Email notifications for new matches', 'Application status updates', 'Weekly job digest', 'Marketing emails'].map((item, i) => (
            <label key={i} className="flex items-center justify-between py-2 cursor-pointer">
              <span className="text-sm text-text-secondary">{item}</span>
              <input type="checkbox" defaultChecked={i < 3} className="w-4 h-4 rounded accent-accent" />
            </label>
          ))}
        </div>
      </Card>

      <Card>
        <div className="flex items-center gap-3 mb-4">
          <Shield className="w-5 h-5 text-text-muted" />
          <h3 className="text-base font-semibold text-text-primary">Security</h3>
        </div>
        <Button variant="outline" size="sm">Change Password</Button>
      </Card>
    </div>
  );
}
