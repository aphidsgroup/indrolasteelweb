import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { SiteShell } from '@/components/SiteShell';

export default function NotFound() {
  return (
    <SiteShell locale="en">
      <section className="min-h-[70vh] flex items-center justify-center bg-[#0E1813] text-white pt-28 pb-20 px-4">
        <div className="max-w-xl text-center space-y-6">
          <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-[#F8CE03]">Error 404</p>
          <h1 className="font-display text-[64px] sm:text-[84px] font-bold leading-none uppercase">
            Page Not Found
          </h1>
          <p className="text-[16px] text-[#C9D3CC]">
            The page you requested may have moved or does not exist. Explore our TMT grades, weight calculator, or request a quote.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link
              href="/"
              className="inline-flex items-center gap-2 bg-[#F8CE03] text-[#141917] font-bold px-6 py-3"
            >
              Return Home
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 border border-white/35 text-white font-semibold px-6 py-3 hover:border-[#F8CE03]"
            >
              View Products
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
