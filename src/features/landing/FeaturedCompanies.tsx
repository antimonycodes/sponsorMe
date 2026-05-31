import { Container } from '@/components/ui';
import { Cloud, Brain, Shield, Leaf, Play, Palette, TrendingUp, Code2, Stethoscope, GraduationCap, Truck, Rocket } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface CompanyBrand {
  name: string;
  icon: LucideIcon;
  roles: number;
}

const companies: CompanyBrand[] = [
  { name: 'TechCorp', icon: Code2, roles: 24 },
  { name: 'DesignStudio', icon: Palette, roles: 12 },
  { name: 'CloudScale', icon: Cloud, roles: 45 },
  { name: 'FinanceFlow', icon: TrendingUp, roles: 18 },
  { name: 'DataMind', icon: Brain, roles: 15 },
  { name: 'GreenEnergy', icon: Leaf, roles: 22 },
  { name: 'HealthPlus', icon: Stethoscope, roles: 20 },
  { name: 'MediaPulse', icon: Play, roles: 16 },
  { name: 'SecureNet', icon: Shield, roles: 14 },
  { name: 'EduLearn', icon: GraduationCap, roles: 10 },
  { name: 'LogiTrack', icon: Truck, roles: 19 },
  { name: 'SpaceIO', icon: Rocket, roles: 8 },
];

function CompanyCard({ company }: { company: CompanyBrand }) {
  return (
    <div className="flex items-center gap-3.5 px-6 py-4 mx-3 bg-surface rounded-xl border border-border hover:shadow-card-hover hover:border-accent/30 transition-all duration-300 cursor-pointer select-none flex-shrink-0 min-w-[200px]">
      <div className="w-10 h-10 rounded-lg bg-accent-light flex items-center justify-center flex-shrink-0">
        <company.icon className="w-5 h-5 text-accent" />
      </div>
      <div>
        <span className="text-sm font-semibold text-text-primary block">{company.name}</span>
        <span className="text-xs text-text-muted">{company.roles} open roles</span>
      </div>
    </div>
  );
}

export function FeaturedCompanies() {
  // Duplicate the list for seamless infinite scroll
  const doubled = [...companies, ...companies];

  return (
    <section className="py-14 border-t border-border-light overflow-hidden">
      <Container size="xl">
        <p className="text-center text-sm font-medium text-text-muted uppercase tracking-wider mb-10">
          Trusted by leading companies worldwide
        </p>
      </Container>

      {/* Marquee slider */}
      <div className="marquee-container">
        <div className="marquee-track">
          {doubled.map((company, i) => (
            <CompanyCard key={`${company.name}-${i}`} company={company} />
          ))}
        </div>
      </div>
    </section>
  );
}
