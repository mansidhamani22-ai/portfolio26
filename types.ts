
export type Category = 'All' | 'Packaging Design' | 'Branding' | 'Magazine design' | 'Book Design';

export interface Project {
  id: string;
  title: string;
  category: Category;
  description: string;
  fullDescription: string;
  thumbnail: string;
  images: string[];
  tools: string[];
  year: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}