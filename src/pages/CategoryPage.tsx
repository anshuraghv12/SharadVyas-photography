import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { PhotoGrid } from '../components/PhotoGrid';
import { getPhotos, getCategories } from '../lib/api';
import { Photo, Category } from '../types';
import Footer from '../components/Footer';

export const CategoryPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [category, setCategory] = useState<Category | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, [slug]);

  const loadData = async () => {
    if (!slug) return;
    setLoading(true);

    const categories = await getCategories();
    const foundCategory = categories.find((cat: Category) => cat.slug === slug);
    setCategory(foundCategory || null);

    if (foundCategory) {
      const photosData = await getPhotos(foundCategory.id);
      setPhotos(photosData);
    }

    setLoading(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 text-gray-100 flex items-center justify-center">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!category) {
    return (
      <div className="min-h-screen bg-gray-900 text-gray-100 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-100 mb-4">Category not found</h1>
          <Link to="/" className="text-blue-400 hover:text-blue-300">
            Go back home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100">
      <Helmet>
        <title>{category.name} - Photo Gallery | Sharad Vyas Photography</title>
        <meta name="description" content={`Explore ${photos.length} professional photographs in the ${category.name} category. Download high-quality images for your projects.`} />
      </Helmet>
      <Navbar searchQuery="" onSearchChange={() => {}} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <Link
            to="/"
            className="inline-flex items-center space-x-2 text-gray-400 hover:text-gray-200 mb-4 transition"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Home</span>
          </Link>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-100 mb-4">
            {category.name}
          </h1>
          {category.description && (
            <p className="text-lg text-gray-300 mb-6">
              {category.description}
            </p>
          )}
          <p className="text-gray-400">
            {photos.length} photos in this category
          </p>
        </motion.div>

        {photos.length === 0 ? (
          <div className="text-center py-12 bg-gray-800 rounded-xl border border-gray-700">
            <p className="text-gray-400">No photos in this category</p>
          </div>
        ) : (
          <PhotoGrid photos={photos} />
        )}
      </div>
      <Footer />
    </div>
  );
};