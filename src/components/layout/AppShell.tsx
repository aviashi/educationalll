import { useEffect, useState, type ReactNode } from 'react';
import { MotionConfig } from 'motion/react';
import { useLocation } from 'react-router';
import { MobileBottomNav } from '@/src/components/navigation/MobileBottomNav';
import { MobileDrawer } from '@/src/components/navigation/MobileDrawer';
import { TopHeader } from '@/src/components/navigation/TopHeader';

interface AppShellProps {
  children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setDrawerOpen(false);
  }, [location.pathname, location.search]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-[#F4F1EA] text-[#14171A]">
        <TopHeader onOpenDrawer={() => setDrawerOpen(true)} />

        <MobileDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />

        <main className="mx-auto w-full max-w-[1200px] flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
          {children}
        </main>

        <footer className="mt-auto border-t-2 border-[#14171A] bg-[#FCFBF8] px-4 py-6 pb-24 text-xs text-[#4B525B] sm:px-6 md:pb-6 lg:px-8">
          <div className="mx-auto flex max-w-[1200px] flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-medium text-[#14171A]">
              Media Pembelajaran Digital — Mata Pelajaran Perbaikan Peralatan Listrik
            </p>
            <p>Disusun untuk pengenalan fungsi, komponen, prinsip kerja, dan K3 alat.</p>
          </div>
        </footer>

        <MobileBottomNav onOpenDrawer={() => setDrawerOpen(true)} />
      </div>
    </MotionConfig>
  );
}
