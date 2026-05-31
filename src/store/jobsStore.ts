import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Job } from '@/types';
import { mockJobs } from '@/data/mock-jobs';

interface JobsState {
  jobs: Job[];
  savedJobs: string[];
  recentlyViewed: string[];
  searchQuery: string;
  filters: {
    type: string[];
    level: string[];
    location: string;
    remoteOnly: boolean;
    salaryMin: number;
    salaryMax: number;
  };
  setSearchQuery: (query: string) => void;
  setFilters: (filters: Partial<JobsState['filters']>) => void;
  resetFilters: () => void;
  toggleSaveJob: (jobId: string) => void;
  addRecentlyViewed: (jobId: string) => void;
  getFilteredJobs: () => Job[];
}

const defaultFilters = {
  type: [],
  level: [],
  location: '',
  remoteOnly: false,
  salaryMin: 0,
  salaryMax: 500000,
};

export const useJobsStore = create<JobsState>()(
  persist(
    (set, get) => ({
      jobs: mockJobs,
      savedJobs: [],
      recentlyViewed: [],
      searchQuery: '',
      filters: { ...defaultFilters },

      setSearchQuery: (query) => set({ searchQuery: query }),

      setFilters: (filters) =>
        set((s) => ({ filters: { ...s.filters, ...filters } })),

      resetFilters: () => set({ filters: { ...defaultFilters }, searchQuery: '' }),

      toggleSaveJob: (jobId) =>
        set((s) => ({
          savedJobs: s.savedJobs.includes(jobId)
            ? s.savedJobs.filter((id) => id !== jobId)
            : [...s.savedJobs, jobId],
        })),

      addRecentlyViewed: (jobId) =>
        set((s) => ({
          recentlyViewed: [jobId, ...s.recentlyViewed.filter((id) => id !== jobId)].slice(0, 10),
        })),

      getFilteredJobs: () => {
        const { jobs, searchQuery, filters } = get();
        return jobs.filter((job) => {
          if (searchQuery) {
            const q = searchQuery.toLowerCase();
            const match = job.title.toLowerCase().includes(q) ||
              job.company.name.toLowerCase().includes(q) ||
              job.skills.some((s) => s.toLowerCase().includes(q));
            if (!match) return false;
          }
          if (filters.type.length && !filters.type.includes(job.type)) return false;
          if (filters.level.length && !filters.level.includes(job.level)) return false;
          if (filters.remoteOnly && !job.isRemote) return false;
          if (filters.location && !job.location.toLowerCase().includes(filters.location.toLowerCase())) return false;
          if (job.salary.min < filters.salaryMin) return false;
          if (job.salary.max > filters.salaryMax) return false;
          return true;
        });
      },
    }),
    { name: 'sponsorme-jobs', partialize: (state) => ({ savedJobs: state.savedJobs, recentlyViewed: state.recentlyViewed }) }
  )
);
