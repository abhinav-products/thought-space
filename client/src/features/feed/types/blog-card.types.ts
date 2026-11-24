export interface Article {
  id: number;
  title: string;
  description: string;
  author: string;
  initials: string;
  date: string;
  readTime: string;
  category: string;
  likes: number;
  comments: number;
  featured: boolean;
}