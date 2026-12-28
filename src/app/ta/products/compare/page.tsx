import type { Metadata } from 'next';
import { SiteShell } from '@/components/SiteShell';
import { PageHero } from '@/components/PageHero';
import { GradeComparisonTable } from '@/components/GradeComparisonTable';

export const metadata: Metadata = {
  title: 'Compare Fe500 vs Fe500D vs Fe550 vs Fe550D TMT Bars',
  description: 'Side-by-side IS 1786:2008 mechanical and chemical comparison across Indrola TMT bar grades.',
  alternates: { canonical: '/ta/products/compare', languages: { 'en-IN': '/products/compare', 'ta-IN': '/ta/products/compare' } },
};

export default function Page() {
  return (
    <SiteShell locale="ta">
      <PageHero
        locale="ta"
        eyebrow="IS 1786:2008 Comparison"
        title="Compare TMT Grades"
        description="Side-by-side mechanical strength, ductility, elongation, and chemical composition limits across Fe500, Fe500D, Fe550, and Fe550D."
        breadcrumbs={[{ label: 'Products', href: '/products' }, { label: 'Compare' }]}
      />
      <section className="py-16 lg:py-24 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <GradeComparisonTable locale="ta" />
      </section>
    </SiteShell>
  );
}
