export interface Article {
  id: number;
  title: string;
  content: string;
  category: string;
  status: 'publish' | 'draft' | 'thrash';
  created_date: string;
  updated_date: string;
}

export interface CreateArticleRequest {
  title: string;
  content: string;
  category: string;
  status: string;
}

export interface ApiResponse<T> {
  status: string;
  data: T;
  message?: string;
}