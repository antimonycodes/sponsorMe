import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User, UserRole } from '@/types';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, name: string, role: UserRole) => void;
  register: (data: { name: string; email: string; role: UserRole }) => void;
  logout: () => void;
  updateProfile: (data: Partial<User>) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,

      login: (email, name, role) => {
        const user: User = {
          id: crypto.randomUUID(),
          name,
          email,
          role,
          avatar: undefined,
          title: role === 'employer' ? 'Hiring Manager' : role === 'admin' ? 'Platform Admin' : 'Software Engineer',
          company: role === 'employer' ? 'TechCorp' : undefined,
          bio: '',
          skills: role === 'seeker' ? ['React', 'TypeScript', 'Node.js'] : [],
          location: 'San Francisco, CA',
          createdAt: new Date().toISOString(),
        };
        set({ user, isAuthenticated: true });
      },

      register: (data) => {
        const user: User = {
          id: crypto.randomUUID(),
          name: data.name,
          email: data.email,
          role: data.role,
          avatar: undefined,
          skills: [],
          location: '',
          createdAt: new Date().toISOString(),
        };
        set({ user, isAuthenticated: true });
      },

      logout: () => {
        set({ user: null, isAuthenticated: false });
      },

      updateProfile: (data) => {
        set((state) => ({
          user: state.user ? { ...state.user, ...data } : null,
        }));
      },
    }),
    { name: 'sponsorme-auth' }
  )
);
