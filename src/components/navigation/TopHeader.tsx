import { ClipboardCheck, Menu, Search, Zap } from 'lucide-react';
import { Link, useLocation, useSearchParams } from 'react-router';
import { CATEGORIES } from '@/src/data/categories';
import { EQUIPMENT_DATA } from '@/src/data/equipment';
import { countByCategory } from '@/src/lib/equipmentUtils';
import { cn } from '@/src/lib/utils';

interface TopHeaderProps {
  onOpenDrawer: () => void;
}

export function TopHeader({ onOpenDrawer }: TopHeaderProps) {
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const counts = countByCategory(EQUIPMENT_DATA);

  const isHome = location.pathname === '/';
  const isCatalog = location.pathname === '/catalog';
  const isQuiz = location.pathname === '/quiz';
  const activeCategory = searchParams.get('kategori');

  return (
    <header className="sticky top-0 z-30 border-b-2 border-[#14171A] bg-[#FCFBF8]">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={onOpenDrawer}
            aria-label="Buka menu navigasi"
            className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-md border border-[#D3CCC0] bg-[#F4F1EA] text-[#14171A] transition-colors hover:border-[#14171A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D95D14] lg:hidden cursor-pointer"
          >
            <Menu className="h-4 w-4" aria-hidden="true" />
          </button>

          <Link
            to="/"
            className="flex items-center gap-3 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D95D14]"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#14171A] text-[#D95D14]">
              <Zap className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="font-display text-sm font-bold tracking-tight text-[#14171A] sm:text-base">
                Peralatan Listrik
              </span>
              <span className="hidden text-[11px] font-medium text-[#4B525B] sm:block">
                Panduan Teknis &amp; Keselamatan
              </span>
            </span>
          </Link>
        </div>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-1 lg:flex">
          <Link
            to="/"
            className={cn(
              'rounded-md px-3 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D95D14]',
              isHome
                ? 'bg-[#14171A] text-[#FCFBF8]'
                : 'text-[#4B525B] hover:bg-[#EAE5DA] hover:text-[#14171A]'
            )}
          >
            Beranda
          </Link>

          <Link
            to="/catalog"
            className={cn(
              'inline-flex items-center gap-1.5 rounded-md px-3 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D95D14]',
              isCatalog && !activeCategory
                ? 'bg-[#14171A] text-[#FCFBF8]'
                : 'text-[#4B525B] hover:bg-[#EAE5DA] hover:text-[#14171A]'
            )}
          >
            <span>Semua Alat</span>
            <span
              className={cn(
                'font-mono text-xs tabular-nums',
                isCatalog && !activeCategory ? 'text-[#D95D14]' : 'text-[#68707A]'
              )}
            >
              ({counts.semua})
            </span>
          </Link>

          <span className="mx-1.5 h-5 w-px bg-[#D3CCC0]" aria-hidden="true" />

          {CATEGORIES.map((category) => {
            const isSelected = isCatalog && activeCategory === category.id;
            return (
              <Link
                key={category.id}
                to={`/catalog?kategori=${category.id}`}
                className={cn(
                  'rounded-md px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D95D14]',
                  isSelected
                    ? 'bg-[#F9EBE2] font-semibold text-[#B84B0B]'
                    : 'text-[#4B525B] hover:bg-[#EAE5DA] hover:text-[#14171A]'
                )}
              >
                {category.shortName}
              </Link>
            );
          })}

          <span className="mx-1.5 h-5 w-px bg-[#D3CCC0]" aria-hidden="true" />

          <Link
            to="/quiz"
            className={cn(
              'inline-flex items-center gap-1.5 rounded-md px-3 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D95D14]',
              isQuiz
                ? 'bg-[#D95D14] text-white'
                : 'text-[#14171A] hover:bg-[#F9EBE2] hover:text-[#B84B0B]'
            )}
          >
            <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
            <span>Kuis</span>
          </Link>
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Link
            to="/catalog"
            className="inline-flex min-h-[38px] items-center gap-2 rounded-md border border-[#14171A] bg-[#FCFBF8] px-3 py-1.5 text-xs font-semibold text-[#14171A] whitespace-nowrap transition-colors hover:bg-[#14171A] hover:text-[#FCFBF8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D95D14]"
          >
            <Search className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Cari Alat</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
