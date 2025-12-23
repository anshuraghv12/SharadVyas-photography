import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Youtube, Instagram, Download, Check } from 'lucide-react';
import { getSettings } from '../lib/api';

interface DownloadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onDownload: () => void;
  photoTitle: string;
}

export const DownloadModal = ({ isOpen, onClose, onDownload, photoTitle }: DownloadModalProps) => {
  const [youtubeClicked, setYoutubeClicked] = useState<boolean[]>([]);
  const [instagramClicked, setInstagramClicked] = useState(false);
  const [settings, setSettings] = useState({ youtube_links: [], instagram_link: '' });

  useEffect(() => {
    loadSettings();
  }, []);

  useEffect(() => {
    if (isOpen) {
      // Reset clicked states when modal opens
      setYoutubeClicked(new Array(settings.youtube_links?.length || 0).fill(false));
      setInstagramClicked(false);
    }
  }, [isOpen, settings.youtube_links]);

  const loadSettings = async () => {
    const data = await getSettings();
    if (data) {
      setSettings(data);
      setYoutubeClicked(new Array(data.youtube_links?.length || 0).fill(false));
    }
  };

  const handleYoutubeClick = (index: number) => {
    window.open(settings.youtube_links[index], '_blank');
    setYoutubeClicked(prev => {
      const newClicked = [...prev];
      newClicked[index] = true;
      return newClicked;
    });
  };

  const handleInstagramClick = () => {
    window.open(settings.instagram_link, '_blank');
    setInstagramClicked(true);
  };

  const canDownload = youtubeClicked.every(clicked => clicked) && instagramClicked;

  const handleDownloadClick = () => {
    if (canDownload) {
      onDownload();
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', duration: 0.5 }}
            className="relative bg-gray-800 rounded-2xl shadow-2xl max-w-md w-full p-8 border border-gray-700"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-200 transition"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="text-center mb-6">
              <div className="bg-blue-900 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Download className="w-8 h-8 text-blue-400" />
              </div>
              <h2 className="text-2xl font-bold text-gray-100 mb-2">
                Download Photo
              </h2>
              <p className="text-gray-400 text-sm">
                Support us by following our social media
              </p>
            </div>

            <div className="space-y-3 mb-6">
              {settings.youtube_links?.map((link, index) => (
                <button
                  key={index}
                  onClick={() => handleYoutubeClick(index)}
                  className={`w-full flex items-center justify-between px-6 py-4 rounded-xl font-semibold transition ${
                    youtubeClicked[index]
                      ? 'bg-green-900 border-2 border-green-500 text-green-300'
                      : 'bg-red-900 border-2 border-red-700 text-red-300 hover:bg-red-800'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Youtube className="w-6 h-6" />
                    <span>Subscribe on YouTube {settings.youtube_links.length > 1 ? `(${index + 1})` : ''}</span>
                  </div>
                  {youtubeClicked[index] && <Check className="w-6 h-6" />}
                </button>
              ))}

              <button
                onClick={handleInstagramClick}
                className={`w-full flex items-center justify-between px-6 py-4 rounded-xl font-semibold transition ${
                  instagramClicked
                    ? 'bg-green-900 border-2 border-green-500 text-green-300'
                    : 'bg-pink-900 border-2 border-pink-700 text-pink-300 hover:bg-pink-800'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <Instagram className="w-6 h-6" />
                  <span>Follow on Instagram</span>
                </div>
                {instagramClicked && <Check className="w-6 h-6" />}
              </button>
            </div>

            <button
              onClick={handleDownloadClick}
              disabled={!canDownload}
              className={`w-full py-4 rounded-xl font-semibold transition flex items-center justify-center space-x-2 ${
                canDownload
                  ? 'bg-blue-600 text-white hover:bg-blue-700'
                  : 'bg-gray-700 text-gray-500 cursor-not-allowed'
              }`}
            >
              <Download className="w-5 h-5" />
              <span>{canDownload ? 'Download Now' : 'Complete Steps to Download'}</span>
            </button>

            {!canDownload && (
              <p className="text-center text-xs text-gray-500 mt-4">
                Click both buttons above to unlock the download
              </p>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
