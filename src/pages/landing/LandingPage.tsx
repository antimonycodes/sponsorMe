import { LandingLayout } from '@/components/layouts/LandingLayout';
import { HeroSection } from '@/features/landing/HeroSection';
import { FeaturedCompanies } from '@/features/landing/FeaturedCompanies';
import { HowItWorks } from '@/features/landing/HowItWorks';
import { JobCategories } from '@/features/landing/JobCategories';
import { FeaturedJobs } from '@/features/landing/FeaturedJobs';
import { EmployerBenefits } from '@/features/landing/EmployerBenefits';
import { Testimonials } from '@/features/landing/Testimonials';
import { AnalyticsPreview } from '@/features/landing/AnalyticsPreview';
import { CTASection } from '@/features/landing/CTASection';

export function LandingPage() {
  return (
    <LandingLayout>
      <HeroSection />
      <FeaturedCompanies />
      <HowItWorks />
      <JobCategories />
      <FeaturedJobs />
      <EmployerBenefits />
      <Testimonials />
      <AnalyticsPreview />
      <CTASection />
    </LandingLayout>
  );
}
