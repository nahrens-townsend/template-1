import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Lightbox from '../ui/Lightbox';
import type { PhotoData } from '../../types';

interface GalleryGridProps {
  photos: PhotoData[];
  activeFilter: string;
}

export default function GalleryGrid({ photos, activeFilter }: GalleryGridProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = activeFilter === 'All' ? photos : photos.filter((p) => p.category === activeFilter);

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        <AnimatePresence>
          {filtered.map((photo, i) => (
            <motion.button
              key={photo.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2 }}
              className="aspect-square rounded-xl overflow-hidden cursor-pointer bg-gray-100 group focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2"
              onClick={() => setLightboxIndex(i)}
              aria-label={`Open photo: ${photo.alt}`}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
            </motion.button>
          ))}
        </AnimatePresence>
      </div>
      {lightboxIndex !== null && (
        <Lightbox
          images={filtered.map((p) => ({ src: p.src, alt: p.alt }))}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onPrev={() => setLightboxIndex((i) => i === null ? null : (i - 1 + filtered.length) % filtered.length)}
          onNext={() => setLightboxIndex((i) => i === null ? null : (i + 1) % filtered.length)}
        />
      )}
    </>
  );
}
