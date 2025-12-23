import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Download } from 'lucide-react';
import { Photo } from '../types';

interface PhotoGridProps {
  photos: Photo[];
}

export const PhotoGrid = ({ photos }: PhotoGridProps) => {
  return (
    <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
      {photos.map((photo, index) => (
        <motion.div
          key={photo.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: index * 0.05 }}
          className="break-inside-avoid"
        >
          <Link to={`/photo/${photo.id}`} className="group block relative overflow-hidden rounded-lg">
            <img
              src={photo.thumbnail_url}
              alt={photo.title}
              className="w-full h-auto object-contain transition duration-300 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition duration-300">
              <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                <h3 className="font-semibold text-lg mb-1 line-clamp-1">{photo.title}</h3>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-200">{photo.category?.name}</span>
                  <div className="flex items-center space-x-1 text-sm">
                    <Download className="w-4 h-4" />
                    <span>{photo.downloads}</span>
                  </div>
                </div>
              </div>
            </div>
          </Link>
        </motion.div>
      ))}
    </div>
  );
};
