import { useAuthStore } from '@/store/authStore';
import { SeekerDashboard } from './seeker/SeekerDashboard';
import { EmployerDashboard } from './employer/EmployerDashboard';
import { AdminDashboard } from './admin/AdminDashboard';

export function DashboardHome() {
  const user = useAuthStore((s) => s.user);

  switch (user?.role) {
    case 'employer':
      return <EmployerDashboard />;
    case 'admin':
      return <AdminDashboard />;
    default:
      return <SeekerDashboard />;
  }
}
