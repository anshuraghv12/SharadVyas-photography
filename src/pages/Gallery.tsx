import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Navbar } from '../components/Navbar';
import { PhotoGrid } from '../components/PhotoGrid';
import { getPhotos, getCategories } from '../lib/api';
import { Photo, Category } from '../types';
import Footer from '../components/Footer';

export const Gallery = () => {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    loadPhotos();
  }, [selectedCategory, searchQuery]);

  const loadData = async () => {
    const categoriesData = await getCategories();
    setCategories(categoriesData);
    await loadPhotos();
  };

  const loadPhotos = async () => {
    setLoading(true);
    const photosData = await getPhotos(
      selectedCategory || undefined,
      searchQuery || undefined
    );
    setPhotos(photosData);
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100">
      <Helmet>
        <title>Photo Gallery - Sharad Vyas Photography</title>
        <meta name="description" content="Browse our complete collection of professional photographs. Filter by categories and download high-quality images." />
      </Helmet>
      <Navbar searchQuery={searchQuery} onSearchChange={setSearchQuery} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-100 mb-4 font-serif">
            Photo Gallery
          </h1>
          <p className="text-lg text-gray-300 mb-6">
            Explore our collection of high-quality photos
          </p>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedCategory('')}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                selectedCategory === ''
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700 border border-gray-600'
              }`}
            >
              All Photos
            </button>
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-lg font-medium transition ${
                  selectedCategory === category.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-800 text-gray-300 hover:bg-gray-700 border border-gray-600'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </motion.div>

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <p className="mt-4 text-gray-400">Loading photos...</p>
          </div>
        ) : photos.length === 0 ? (
          <div className="text-center py-12 bg-gray-800 rounded-xl border border-gray-700">
            <p className="text-gray-400">No photos found</p>
          </div>
        ) : (
          <PhotoGrid photos={photos} />
        )}
      </div>
      <Footer />
    </div>
  );
};