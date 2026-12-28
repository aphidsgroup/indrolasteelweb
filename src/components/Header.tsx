'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight, Globe } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { NAV_LINKS, UI_COPY, localizePath, type Locale } from '@/lib/i18n';
import { cn } from '@/lib/utils';

interface HeaderProps {
  locale: Locale;
}

export function Header({ locale }: HeaderProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const t = UI_COPY[locale];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Determine alternate language link for current route
  const basePath = pathname.startsWith('/ta')
    ? pathname.slice(3) || '/'
    : pathname || '/';
  const toggleHref = locale === 'en' ? localizePath(basePath, 'ta') : basePath;
  const isHome = basePath === '/';
  const darkOverlay = isHome && !scrolled && !menuOpen;

  return (
    <header
      className={cn(
        'fixed top-0 inset-x-0 z-50 transition-all duration-300',
        darkOverlay
          ? 'bg-gradient-to-b from-[#0E1412]/88 to-transparent border-b border-white/10'
          : 'bg-[#FFFFFF]/96 backdrop-blur-md border-b border-[#D4DBD5]'
      )}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 h-[72px] flex items-center justify-between gap-4">
        {/* Authentic Original Brand Logo — Preserved Verbatim */}
        <Link
          href={localizePath('/', locale)}
          className="flex items-center gap-3 shrink-0 group"
          aria-label="Indrola Steel Home"
        >
          <img
            src={darkOverlay ? '/brand/indrola-logo.png' : '/brand/indrola-logo-since2003.png'}
            alt="INDROLA TMT Bars original logo"
            className="h-10 sm:h-11 w-auto object-contain"
            width={110}
            height={52}
          />
          <span
            className={cn(
              'hidden flex-col leading-none border-l pl-3 transition-colors',
              locale === 'ta' ? '2xl:flex' : 'xl:flex',
              darkOverlay ? 'border-white/20 text-white' : 'border-[#D4DBD5] text-[#141917]'
            )}
          >
            <span className="font-display font-bold tracking-[0.06em] text-[15px] uppercase">
              Indrola Steel
            </span>
            <span
              className={cn(
                'text-[10px] tracking-[0.14em] uppercase mt-1',
                darkOverlay ? 'text-[#B8C0C5]' : 'text-[#4B5650]'
              )}
            >
              Coimbatore · Est. 2003
            </span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-0.5 xl:gap-1.5 min-w-0">
          {NAV_LINKS.map((item) => {
            const href = localizePath(item.href, locale);
            const isActive =
              item.href === '/'
                ? basePath === '/'
                : basePath === item.href || basePath.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={href}
                className={cn(
                  'relative py-2 font-medium tracking-[0.01em] transition-colors whitespace-nowrap',
                  locale === 'ta' ? 'px-2 text-[12.5px]' : 'px-2.5 text-[13px]',
                  darkOverlay
                    ? isActive
                      ? 'text-[#F8CE03]'
                      : 'text-white/90 hover:text-[#F8CE03]'
                    : isActive
                      ? 'text-[#103D20] font-semibold'
                      : 'text-[#2B3530] hover:text-[#103D20]'
                )}
              >
                {locale === 'ta' ? item.ta : item.en}
                {isActive && (
                  <span
                    className={cn(
                      'absolute left-2.5 right-2.5 bottom-0.5 h-[2px] -skew-x-12',
                      darkOverlay ? 'bg-[#F8CE03]' : 'bg-[#2F5E2B]'
                    )}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <Link
            href={toggleHref}
            className={cn(
              'hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[12px] font-semibold border transition-colors whitespace-nowrap',
              darkOverlay
                ? 'border-white/25 text-white hover:border-[#F8CE03] hover:text-[#F8CE03]'
                : 'border-[#C8D1CA] text-[#141917] hover:border-[#103D20] hover:bg-[#EBF0EC]'
            )}
            aria-label={locale === 'en' ? 'Switch language to Tamil' : 'Switch language to English'}
          >
            <Globe className="w-3.5 h-3.5" />
            {t.switchLang}
          </Link>

          <Link
            href={localizePath('/quote', locale)}
            className="hidden sm:inline-flex items-center gap-1.5 bg-[#F8CE03] hover:bg-[#F5AE08] text-[#141917] font-semibold text-[13px] px-4 py-2 transition-colors whitespace-nowrap rib-chamfer-tr"
          >
            {t.ctaQuote}
            <ArrowUpRight className="w-4 h-4" />
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className={cn(
              'lg:hidden p-2 border transition-colors',
              darkOverlay
                ? 'border-white/25 text-white hover:border-[#F8CE03]'
                : 'border-[#C8D1CA] text-[#141917] hover:border-[#103D20]'
            )}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden bg-[#103D20] text-white border-t border-white/15"
          >
            <div className="px-4 py-5 space-y-1 max-h-[82vh] overflow-y-auto">
              {NAV_LINKS.map((item) => {
                const href = localizePath(item.href, locale);
                const isActive =
                  item.href === '/'
                    ? basePath === '/'
                    : basePath === item.href || basePath.startsWith(`${item.href}/`);
                return (
                  <Link
                    key={item.href}
                    href={href}
                    onClick={() => setMenuOpen(false)}
                    className={cn(
                      'flex items-center justify-between px-3 py-3 text-[15px] font-medium border-b border-white/10',
                      isActive ? 'text-[#F8CE03]' : 'text-white/95 hover:text-[#F8CE03]'
                    )}
                  >
                    <span>{locale === 'ta' ? item.ta : item.en}</span>
                    {isActive && <span className="w-2 h-2 bg-[#F8CE03] -skew-x-12" />}
                  </Link>
                );
              })}

              <div className="pt-4 flex flex-col sm:flex-row gap-3">
                <Link
                  href={localizePath('/quote', locale)}
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex items-center justify-center gap-2 bg-[#F8CE03] text-[#141917] font-bold text-[14px] px-4 py-3"
                >
                  {t.ctaQuote}
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link
                  href={toggleHref}
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex items-center justify-center gap-2 border border-white/30 text-white font-semibold text-[14px] px-4 py-3"
                >
                  <Globe className="w-4 h-4" />
                  {t.switchLang}
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
