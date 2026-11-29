import { Search, SlidersHorizontal, X } from 'lucide-react';
import { motion } from 'motion/react';
import { pageVariants, staggerGridVariants } from '@/src/animations/variants';
import { EquipmentCard } from '@/src/components/equipment/EquipmentCard';
import { Breadcrumb } from '@/src/components/ui/breadcrumb';
import { Button } from '@/src/components/ui/button';
import { Input } from '@/src/components/ui/input';
import { CATEGORIES } from '@/src/data/categories';
import { useEquipmentFilter } from '@/src/hooks/useEquipmentFilter';
import { cn } from '@/src/lib/utils';
import type { CategoryId } from '@/src/types/equipment';

export function CatalogPage() {
  const {
    query,
    activeCategory,
    filteredEquipment,
    categoryCounts,
    totalCount,
    setCategory,
    setQuery,
    resetFilters,
  } = useEquipmentFilter();

  const filterTabs: Array<{ id: CategoryId | 'semua'; label: string; count: number }> = [
    { id: 'semua', label: 'Semua', count: categoryCounts.semua },
    ...CATEGORIES.map((category) => ({
      id: category.id,
      label: category.shortName,
      count: categoryCounts[category.id],
    })),
  ];

  const hasActiveFilter = query.trim().length > 0 || activeCategory !== 'semua';

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="flex flex-col gap-7"
    >
      <div className="border-b-2 border-[#14171A] pb-5">
        <Breadcrumb
          items={[
            { label: 'Beranda', to: '/' },
            { label: 'Katalog Peralatan' },
          ]}
        />

        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-display text-2xl font-extrabold tracking-tight text-[#14171A] sm:text-3xl">
              Katalog Peralatan Listrik
            </h1>
            <p className="mt-1.5 text-sm text-[#4B525B]">
              Pilih peralatan untuk mempelajari fungsi, komponen penyusun, dan prinsip kerjanya.
            </p>
          </div>
          <p className="font-mono text-xs font-medium tabular-nums text-[#4B525B]">
            Menampilkan {filteredEquipment.length} dari {totalCount} peralatan
          </p>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <section
        aria-label="Pencarian dan filter kategori"
        className="flex flex-col gap-3 rounded-lg border border-[#D3CCC0] bg-[#FCFBF8] p-4"
      >
        <div className="relative">
          <label htmlFor="equipment-search" className="sr-only">
            Cari nama peralatan atau komponen
          </label>
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#4B525B]"
            aria-hidden="true"
          />
          <Input
            id="equipment-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Cari alat, fungsi, atau komponen..."
            className="pr-10 pl-10"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Bersihkan pencarian"
              className="absolute top-1/2 right-2 flex min-h-[34px] min-w-[34px] -translate-y-1/2 items-center justify-center rounded-md text-[#4B525B] transition-colors hover:bg-[#EAE5DA] hover:text-[#14171A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D95D14] cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            role="group"
            aria-label="Filter berdasarkan kategori"
            className="flex flex-wrap items-center gap-1.5"
          >
            {filterTabs.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCategory(tab.id)}
                  aria-pressed={isActive}
                  className={cn(
                    'inline-flex min-h-[38px] items-center gap-2 rounded-md border px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D95D14] cursor-pointer',
                    isActive
                      ? 'border-[#14171A] bg-[#14171A] text-[#FCFBF8]'
                      : 'border-[#D3CCC0] bg-[#F4F1EA] text-[#4B525B] hover:border-[#14171A] hover:text-[#14171A]'
                  )}
                >
                  <span>{tab.label}</span>
                  <span
                    className={cn(
                      'font-mono tabular-nums',
                      isActive ? 'text-[#D95D14]' : 'text-[#68707A]'
                    )}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>

          {hasActiveFilter && (
            <Button
              variant="ghost"
              size="sm"
              onClick={resetFilters}
              className="text-xs text-[#D95D14] hover:text-[#B84B0B]"
            >
              Atur Ulang Filter
            </Button>
          )}
        </div>
      </section>

      {/* Catalog Grid or Empty State */}
      {filteredEquipment.length > 0 ? (
        <motion.section
          aria-label="Daftar peralatan listrik"
          variants={staggerGridVariants}
          initial="initial"
          animate="animate"
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3"
        >
          {filteredEquipment.map((item) => (
            <EquipmentCard key={item.id} equipment={item} />
          ))}
        </motion.section>
      ) : (
        <section
          aria-live="polite"
          className="flex flex-col items-center justify-center rounded-lg border border-[#D3CCC0] bg-[#FCFBF8] px-6 py-14 text-center"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-md border border-[#D3CCC0] bg-[#EAE5DA] text-[#4B525B]">
            <SlidersHorizontal className="h-5 w-5" aria-hidden="true" />
          </div>
          <h2 className="font-display mt-4 text-lg font-bold text-[#14171A]">
            Peralatan tidak ditemukan
          </h2>
          <p className="mt-1.5 max-w-md text-sm text-[#4B525B]">
            Tidak ada peralatan yang cocok dengan kata kunci atau kategori yang dipilih.
            Coba gunakan kata kunci lain atau tampilkan semua kategori.
          </p>
          <Button onClick={resetFilters} className="mt-5">
            Atur Ulang Filter
          </Button>
        </section>
      )}
    </motion.div>
  );
}
