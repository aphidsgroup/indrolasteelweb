import { Header } from './Header';
import { Footer } from './Footer';
import { MobileActionBar } from './MobileActionBar';
import { FloatingContactActions } from './FloatingContactActions';
import type { Locale } from '@/lib/i18n';

export function SiteShell({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  return (
    <div lang={locale} className="min-h-screen flex flex-col">
      <Header locale={locale} />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer locale={locale} />
      <FloatingContactActions locale={locale} />
      <MobileActionBar locale={locale} />
    </div>
  );
}
