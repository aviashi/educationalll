import { useState } from 'react';
import { ArrowRight, ClipboardCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router';
import { pageVariants } from '@/src/animations/variants';
import { EquipmentImage } from '@/src/components/equipment/EquipmentImage';
import { Button } from '@/src/components/ui/button';
import { CATEGORIES, CATEGORY_MAP } from '@/src/data/categories';
import { EQUIPMENT_DATA } from '@/src/data/equipment';
import { countByCategory } from '@/src/lib/equipmentUtils';
import { cn } from '@/src/lib/utils';

const materialStructure = [
  {
    title: 'Pengertian & Fungsi',
    description: 'Identitas alat beserta peran utamanya dalam pekerjaan perbaikan listrik.',
  },
  {
    title: 'Bagian & Komponen',
    description: 'Struktur fisik serta fungsi masing-masing bagian penyusun peralatan.',
  },
  {
    title: 'Prinsip Kerja',
    description: 'Cara kerja dasar alat secara teknis namun tetap ringkas dan mudah dipahami.',
  },
  {
    title: 'Karakteristik & K3',
    description: 'Batas spesifikasi umum dan prosedur keselamatan saat menggunakan alat.',
  },
];

export function HomePage() {
  const counts = countByCategory(EQUIPMENT_DATA);
  const [selectedToolId, setSelectedToolId] = useState(EQUIPMENT_DATA[0]?.id ?? '');

  const activeTool =
    EQUIPMENT_DATA.find((item) => item.id === selectedToolId) ?? EQUIPMENT_DATA[0];
  const activeCategory = activeTool ? CATEGORY_MAP[activeTool.categoryId] : null;

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="flex flex-col gap-12 lg:gap-14"
    >
      {/* First Viewport: Interactive Specimen Bench */}
      <section className="overflow-hidden rounded-lg border-2 border-[#14171A] bg-[#FCFBF8]">
        <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7 lg:p-10">
            <div>
              <h1 className="font-display max-w-2xl text-3xl font-extrabold tracking-tight text-[#14171A] text-balance sm:text-4xl lg:text-[2.65rem] lg:leading-[1.08]">
                Kenali Peralatan Listrik Secara Visual dan Terstruktur
              </h1>

              <p className="mt-4 max-w-[62ch] text-sm leading-relaxed text-[#4B525B] sm:text-base">
                Media pembelajaran digital ini membantu peserta didik memahami bentuk fisik,
                fungsi utama, bagian penyusun, prinsip kerja, serta keselamatan penggunaan
                peralatan listrik sebelum praktik di bengkel kerja.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link to="/catalog">
                  <Button variant="accent" size="lg">
                    <span>Jelajahi Katalog ({counts.semua} Alat)</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </Link>
                <Link to="/quiz">
                  <Button variant="default" size="lg">
                    <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
                    <span>Kerjakan Kuis</span>
                  </Button>
                </Link>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() =>
                    document
                      .getElementById('kategori-peralatan')
                      ?.scrollIntoView({ behavior: 'smooth' })
                  }
                >
                  Lihat Kategori
                </Button>
              </div>
            </div>

            {/* Interactive Tool Switcher */}
            <div className="mt-8 border-t border-[#D3CCC0] pt-5">
              <p className="mb-2.5 text-xs font-semibold text-[#4B525B]">
                Inspeksi Cepat Peralatan:
              </p>
              <div
                role="tablist"
                aria-label="Pilih peralatan untuk pratinjau cepat"
                className="flex flex-wrap gap-1.5"
              >
                {EQUIPMENT_DATA.map((item) => {
                  const isSelected = item.id === activeTool?.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setSelectedToolId(item.id)}
                      className={cn(
                        'rounded-md border px-2.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D95D14] cursor-pointer',
                        isSelected
                          ? 'border-[#14171A] bg-[#14171A] text-[#FCFBF8]'
                          : 'border-[#D3CCC0] bg-[#F4F1EA] text-[#4B525B] hover:border-[#14171A] hover:text-[#14171A]'
                      )}
                    >
                      {item.name}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {activeTool && (
            <div className="flex flex-col border-t-2 border-[#14171A] bg-[#EAE5DA] lg:col-span-5 lg:border-t-0 lg:border-l-2">
              <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#D3CCC0] lg:aspect-auto lg:flex-1">
                <EquipmentImage
                  src={activeTool.image}
                  alt={activeTool.imageAlt}
                  title={activeTool.name}
                  priority
                  className="lg:h-full"
                />
              </div>

              <div className="flex flex-col gap-3 bg-[#FCFBF8] p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    {activeCategory && (
                      <p className="font-mono text-[11px] font-semibold tracking-wide text-[#D95D14] uppercase">
                        {activeCategory.shortName}
                      </p>
                    )}
                    <h2 className="font-display mt-0.5 truncate text-lg font-bold text-[#14171A]">
                      {activeTool.name}
                    </h2>
                  </div>
                  <Link
                    to={`/equipment/${activeTool.id}`}
                    className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-md border border-[#14171A] px-3 py-1.5 text-xs font-semibold text-[#14171A] whitespace-nowrap transition-colors hover:bg-[#14171A] hover:text-[#FCFBF8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D95D14]"
                  >
                    <span>Buka Detail</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>

                <dl className="grid grid-cols-2 gap-3 border-t border-[#EAE5DA] pt-3">
                  {activeTool.characteristics.slice(0, 2).map((spec) => (
                    <div key={spec.label} className="min-w-0">
                      <dt className="truncate text-[11px] font-medium text-[#68707A]">
                        {spec.label}
                      </dt>
                      <dd className="truncate text-xs font-semibold tabular-nums text-[#14171A]">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Ruled Category Directory */}
      <section id="kategori-peralatan" className="scroll-mt-24">
        <div className="mb-5 flex flex-col gap-2 border-t-2 border-[#14171A] pt-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-xl font-bold tracking-tight text-[#14171A] sm:text-2xl">
              Kategori Peralatan Listrik
            </h2>
            <p className="mt-1 text-sm text-[#4B525B]">
              Pilih kelompok peralatan yang ingin dipelajari sesuai fungsi kerjanya.
            </p>
          </div>
          <Link
            to="/catalog"
            className="inline-flex items-center gap-1.5 self-start text-xs font-semibold text-[#D95D14] whitespace-nowrap hover:underline sm:self-auto"
          >
            <span>Lihat semua ({counts.semua} alat)</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 divide-y divide-[#D3CCC0] overflow-hidden rounded-lg border border-[#D3CCC0] bg-[#FCFBF8] md:grid-cols-3 md:divide-x md:divide-y-0">
          {CATEGORIES.map((category) => (
            <Link
              key={category.id}
              to={`/catalog?kategori=${category.id}`}
              className="group flex flex-col justify-between p-6 transition-colors hover:bg-[#F4F1EA]/70 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#D95D14]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold tabular-nums text-[#D95D14]">
                    {String(counts[category.id]).padStart(2, '0')} ALAT
                  </span>
                  <ArrowRight
                    className="h-4 w-4 text-[#68707A] transition-transform duration-150 group-hover:translate-x-1 group-hover:text-[#D95D14]"
                    aria-hidden="true"
                  />
                </div>

                <h3 className="font-display mt-3 text-lg font-bold text-[#14171A] transition-colors group-hover:text-[#D95D14]">
                  {category.name}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[#4B525B]">
                  {category.description}
                </p>
              </div>

              <span className="mt-5 inline-flex items-center text-xs font-semibold text-[#14171A] group-hover:text-[#D95D14]">
                Buka kategori
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Compact Editorial Reference Strip */}
      <section className="border-t border-[#D3CCC0] pt-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-lg font-bold tracking-tight text-[#14171A] sm:text-xl">
            Struktur Informasi Pada Setiap Materi
          </h2>
          <p className="mt-1 text-sm text-[#4B525B]">
            Setiap halaman detail peralatan disusun mengikuti alur pemahaman praktis agar mudah
            dipelajari secara mandiri maupun di kelas.
          </p>
        </div>

        <dl className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {materialStructure.map((item) => (
            <div key={item.title} className="border-t-2 border-[#14171A] pt-3">
              <dt className="font-display text-sm font-bold text-[#14171A]">{item.title}</dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-[#4B525B]">
                {item.description}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </motion.div>
  );
}
