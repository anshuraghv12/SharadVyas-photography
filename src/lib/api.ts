import { apiRequest, API_BASE_URL } from './apiClient';
import { Category, Photo } from '../types';

export const uploadPhotoToCloudinary = async (file: File) => {
  const formData = new FormData();
  formData.append('file', file);

  const response = await fetch(`${API_BASE_URL}/upload/photo`, {
    method: 'POST',
    body: formData,
    headers: {
      Authorization: `Bearer ${localStorage.getItem('photo_platform_token')}`,
    },
  });

  if (!response.ok) {
    let errorMessage = `Upload failed with status ${response.status}`;
    try {
      const error = await response.json();
      errorMessage = error.error || errorMessage;
    } catch (e) {
      console.warn('Failed to parse upload error response as JSON:', e);
    }
    throw new Error(errorMessage);
  }

  return await response.json();
};

export const uploadPhotosToCloudinary = async (files: File[]) => {
  const formData = new FormData();
  files.forEach((file) => {
    formData.append('files', file);
  });

  const response = await fetch(`${API_BASE_URL}/upload/photo`, {
    method: 'POST',
    body: formData,
    headers: {
      Authorization: `Bearer ${localStorage.getItem('photo_platform_token')}`,
    },
  });

  if (!response.ok) {
    let errorMessage = `Upload failed with status ${response.status}`;
    try {
      const error = await response.json();
      errorMessage = error.error || errorMessage;
    } catch (e) {
      console.warn('Failed to parse upload error response as JSON:', e);
    }
    throw new Error(errorMessage);
  }

  return await response.json();
};

export const createCategory = async (name: string, description: string, cover_image?: string) => {
  return apiRequest('/categories', {
    method: 'POST',
    body: JSON.stringify({ name, description, cover_image }),
  });
};

export const updateCategory = async (id: string, name: string, description: string, cover_image?: string) => {
  return apiRequest(`/categories/${id}`, {
    method: 'PUT',
    body: JSON.stringify({ name, description, cover_image }),
  });
};

export const deleteCategory = async (id: string) => {
  return apiRequest(`/categories/${id}`, {
    method: 'DELETE',
  });
};

export const getCategories = async (): Promise<Category[]> => {
  const response = await fetch(`${API_BASE_URL}/categories`);
  if (!response.ok) {
    throw new Error(`Failed to fetch categories: ${response.status} ${response.statusText}`);
  }
  try {
    return await response.json();
  } catch (e) {
    console.error('Failed to parse categories response as JSON:', e);
    throw new Error('Invalid response format from server');
  }
};

export const createPhoto = async (photoData: {
  title: string;
  description?: string;
  tags: string[];
  category_id: string;
  cloudinary_url: string;
  thumbnail_url: string;
  cloudinary_public_id: string;
  width: number;
  height: number;
}) => {
  return apiRequest('/photos', {
    method: 'POST',
    body: JSON.stringify(photoData),
  });
};

export const updatePhoto = async (id: string, photoData: {
  title: string;
  description?: string;
  tags: string[];
  category_id: string;
}) => {
  return apiRequest(`/photos/${id}`, {
    method: 'PUT',
    body: JSON.stringify(photoData),
  });
};

export const deletePhoto = async (id: string) => {
  return apiRequest(`/photos/${id}`, {
    method: 'DELETE',
  });
};

export const getPhotos = async (categoryId?: string, searchQuery?: string): Promise<Photo[]> => {
  let url = `${API_BASE_URL}/photos`;
  const params = new URLSearchParams();
  if (categoryId) params.append('category', categoryId);
  if (searchQuery) params.append('search', searchQuery);
  if (params.toString()) url += `?${params.toString()}`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to fetch photos: ${response.status} ${response.statusText}`);
  }
  try {
    return await response.json();
  } catch (e) {
    console.error('Failed to parse photos response as JSON:', e);
    throw new Error('Invalid response format from server');
  }
};

export const getPhotoById = async (id: string): Promise<Photo | null> => {
  const response = await fetch(`${API_BASE_URL}/photos/${id}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch photo: ${response.status} ${response.statusText}`);
  }
  try {
    return await response.json();
  } catch (e) {
    console.error('Failed to parse photo response as JSON:', e);
    throw new Error('Invalid response format from server');
  }
};

export const incrementDownloadCount = async (id: string) => {
  const photo = await apiRequest(`/photos/${id}`);
  return apiRequest(`/photos/${id}`, {
    method: 'PUT',
    body: JSON.stringify({ downloads: photo.downloads + 1 }),
  });
};

export const getSettings = async () => {
  const response = await fetch(`${API_BASE_URL}/settings`);
  if (!response.ok) {
    throw new Error(`Failed to fetch settings: ${response.status} ${response.statusText}`);
  }
  try {
    return await response.json();
  } catch (e) {
    console.error('Failed to parse settings response as JSON:', e);
    throw new Error('Invalid response format from server');
  }
};

export const updateSettings = async (youtube_links: string[], instagram_link: string) => {
  return apiRequest('/settings', {
    method: 'PUT',
    body: JSON.stringify({ youtube_links, instagram_link }),
  });
};

export const getVideos = async () => {
  const response = await fetch(`${API_BASE_URL}/videos`);
  if (!response.ok) {
    throw new Error(`Failed to fetch videos: ${response.status} ${response.statusText}`);
  }
  try {
    return await response.json();
  } catch (e) {
    console.error('Failed to parse videos response as JSON:', e);
    throw new Error('Invalid response format from server');
  }
};

export const createVideo = async (videoData: { title: string; youtube_url: string; category: string }) => {
  return apiRequest('/videos', {
    method: 'POST',
    body: JSON.stringify(videoData),
  });
};

export const updateVideo = async (id: string, videoData: { title: string; youtube_url: string; category: string }) => {
  return apiRequest(`/videos/${id}`, {
    method: 'PUT',
    body: JSON.stringify(videoData),
  });
};

export const deleteVideo = async (id: string) => {
  return apiRequest(`/videos/${id}`, {
    method: 'DELETE',
  });
};
