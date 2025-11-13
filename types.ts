
export enum UserRole {
  USER = 'USER',
  ADMIN = 'ADMIN',
}

export interface User {
  id: number;
  email: string;
  password?: string; // Should not be stored long-term in a real app
  role: UserRole;
}

export interface Review {
  userId: number;
  userEmail: string;
  rating: number;
  comment: string;
}

export interface Book {
  id: number;
  title: string;
  author: string;
  price: number;
  coverImage: string;
  description: string;
  reviews: Review[];
}

export interface CartItem extends Book {
  quantity: number;
}
