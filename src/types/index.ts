export interface Admin {
  id: string;
  email: string;
  name: string;
  created_at: string;
  updated_at: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  cover_image?: string;
  created_at: string;
  updated_at: string;
}

export interface Photo {
  id: string;
  title: string;
  description?: string;
  tags: string[];
  category_id: string;
  cloudinary_url: string;
  thumbnail_url: string;
  cloudinary_public_id: string;
  width: number;
  height: number;
  downloads: number;
  created_at: string;
  updated_at: string;
  category?: Category;
}

export interface Video {
  id: string;
  title: string;
  youtube_url: string;
  category: string;
  created_at: string;
  updated_at: string;
}
