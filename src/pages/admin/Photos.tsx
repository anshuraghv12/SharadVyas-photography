import { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, X, Upload, Tag } from 'lucide-react';
import { AdminLayout } from '../../components/AdminLayout';
import {
  getPhotos,
  getCategories,
  createPhoto,
  updatePhoto,
  deletePhoto,
  uploadPhotosToCloudinary,
} from '../../lib/api';
import { Photo, Category } from '../../types';

export const AdminPhotos = () => {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [editingPhoto, setEditingPhoto] = useState<Photo | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    tags: '',
    category_id: '',
  });
  const [uploadFiles, setUploadFiles] = useState<File[]>([]);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const [photosData, categoriesData] = await Promise.all([getPhotos(), getCategories()]);
    setPhotos(photosData);
    setCategories(categoriesData);
  };

  const handleCategoryChange = (categoryId: string) => {
    setFormData(prev => ({ ...prev, category_id: categoryId }));
    // Set default title to category name if not set and only one file
    if (!formData.title && uploadFiles.length <= 1) {
      const category = categories.find(c => c.id === categoryId);
      if (category) {
        setFormData(prev => ({ ...prev, title: category.name }));
      }
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);

      // Validate files
      const validFiles: File[] = [];
      const errors: string[] = [];

      files.forEach((file, index) => {
        // Check file type
        if (!file.type.startsWith('image/')) {
          errors.push(`${file.name}: Only image files are allowed`);
          return;
        }

        // File size validation removed - allow any size
        validFiles.push(file);
      });

      if (errors.length > 0) {
        alert('Upload Errors:\n' + errors.join('\n'));
        // Clear the input
        e.target.value = '';
        return;
      }

      if (validFiles.length === 0) {
        alert('No valid files selected');
        return;
      }

      setUploadFiles(validFiles);

      // Set default title to category name if not set
      if (!formData.title && validFiles.length === 1) {
        const category = categories.find(c => c.id === formData.category_id);
        if (category) {
          setFormData(prev => ({ ...prev, title: category.name }));
        }
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const tags = formData.tags.split(',').map((tag) => tag.trim()).filter(Boolean);

      if (editingPhoto) {
        // Update existing photo
        await updatePhoto(editingPhoto.id, {
          title: formData.title,
          description: formData.description || undefined,
          tags,
          category_id: formData.category_id,
        });
        alert('Photo updated successfully!');
      } else {
        // Upload new photos
        if (uploadFiles.length === 0) {
          alert('Please select photos to upload');
          setLoading(false);
          return;
        }

        if (!formData.category_id) {
          alert('Please select a category');
          setLoading(false);
          return;
        }

        setUploading(true);
        setUploadProgress(10);

        try {
          const uploadResults = await uploadPhotosToCloudinary(uploadFiles);
          setUploadProgress(70);

          if (!uploadResults || uploadResults.length === 0) {
            throw new Error('Upload failed: No files were uploaded');
          }

          // Create photos for each uploaded file
          const createPromises = uploadResults.map((result, index) => {
            const title = uploadFiles.length === 1 ? formData.title : `${formData.title} ${index + 1}`;
            return createPhoto({
              title,
              description: formData.description || undefined,
              tags,
              category_id: formData.category_id,
              cloudinary_url: result.url,
              thumbnail_url: result.thumbnail,
              cloudinary_public_id: result.publicId,
              width: result.width,
              height: result.height,
            });
          });

          setUploadProgress(90);
          await Promise.all(createPromises);
          setUploadProgress(100);

          alert(`Successfully uploaded ${uploadFiles.length} photo${uploadFiles.length > 1 ? 's' : ''}!`);
        } catch (uploadError) {
          console.error('Upload error:', uploadError);
          setUploadProgress(0);
          throw new Error(`Upload failed: ${uploadError instanceof Error ? uploadError.message : 'Unknown upload error'}`);
        }
      }

      await loadData();
      handleCloseModal();
    } catch (error) {
      console.error('Submit error:', error);
      const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
      alert(`Failed to save photo: ${errorMessage}`);
    } finally {
      setLoading(false);
      setUploading(false);
      setUploadProgress(0);
    }
  };

  const handleEdit = (photo: Photo) => {
    setEditingPhoto(photo);
    setFormData({
      title: photo.title,
      description: photo.description || '',
      tags: photo.tags.join(', '),
      category_id: photo.category_id || '',
    });
    setShowModal(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this photo?')) return;

    try {
      await deletePhoto(id);
      await loadData();
    } catch (error) {
      alert('Failed to delete photo');
    }
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingPhoto(null);
    setFormData({ title: '', description: '', tags: '', category_id: '' });
    setUploadFiles([]);
  };

  return (
    <AdminLayout>
      <div>
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Photos</h1>
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            <Plus className="w-5 h-5" />
            <span>Upload Photo</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {photos.map((photo) => (
            <div
              key={photo.id}
              className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden group"
            >
              <div className="relative overflow-hidden bg-gray-100">
                <img
                  src={photo.thumbnail_url}
                  alt={photo.title}
                  className="w-full h-auto object-contain group-hover:scale-105 transition duration-300"
                />
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-gray-900 mb-1 truncate">{photo.title}</h3>
                <p className="text-sm text-gray-600 mb-2">
                  {photo.category?.name || 'Uncategorized'}
                </p>
                <div className="flex flex-wrap gap-1 mb-3">
                  {photo.tags.slice(0, 3).map((tag, idx) => (
                    <span
                      key={idx}
                      className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex space-x-2 mt-4">
                  <button
                    onClick={() => handleEdit(photo)}
                    className="flex items-center space-x-1 bg-blue-50 text-blue-600 hover:bg-blue-100 px-3 py-2 rounded-lg text-sm font-medium transition"
                  >
                    <Edit2 className="w-4 h-4" />
                    <span>Edit</span>
                  </button>
                  <button
                    onClick={() => handleDelete(photo.id)}
                    className="flex items-center space-x-1 bg-red-50 text-red-600 hover:bg-red-100 px-3 py-2 rounded-lg text-sm font-medium transition"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {photos.length === 0 && (
          <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
            <p className="text-gray-600 mb-4">No photos yet</p>
            <button
              onClick={() => setShowModal(true)}
              className="text-blue-600 hover:text-blue-700 font-medium"
            >
              Upload your first photo
            </button>
          </div>
        )}

        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 overflow-y-auto">
            <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full my-8">
              <div className="flex items-center justify-between p-6 border-b border-gray-200">
                <h2 className="text-xl font-bold text-gray-900">
                  {editingPhoto ? 'Edit Photo' : 'Upload Photo'}
                </h2>
                <button onClick={handleCloseModal} className="text-gray-400 hover:text-gray-600">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                {!editingPhoto && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Photo Files
                    </label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-500 transition">
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handleFileChange}
                        className="hidden"
                        id="photo-upload"
                        required
                      />
                      <label htmlFor="photo-upload" className="cursor-pointer">
                        <Upload className="w-10 h-10 text-gray-400 mx-auto mb-2" />
                        <p className="text-sm text-gray-600">
                          {uploadFiles.length > 0
                            ? `${uploadFiles.length} file${uploadFiles.length > 1 ? 's' : ''} selected`
                            : 'Click to select photos'}
                        </p>
                      </label>
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Photo Title
                  </label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                    placeholder="e.g., Sunset at the beach"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description (Optional)
                  </label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={3}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                    placeholder="Optional description of the photo"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Category
                  </label>
                  <select
                    value={formData.category_id}
                    onChange={(e) => handleCategoryChange(e.target.value)}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  >
                    <option value="">Select a category</option>
                    {categories.map((category) => (
                      <option key={category.id} value={category.id}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center space-x-1">
                    <Tag className="w-4 h-4" />
                    <span>Tags (comma-separated)</span>
                  </label>
                  <input
                    type="text"
                    value={formData.tags}
                    onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                    placeholder="e.g., nature, sunset, beach"
                  />
                </div>

                {uploading && (
                  <div className="mb-4">
                    <div className="flex justify-between text-sm text-gray-600 mb-2">
                      <span>Uploading...</span>
                      <span>{uploadProgress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${uploadProgress}%` }}
                      ></div>
                    </div>
                  </div>
                )}

                <div className="flex space-x-3">
                  <button
                    type="button"
                    onClick={handleCloseModal}
                    className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={loading || uploading}
                    className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
                  >
                    {uploading ? 'Uploading...' : loading ? 'Saving...' : 'Save'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};
