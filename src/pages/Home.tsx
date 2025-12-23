import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Navbar } from '../components/Navbar';
import { getCategories } from '../lib/api';
import { Category } from '../types';
import Hero from '../components/Hero';
import About from '../components/About';
import Footer from '../components/Footer';
import { FolderOpen, Layers, Image as ImageIcon } from 'lucide-react';

const CategoryStack = ({ category, index }) => {
  // Logic to find the first valid image URL
  const thumbnail = 
    category.cover_image || 
    (category.images && category.images.length > 0 ? category.images[0].url : null) ||
    (category.assets && category.assets.length > 0 ? category.assets[0].url : null) ||
    category.imageUrl;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative group flex justify-center" // Center the adaptive card
    >
      <Link to={`/category/${category.slug}`} className="relative block w-full">
        
        {/* PHYSICAL STACK EFFECT: Adjusts with main card */}
        <div className="absolute inset-0 bg-gray-700 rounded-2xl transform rotate-1 group-hover:rotate-3 transition-transform duration-500 shadow-xl border border-white/5 h-full w-full"></div>
        <div className="absolute inset-0 bg-gray-600/30 rounded-2xl transform -rotate-1 group-hover:-rotate-3 transition-transform duration-500 shadow-lg border border-white/5 h-full w-full"></div>
        
        {/* MAIN ADAPTIVE CARD */}
        <div className="relative bg-[#121212] rounded-2xl overflow-hidden border border-white/10 shadow-2xl transition-all duration-500 group-hover:-translate-y-4 flex flex-col h-full">
          
          {/* IMAGE CONTAINER: No fixed aspect ratio here */}
          <div className="relative w-full h-full overflow-hidden">
            {thumbnail ? (
              <img 
                src={thumbnail} 
                alt={category.name} 
                // CRITICAL: object-contain allows original size visualization inside the flex box
                // block and w-full ensures it takes the container width
                className="w-full h-auto block transition-transform duration-1000 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                style={{ maxHeight: '500px', objectFit: 'contain' }} // Optional: Prevent too tall folders
              />
            ) : (
              <div className="aspect-square w-full bg-[#1a1a1a] flex flex-col items-center justify-center opacity-40">
                <ImageIcon className="text-gray-500 mb-2" size={40} />
                <span className="text-[10px] uppercase tracking-widest">No Image</span>
              </div>
            )}
            
            {/* Soft Shadow Overlay for bottom text readability */}
            <div className="absolute inset-x-0 bottom-0 h-2/3 "></div>
          </div>

          {/* CONTENT: Overlayed at the bottom of the adaptive image */}
          <div className="absolute inset-0 flex flex-col justify-end p-6 z-10 pointer-events-none">
            <div className="space-y-2 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
              <div className="flex items-center gap-2">
                <div className="h-[1px] w-6 bg-blue-500"></div>
                <span className="text-[9px] uppercase tracking-[0.3em] text-blue-400 font-bold">Category</span>
              </div>
              
              <h3 className="text-3xl font-light tracking-tight text-white uppercase font-serif drop-shadow-lg">
                {category.name}
              </h3>
              
              <p className="text-xs text-gray-300 font-light leading-relaxed line-clamp-1 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                {category.description || `Explore ${category.name} collection`}
              </p>

              <div className="pt-2 flex items-center gap-2 text-[9px] font-bold text-blue-200 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all duration-700">
                View Archive <FolderOpen size={12} />
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export const Home = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      const data = await getCategories();
      setCategories(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-gray-100">
      <Helmet><title>Archives | Sharad Vyas Photography</title></Helmet>
      
      <Navbar searchQuery="" onSearchChange={() => {}} />
      <Hero />
      <About />

      <section className="py-4 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16 border-l-2 border-blue-500 pl-6">
            <h2 className="text-5xl font-light text-white font-serif">
              Visual <span className="italic text-blue-500">Archive</span>
            </h2>
            <p className="text-gray-500 text-sm mt-2 tracking-widest uppercase">Select a story to explore</p>
          </div>

          {loading ? (
            <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-500"></div></div>
          ) : (
            // Using a Masonry-like grid to handle different heights beautifully
            <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
              {categories.map((cat, i) => (
                <div key={cat.id} className="break-inside-avoid">
                   <CategoryStack category={cat} index={i} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};