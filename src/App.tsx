import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import { LandingPage } from '@/pages/landing/LandingPage';
import { LoginPage } from '@/pages/auth/LoginPage';
import { RegisterPage } from '@/pages/auth/RegisterPage';
import { DashboardLayout } from '@/components/layouts/DashboardLayout';
import { DashboardHome } from '@/pages/dashboard/DashboardHome';
import { DashboardJobsPage } from '@/pages/dashboard/jobs/DashboardJobsPage';
import { AnalyticsPage } from '@/pages/dashboard/analytics/AnalyticsPage';
import { SettingsPage } from '@/pages/dashboard/settings/SettingsPage';
import { ApplicationsPage } from '@/pages/dashboard/applications/ApplicationsPage';
import { SavedJobsPage } from '@/pages/dashboard/saved/SavedJobsPage';
import { PostJobPage } from '@/pages/dashboard/employer/PostJobPage';
import { ApplicantsPage } from '@/pages/dashboard/employer/ApplicantsPage';
import { UsersPage } from '@/pages/dashboard/admin/UsersPage';
import { CompaniesPage } from '@/pages/dashboard/admin/CompaniesPage';
import { SingleJobPage } from '@/pages/jobs/SingleJobPage';
import { PublicJobsPage } from '@/pages/jobs/PublicJobsPage';
import { NotificationsPage } from '@/pages/dashboard/notifications/NotificationsPage';
import { MessagesPage } from '@/pages/dashboard/messages/MessagesPage';
import { ProtectedRoute } from '@/routes/ProtectedRoute';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
      retry: 1,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/jobs" element={<PublicJobsPage />} />
          <Route path="/jobs/:id" element={<SingleJobPage />} />

          {/* Protected dashboard routes */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<DashboardHome />} />
            <Route path="jobs" element={<DashboardJobsPage />} />
            <Route path="applications" element={<ApplicationsPage />} />
            <Route path="saved" element={<SavedJobsPage />} />
            <Route path="analytics" element={<AnalyticsPage />} />
            <Route path="settings" element={<SettingsPage />} />
            <Route path="notifications" element={<NotificationsPage />} />
            <Route path="messages" element={<MessagesPage />} />

            {/* Employer-only */}
            <Route path="post-job" element={<PostJobPage />} />
            <Route path="applicants" element={<ApplicantsPage />} />

            {/* Admin-only */}
            <Route path="users" element={<UsersPage />} />
            <Route path="companies" element={<CompaniesPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
