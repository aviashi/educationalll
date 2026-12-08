import { useEffect } from 'react';
import { BookOpen, ClipboardCheck, Home, LayoutGrid, X, Zap } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Link, useLocation, useSearchParams } from 'react-router';
import { DESKTOP_EASE, fastTransition } from '@/src/animations/variants';
import { CATEGORIES } from '@/src/data/categories';
import { EQUIPMENT_DATA } from '@/src/data/equipment';
import { countByCategory } from '@/src/lib/equipmentUtils';
import { cn } from '@/src/lib/utils';

interface MobileDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function MobileDrawer({ open, onClose }: MobileDrawerProps) {
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const counts = countByCategory(EQUIPMENT_DATA);

  const isHome = location.pathname === '/';
  const isCatalog = location.pathname === '/catalog';
  const isQuiz = location.pathname === '/quiz';
  const activeCategory = searchParams.get('kategori');

  useEffect(() => {
    if (!open) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Menu navigasi"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={fastTransition}
            onClick={onClose}
            className="fixed inset-0 bg-[#14171A]/45"
          />

          <motion.aside
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.24, ease: DESKTOP_EASE }}
            className="relative z-10 flex h-full w-72 max-w-[84vw] flex-col border-r-2 border-[#14171A] bg-[#FCFBF8]"
          >
            <div className="flex h-16 items-center justify-between border-b-2 border-[#14171A] px-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#14171A] text-[#D95D14]">
                  <Zap className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="font-display text-sm font-bold text-[#14171A]">
                  Peralatan Listrik
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup menu navigasi"
                className="flex min-h-[38px] min-w-[38px] items-center justify-center rounded-md text-[#4B525B] transition-colors hover:bg-[#EAE5DA] hover:text-[#14171A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D95D14] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-1 flex-col gap-6 overflow-y-auto px-4 py-5">
              <nav aria-label="Menu utama" className="flex flex-col gap-1.5">
                <Link
                  to="/"
                  onClick={onClose}
                  className={cn(
                    'flex min-h-[44px] items-center gap-3 rounded-md px-3 py-2 text-sm font-semibold transition-colors',
                    isHome
                      ? 'bg-[#14171A] text-[#FCFBF8]'
                      : 'text-[#14171A] hover:bg-[#EAE5DA]'
                  )}
                >
                  <Home className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Beranda</span>
                </Link>

                <Link
                  to="/catalog"
                  onClick={onClose}
                  className={cn(
                    'flex min-h-[44px] items-center justify-between gap-3 rounded-md px-3 py-2 text-sm font-semibold transition-colors',
                    isCatalog && !activeCategory
                      ? 'bg-[#14171A] text-[#FCFBF8]'
                      : 'text-[#14171A] hover:bg-[#EAE5DA]'
                  )}
                >
                  <span className="flex items-center gap-3">
                    <LayoutGrid className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Semua Peralatan</span>
                  </span>
                  <span className="font-mono text-xs tabular-nums">{counts.semua}</span>
                </Link>

                <Link
                  to="/quiz"
                  onClick={onClose}
                  className={cn(
                    'flex min-h-[44px] items-center gap-3 rounded-md px-3 py-2 text-sm font-semibold transition-colors',
                    isQuiz
                      ? 'bg-[#D95D14] text-white'
                      : 'text-[#14171A] hover:bg-[#F9EBE2] hover:text-[#B84B0B]'
                  )}
                >
                  <ClipboardCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Kuis Evaluasi</span>
                </Link>
              </nav>

              <div className="border-t border-[#D3CCC0] pt-5">
                <p className="mb-2.5 px-1 text-xs font-semibold text-[#4B525B]">
                  Kategori Materi
                </p>
                <nav aria-label="Kategori materi" className="flex flex-col gap-1">
                  {CATEGORIES.map((category) => {
                    const isSelected = isCatalog && activeCategory === category.id;
                    return (
                      <Link
                        key={category.id}
                        to={`/catalog?kategori=${category.id}`}
                        onClick={onClose}
                        className={cn(
                          'flex min-h-[42px] items-center justify-between gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors',
                          isSelected
                            ? 'bg-[#F9EBE2] font-semibold text-[#B84B0B]'
                            : 'text-[#4B525B] hover:bg-[#EAE5DA] hover:text-[#14171A]'
                        )}
                      >
                        <span className="truncate">{category.name}</span>
                        <span className="font-mono text-xs tabular-nums">
                          {counts[category.id]}
                        </span>
                      </Link>
                    );
                  })}
                </nav>
              </div>
            </div>

            <div className="border-t border-[#D3CCC0] bg-[#F4F1EA] p-4">
              <div className="flex items-start gap-2.5">
                <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-[#D95D14]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-[#14171A]">Mata Pelajaran</p>
                  <p className="mt-0.5 text-xs text-[#4B525B]">Perbaikan Peralatan Listrik</p>
                </div>
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
