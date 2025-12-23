import { useState, useEffect } from 'react';
import { Youtube, Instagram, Save, X } from 'lucide-react';
import { AdminLayout } from '../../components/AdminLayout';
import { getSettings, updateSettings } from '../../lib/api';

export const AdminSettings = () => {
  const [formData, setFormData] = useState({
    youtube_links: [''],
    instagram_link: '',
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    const settings = await getSettings();
    if (settings) {
      setFormData({
        youtube_links: settings.youtube_links && settings.youtube_links.length > 0 ? settings.youtube_links : [''],
        instagram_link: settings.instagram_link,
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);

    try {
      // Filter out empty links
      const filteredLinks = formData.youtube_links.filter(link => link.trim() !== '');
      await updateSettings(filteredLinks, formData.instagram_link);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (error) {
      alert('Failed to update settings');
    } finally {
      setLoading(false);
    }
  };

  const addYouTubeLink = () => {
    setFormData(prev => ({
      ...prev,
      youtube_links: [...prev.youtube_links, '']
    }));
  };

  const updateYouTubeLink = (index: number, value: string) => {
    setFormData(prev => ({
      ...prev,
      youtube_links: prev.youtube_links.map((link, i) => i === index ? value : link)
    }));
  };

  const removeYouTubeLink = (index: number) => {
    if (formData.youtube_links.length > 1) {
      setFormData(prev => ({
        ...prev,
        youtube_links: prev.youtube_links.filter((_, i) => i !== index)
      }));
    }
  };

  return (
    <AdminLayout>
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Settings</h1>

        <div className="max-w-2xl">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Social Media Links</h2>
            <p className="text-gray-600 mb-6">
              These links will be shown in the download popup. Users must visit these links before
              they can download photos.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center space-x-2">
                  <Youtube className="w-5 h-5 text-red-600" />
                  <span>YouTube Channel Links</span>
                </label>
                <div className="space-y-3">
                  {formData.youtube_links.map((link, index) => (
                    <div key={index} className="flex space-x-2">
                      <input
                        type="url"
                        value={link}
                        onChange={(e) => updateYouTubeLink(index, e.target.value)}
                        className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                        placeholder="https://youtube.com/@yourchannel"
                      />
                      {formData.youtube_links.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeYouTubeLink(index)}
                          className="px-3 py-3 text-red-600 hover:text-red-700 border border-gray-300 rounded-lg hover:bg-red-50"
                        >
                          <X className="w-5 h-5" />
                        </button>
                      )}
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={addYouTubeLink}
                    className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                  >
                    + Add another YouTube link
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center space-x-2">
                  <Instagram className="w-5 h-5 text-pink-600" />
                  <span>Instagram Profile Link</span>
                </label>
                <input
                  type="url"
                  value={formData.instagram_link}
                  onChange={(e) => setFormData({ ...formData, instagram_link: e.target.value })}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  placeholder="https://instagram.com/yourprofile"
                />
              </div>

              {success && (
                <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg">
                  Settings updated successfully!
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="flex items-center space-x-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition disabled:opacity-50 font-semibold"
              >
                <Save className="w-5 h-5" />
                <span>{loading ? 'Saving...' : 'Save Settings'}</span>
              </button>
            </form>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mt-6">
            <h3 className="font-semibold text-blue-900 mb-2">How it works</h3>
            <ul className="text-sm text-blue-800 space-y-2">
              <li>
                When users try to download a photo, they'll see a popup with your social media
                links
              </li>
              <li>
                They need to click on both "Subscribe on YouTube" and "Follow on Instagram" buttons
              </li>
              <li>After clicking both buttons, the download will be enabled</li>
              <li>This helps grow your social media presence organically</li>
            </ul>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};
