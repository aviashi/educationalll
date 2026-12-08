import { ClipboardCheck, Home, LayoutGrid, Menu } from 'lucide-react';
import { Link, useLocation } from 'react-router';
import { cn } from '@/src/lib/utils';

interface MobileBottomNavProps {
  onOpenDrawer: () => void;
}

export function MobileBottomNav({ onOpenDrawer }: MobileBottomNavProps) {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const isCatalogArea =
    location.pathname === '/catalog' || location.pathname.startsWith('/equipment/');
  const isQuiz = location.pathname === '/quiz';

  return (
    <nav
      aria-label="Navigasi cepat mobile"
      className="fixed right-0 bottom-0 left-0 z-30 flex h-[60px] items-center justify-around border-t-2 border-[#14171A] bg-[#FCFBF8] px-1 md:hidden"
    >
      <Link
        to="/"
        className={cn(
          'flex min-h-[46px] min-w-[68px] flex-col items-center justify-center gap-0.5 rounded-md px-2 py-1 text-[11px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D95D14]',
          isHome ? 'text-[#D95D14]' : 'text-[#4B525B] hover:text-[#14171A]'
        )}
      >
        <Home className="h-4 w-4" aria-hidden="true" />
        <span className="whitespace-nowrap">Beranda</span>
      </Link>

      <Link
        to="/catalog"
        className={cn(
          'flex min-h-[46px] min-w-[68px] flex-col items-center justify-center gap-0.5 rounded-md px-2 py-1 text-[11px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D95D14]',
          isCatalogArea ? 'text-[#D95D14]' : 'text-[#4B525B] hover:text-[#14171A]'
        )}
      >
        <LayoutGrid className="h-4 w-4" aria-hidden="true" />
        <span className="whitespace-nowrap">Katalog</span>
      </Link>

      <Link
        to="/quiz"
        className={cn(
          'flex min-h-[46px] min-w-[68px] flex-col items-center justify-center gap-0.5 rounded-md px-2 py-1 text-[11px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D95D14]',
          isQuiz ? 'text-[#D95D14]' : 'text-[#4B525B] hover:text-[#14171A]'
        )}
      >
        <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
        <span className="whitespace-nowrap">Kuis</span>
      </Link>

      <button
        type="button"
        onClick={onOpenDrawer}
        className="flex min-h-[46px] min-w-[68px] flex-col items-center justify-center gap-0.5 rounded-md px-2 py-1 text-[11px] font-semibold text-[#4B525B] transition-colors hover:text-[#14171A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D95D14] cursor-pointer"
      >
        <Menu className="h-4 w-4" aria-hidden="true" />
        <span className="whitespace-nowrap">Menu</span>
      </button>
    </nav>
  );
}
