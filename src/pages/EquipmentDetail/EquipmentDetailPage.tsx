import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Maximize2,
  ShieldAlert,
  Wrench,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Link, useParams } from 'react-router';
import { fastTransition, pageVariants } from '@/src/animations/variants';
import { EquipmentCard } from '@/src/components/equipment/EquipmentCard';
import { EquipmentImage } from '@/src/components/equipment/EquipmentImage';
import { Breadcrumb } from '@/src/components/ui/breadcrumb';
import { Button } from '@/src/components/ui/button';
import { CATEGORY_MAP } from '@/src/data/categories';
import { EQUIPMENT_DATA } from '@/src/data/equipment';
import { getEquipmentById, getRelatedEquipment } from '@/src/lib/equipmentUtils';

export function EquipmentDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);

  const equipment = getEquipmentById(EQUIPMENT_DATA, id);

  useEffect(() => {
    setIsImageModalOpen(false);
  }, [id]);

  useEffect(() => {
    if (!isImageModalOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsImageModalOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isImageModalOpen]);

  if (!equipment) {
    return (
      <motion.div
        variants={pageVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        className="flex flex-col items-center justify-center rounded-lg border border-[#D3CCC0] bg-[#FCFBF8] px-6 py-16 text-center"
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-md border border-[#D3CCC0] bg-[#EAE5DA] text-[#4B525B]">
          <Wrench className="h-5 w-5" aria-hidden="true" />
        </div>
        <h1 className="font-display mt-4 text-xl font-bold text-[#14171A]">
          Peralatan Tidak Ditemukan
        </h1>
        <p className="mt-2 max-w-md text-sm text-[#4B525B]">
          Data peralatan listrik yang Anda cari tidak tersedia atau alamat tautan sudah berubah.
        </p>
        <Link to="/catalog" className="mt-6">
          <Button>
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Kembali ke Katalog</span>
          </Button>
        </Link>
      </motion.div>
    );
  }

  const category = CATEGORY_MAP[equipment.categoryId];
  const relatedItems = getRelatedEquipment(EQUIPMENT_DATA, equipment.id, equipment.categoryId, 3);

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="flex flex-col gap-9"
    >
      <div>
        <Breadcrumb
          items={[
            { label: 'Beranda', to: '/' },
            { label: 'Katalog Peralatan', to: '/catalog' },
            { label: equipment.name },
          ]}
        />

        <Link
          to="/catalog"
          className="inline-flex min-h-[38px] items-center gap-2 rounded-md border border-[#14171A] bg-[#FCFBF8] px-3.5 py-1.5 text-xs font-semibold text-[#14171A] whitespace-nowrap transition-colors hover:bg-[#14171A] hover:text-[#FCFBF8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D95D14]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Kembali ke Katalog</span>
        </Link>
      </div>

      {/* Overview Specimen Sheet */}
      <section className="overflow-hidden rounded-lg border-2 border-[#14171A] bg-[#FCFBF8]">
        <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
          <div className="relative flex flex-col border-b-2 border-[#14171A] bg-[#EAE5DA] lg:col-span-5 lg:border-r-2 lg:border-b-0">
            <div className="aspect-[4/3] w-full flex-1 overflow-hidden lg:aspect-auto">
              <EquipmentImage
                src={equipment.image}
                alt={equipment.imageAlt}
                title={equipment.name}
                priority
                className="lg:h-full"
              />
            </div>

            <button
              type="button"
              onClick={() => setIsImageModalOpen(true)}
              aria-label={`Perbesar gambar ${equipment.name}`}
              className="absolute right-3 bottom-3 inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-[#14171A] bg-[#FCFBF8] px-3 py-1.5 text-xs font-semibold text-[#14171A] transition-colors hover:bg-[#14171A] hover:text-[#FCFBF8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D95D14] cursor-pointer"
            >
              <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Perbesar Gambar</span>
            </button>
          </div>

          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
            <div>
              <Link
                to={`/catalog?kategori=${category.id}`}
                className="inline-block font-mono text-xs font-semibold tracking-wide text-[#D95D14] uppercase hover:underline"
              >
                {category.name}
              </Link>

              <h1 className="font-display mt-2 text-2xl font-extrabold tracking-tight text-[#14171A] text-balance sm:text-3xl">
                {equipment.name}
              </h1>

              <p className="mt-1.5 text-sm font-medium text-[#4B525B]">
                {equipment.subtitle}
              </p>

              <div className="mt-6 border-t border-[#D3CCC0] pt-5">
                <h2 className="font-display text-sm font-bold text-[#14171A]">
                  Pengertian
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#14171A] sm:text-base">
                  {equipment.definition}
                </p>
              </div>
            </div>

            <dl className="mt-6 grid grid-cols-1 gap-4 border-t border-[#D3CCC0] pt-5 sm:grid-cols-2">
              {equipment.characteristics.slice(0, 2).map((item) => (
                <div key={item.label} className="flex flex-col gap-0.5">
                  <dt className="text-xs font-medium text-[#68707A]">{item.label}</dt>
                  <dd className="text-sm font-semibold tabular-nums text-[#14171A]">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Main Technical Content */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="flex flex-col gap-8 lg:col-span-8">
          {/* Fungsi Utama */}
          <section className="rounded-lg border border-[#D3CCC0] bg-[#FCFBF8] p-6 sm:p-8">
            <h2 className="font-display border-b-2 border-[#14171A] pb-3 text-lg font-bold text-[#14171A]">
              Fungsi Utama
            </h2>
            <ol className="mt-5 flex flex-col gap-3.5">
              {equipment.functions.map((func, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3.5 text-sm leading-relaxed text-[#14171A]"
                >
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-[#D3CCC0] bg-[#F4F1EA] font-mono text-xs font-semibold tabular-nums text-[#D95D14]">
                    {index + 1}
                  </span>
                  <span>{func}</span>
                </li>
              ))}
            </ol>
          </section>

          {/* Bagian & Komponen */}
          <section className="rounded-lg border border-[#D3CCC0] bg-[#FCFBF8] p-6 sm:p-8">
            <h2 className="font-display border-b-2 border-[#14171A] pb-3 text-lg font-bold text-[#14171A]">
              Bagian dan Komponen
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {equipment.components.map((part) => (
                <div key={part.name} className="border-t border-[#EAE5DA] pt-3">
                  <h3 className="font-display text-sm font-bold text-[#14171A]">
                    {part.name}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#4B525B]">
                    {part.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Prinsip Kerja */}
          <section className="rounded-lg border border-[#D3CCC0] bg-[#FCFBF8] p-6 sm:p-8">
            <h2 className="font-display border-b-2 border-[#14171A] pb-3 text-lg font-bold text-[#14171A]">
              Prinsip Kerja
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#14171A] sm:text-base">
              {equipment.workingPrinciple}
            </p>
          </section>
        </div>

        {/* Right Side Specs & Safety */}
        <aside className="flex flex-col gap-6 lg:col-span-4">
          <section className="rounded-lg border border-[#D3CCC0] bg-[#FCFBF8] p-6">
            <h2 className="font-display border-b-2 border-[#14171A] pb-3 text-base font-bold text-[#14171A]">
              Karakteristik Teknis
            </h2>
            <dl className="mt-4 divide-y divide-[#EAE5DA]">
              {equipment.characteristics.map((item) => (
                <div key={item.label} className="py-3 first:pt-0 last:pb-0">
                  <dt className="text-xs font-medium text-[#68707A]">{item.label}</dt>
                  <dd className="mt-1 text-sm font-semibold tabular-nums text-[#14171A]">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          {equipment.safetyNote && (
            <section className="rounded-lg border-2 border-[#D49B00] bg-[#FEF6D8] p-6">
              <div className="flex items-center gap-2 text-[#5C3E00]">
                <ShieldAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
                <h2 className="font-display text-sm font-bold">
                  Catatan Keselamatan Kerja
                </h2>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[#5C3E00]">
                {equipment.safetyNote}
              </p>
            </section>
          )}
        </aside>
      </div>

      {/* Related Equipment */}
      {relatedItems.length > 0 && (
        <section className="border-t-2 border-[#14171A] pt-8">
          <div className="mb-5 flex items-center justify-between gap-4">
            <h2 className="font-display text-xl font-bold text-[#14171A]">
              Pelajari Peralatan Lainnya
            </h2>
            <Link
              to="/catalog"
              className="text-xs font-semibold text-[#D95D14] whitespace-nowrap hover:underline"
            >
              Semua peralatan
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {relatedItems.map((item) => (
              <EquipmentCard key={item.id} equipment={item} />
            ))}
          </div>
        </section>
      )}

      {/* Image Lightbox Modal */}
      <AnimatePresence>
        {isImageModalOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Pratinjau penuh ${equipment.name}`}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={fastTransition}
              onClick={() => setIsImageModalOpen(false)}
              className="fixed inset-0 bg-[#14171A]/75"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={fastTransition}
              className="relative z-10 w-full max-w-3xl overflow-hidden rounded-lg border-2 border-[#14171A] bg-[#FCFBF8]"
            >
              <div className="flex items-center justify-between border-b-2 border-[#14171A] px-5 py-3.5">
                <p className="font-display truncate text-sm font-bold text-[#14171A]">
                  {equipment.name}
                </p>
                <button
                  type="button"
                  onClick={() => setIsImageModalOpen(false)}
                  aria-label="Tutup pratinjau gambar"
                  className="flex min-h-[36px] min-w-[36px] items-center justify-center rounded-md text-[#4B525B] transition-colors hover:bg-[#EAE5DA] hover:text-[#14171A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D95D14] cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <div className="aspect-[4/3] w-full bg-[#EAE5DA]">
                <EquipmentImage
                  src={equipment.image}
                  alt={equipment.imageAlt}
                  title={equipment.name}
                  priority
                />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
