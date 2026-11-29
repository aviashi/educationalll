import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router';
import { cardItemVariants } from '@/src/animations/variants';
import { CATEGORY_MAP } from '@/src/data/categories';
import { EquipmentImage } from '@/src/components/equipment/EquipmentImage';
import type { Equipment } from '@/src/types/equipment';

interface EquipmentCardProps {
  equipment: Equipment;
}

export function EquipmentCard({ equipment }: EquipmentCardProps) {
  const category = CATEGORY_MAP[equipment.categoryId];

  return (
    <motion.article
      variants={cardItemVariants}
      className="group flex flex-col overflow-hidden rounded-lg border border-[#D3CCC0] bg-[#FCFBF8] transition-colors duration-150 hover:border-[#14171A]"
    >
      <Link
        to={`/equipment/${equipment.id}`}
        className="flex h-full flex-col focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D95D14]"
      >
        <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#D3CCC0] bg-[#EAE5DA]">
          <EquipmentImage
            src={equipment.image}
            alt={equipment.imageAlt}
            title={equipment.name}
            className="transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </div>

        <div className="flex flex-1 flex-col p-5">
          <div className="mb-1.5 font-mono text-[11px] font-semibold tracking-wide text-[#D95D14] uppercase">
            {category.shortName}
          </div>

          <h2 className="font-display text-lg font-bold leading-snug text-[#14171A] transition-colors group-hover:text-[#D95D14]">
            {equipment.name}
          </h2>

          <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-[#4B525B]">
            {equipment.shortDescription}
          </p>

          <div className="mt-4 flex items-center justify-between border-t border-[#EAE5DA] pt-3.5 text-xs font-semibold text-[#14171A]">
            <span>Buka Lembar Materi</span>
            <ArrowRight
              className="h-4 w-4 text-[#4B525B] transition-transform duration-150 group-hover:translate-x-1 group-hover:text-[#D95D14]"
              aria-hidden="true"
            />
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
