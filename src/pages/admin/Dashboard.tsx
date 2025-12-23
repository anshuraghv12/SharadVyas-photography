import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FolderOpen, Image, Download, TrendingUp, Video } from 'lucide-react';
import { AdminLayout } from '../../components/AdminLayout';
import { getCategories, getPhotos, getVideos } from '../../lib/api';

export const AdminDashboard = () => {
  const [stats, setStats] = useState({
    categories: 0,
    photos: 0,
    videos: 0,
    totalDownloads: 0,
  });

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const [categories, photos, videos] = await Promise.all([
        getCategories(),
        getPhotos(),
        getVideos(),
      ]);

      const totalDownloads = photos.reduce((sum, photo) => sum + photo.downloads, 0);

      setStats({
        categories: categories.length,
        photos: photos.length,
        videos: videos.length,
        totalDownloads,
      });
    } catch (error) {
      console.error('Failed to load stats:', error);
    }
  };

  const statCards = [
    {
      title: 'Total Categories',
      value: stats.categories,
      icon: FolderOpen,
      color: 'bg-blue-500',
      link: '/admin/categories',
    },
    {
      title: 'Total Photos',
      value: stats.photos,
      icon: Image,
      color: 'bg-green-500',
      link: '/admin/photos',
    },
    {
      title: 'Total Videos',
      value: stats.videos,
      icon: Video,
      color: 'bg-purple-500',
      link: '/admin/videos',
    },
    {
      title: 'Total Downloads',
      value: stats.totalDownloads.toLocaleString(),
      icon: Download,
      color: 'bg-orange-500',
      link: '/admin/photos',
    },
  ];

  return (
    <AdminLayout>
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Dashboard</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {statCards.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.title}
                to={card.link}
                className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`${card.color} p-3 rounded-lg`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                </div>
                <p className="text-gray-600 text-sm font-medium mb-1">{card.title}</p>
                <p className="text-3xl font-bold text-gray-900">{card.value}</p>
              </Link>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
            <div className="space-y-3">
              <Link
                to="/admin/photos"
                className="block px-4 py-3 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition font-medium"
              >
                Upload New Photos
              </Link>
              <Link
                to="/admin/videos"
                className="block px-4 py-3 bg-purple-50 text-purple-600 rounded-lg hover:bg-purple-100 transition font-medium"
              >
                Add Videos
              </Link>
              <Link
                to="/admin/categories"
                className="block px-4 py-3 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition font-medium"
              >
                Manage Categories
              </Link>
              <Link
                to="/admin/settings"
                className="block px-4 py-3 bg-orange-50 text-orange-600 rounded-lg hover:bg-orange-100 transition font-medium"
              >
                Update Social Links
              </Link>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl shadow-sm p-6 text-white">
            <div className="flex items-center mb-4">
              <TrendingUp className="w-6 h-6 mr-2" />
              <h2 className="text-xl font-bold">Platform Status</h2>
            </div>
            <p className="text-blue-100 mb-4">
              Your photo platform is live and ready to serve visitors. All photos uploaded here will
              automatically appear on the frontend.
            </p>
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-white text-blue-600 px-4 py-2 rounded-lg font-semibold hover:bg-blue-50 transition"
            >
              View Frontend
            </a>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};
