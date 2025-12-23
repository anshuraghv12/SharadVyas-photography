import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft, Download, Tag, Calendar, FolderOpen } from 'lucide-react';
import { getPhotoById, incrementDownloadCount } from '../lib/api';
import { DownloadModal } from '../components/DownloadModal';
import { Photo } from '../types';

export const PhotoDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [photo, setPhoto] = useState<Photo | null>(null);
  const [loading, setLoading] = useState(true);
  const [showDownloadModal, setShowDownloadModal] = useState(false);

  useEffect(() => {
    if (id) {
      loadPhoto();
    }
  }, [id]);

  const loadPhoto = async () => {
    if (!id) return;
    setLoading(true);
    const data = await getPhotoById(id);
    setPhoto(data);
    setLoading(false);
  };

  const handleDownload = async () => {
    if (!photo) return;

    try {
      await incrementDownloadCount(photo.id);

      // Fetch the image and create a download
      const response = await fetch(photo.cloudinary_url);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);

      const link = document.createElement('a');
      link.href = url;
      link.download = `${photo.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.jpg`; // Clean filename
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      // Clean up the object URL
      window.URL.revokeObjectURL(url);

      setPhoto({ ...photo, downloads: photo.downloads + 1 });

      // Show success message
      alert('Download started! The image has been saved to your device.');
    } catch (error) {
      console.error('Download failed:', error);
      // Fallback to opening in new tab
      window.open(photo.cloudinary_url, '_blank');
      alert('Download started! If the image doesn\'t download automatically, right-click and save the image from the new tab.');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 text-gray-100 flex items-center justify-center">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!photo) {
    return (
      <div className="min-h-screen bg-gray-900 text-gray-100 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-100 mb-4">Photo not found</h1>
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
        <title>{photo.title} - Photo Detail | Sharad Vyas Photography</title>
        <meta name="description" content={`Download ${photo.title} - High-quality photograph by Dr. Sharad Kumar Vyas. ${photo.width}x${photo.height} pixels, ${photo.downloads} downloads.`} />
        <meta property="og:image" content={photo.cloudinary_url} />
      </Helmet>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <button
            onClick={() => navigate(-1)}
            className="flex items-center space-x-2 text-gray-400 hover:text-gray-200 mb-6 transition"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back</span>
          </button>

          <div className="bg-gray-800 rounded-2xl shadow-lg overflow-hidden border border-gray-700">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="relative bg-gray-900">
                <img
                  src={photo.cloudinary_url}
                  alt={photo.title}
                  className="w-full h-full object-contain"
                  loading="lazy"
                />
              </div>

              <div className="p-8">
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  <h1 className="text-3xl font-bold text-gray-100 mb-4">{photo.title}</h1>

                  <div className="space-y-4 mb-6">
                    {photo.category && (
                      <div className="flex items-center space-x-2 text-gray-400">
                        <FolderOpen className="w-5 h-5" />
                        <span>{photo.category.name}</span>
                      </div>
                    )}

                    {/* <div className="flex items-center space-x-2 text-gray-400">
                      <Calendar className="w-5 h-5" />
                      <span>{new Date(photo.created_at).toLocaleDateString()}</span>
                    </div> */}

                    {/* <div className="flex items-center space-x-2 text-gray-400">
                      <Download className="w-5 h-5" />
                      <span>{photo.downloads} downloads</span>
                    </div> */}
                  </div>

                  {photo.tags.length > 0 && (
                    <div className="mb-6">
                      <div className="flex items-center space-x-2 text-gray-300 font-medium mb-3">
                        <Tag className="w-5 h-5" />
                        <span>Tags</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {photo.tags.map((tag, index) => (
                          <span
                            key={index}
                            className="px-3 py-1 bg-gray-700 text-gray-300 rounded-full text-sm"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="border-t border-gray-700 pt-6 mt-6">
                    <h3 className="font-semibold text-gray-100 mb-2">Image Details</h3>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-gray-400">Width</p>
                        <p className="font-medium text-gray-100">{photo.width}px</p>
                      </div>
                      <div>
                        <p className="text-gray-400">Height</p>
                        <p className="font-medium text-gray-100">{photo.height}px</p>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => setShowDownloadModal(true)}
                    className="w-full mt-8 bg-blue-600 text-white py-4 rounded-xl font-semibold hover:bg-blue-700 transition flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl"
                  >
                    <Download className="w-5 h-5" />
                    <span>Free Download</span>
                  </button>

                  <p className="text-center text-sm text-gray-500 mt-4">
                    Free for personal and commercial use
                  </p>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <DownloadModal
        isOpen={showDownloadModal}
        onClose={() => setShowDownloadModal(false)}
        onDownload={handleDownload}
        photoTitle={photo.title}
      />
    </div>
  );
};
