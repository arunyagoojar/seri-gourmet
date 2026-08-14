export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price?: number | string | null;
  tag?: string;
  is_veg: boolean;
  rating?: string | number | null;
  rating_count?: string | null;
  subcategory?: string;
  images: string[];
  local_images: string[];
}

export interface MenuCategory {
  category_id: string;
  category_name: string;
  item_count: number;
  items: MenuItem[];
}

export interface RestaurantProfile {
  name: string;
  res_id: string;
  cuisine_string: string;
  cuisines: string[];
  rating_new: string;
  review_count: string;
  rating_subtitle: string;
  timing: string;
  is_open: string;
  address: string;
  city_name: string;
  locality: string;
  phone: string;
  phone_numbers: string[];
  latitude: number;
  longitude: number;
  instagram: string;
  zomato_order_url: string;
  usp: string[];
  tags: string[];
  cover_image: string;
  cover_image_url: string;
}

export interface CustomCakeInquiry {
  occasion: string;
  flavor: string;
  weight: string;
  tier: string;
  notes: string;
  date: string;
}
