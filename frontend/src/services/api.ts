import { Article, CreateArticleRequest, ApiResponse } from '@/types/article';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';

class ApiService {
  private async request<T>(endpoint: string, options?: RequestInit): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`;
    console.log('API Request:', url); // Debug log

    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
      ...options,
    });

    console.log('API Response Status:', response.status); // Debug log

    if (!response.ok) {
      const errorData = await response.json().catch(() => null);
      
      if (errorData && errorData.error === 'Validation failed' && errorData.details) {
        // Format validation errors for better display
        const validationMessages = Object.entries(errorData.details)
          .map(([field, message]) => `${field}: ${message}`)
          .join('\n');
        throw new Error(`Validation Error:\n${validationMessages}`);
      }
      
      throw new Error(errorData?.error || `API Error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    console.log('API Response Data:', data); // Debug log
    return data;
  }

  async getArticles(limit = 10, offset = 0): Promise<Article[]> {
    return this.request(`/articles?limit=${limit}&offset=${offset}`);
  }

  async getArticle(id: number): Promise<Article> {
    return this.request(`/article/${id}`);
  }

  async createArticle(article: CreateArticleRequest): Promise<any> {
    return this.request('/article', {
      method: 'POST',
      body: JSON.stringify(article),
    });
  }

  async updateArticle(id: number, article: CreateArticleRequest): Promise<any> {
    return this.request(`/article/${id}`, {
      method: 'PUT',
      body: JSON.stringify(article),
    });
  }

  async deleteArticle(id: number): Promise<any> {
    return this.request(`/article/${id}`, {
      method: 'DELETE',
    });
  }

  async trashArticle(id: number): Promise<any> {
    // Get current article first
    const currentArticle = await this.getArticle(id);
    // Update with thrash status
    return this.request(`/article/${id}`, {
      method: 'PUT',
      body: JSON.stringify({
        title: currentArticle.title,
        content: currentArticle.content,
        category: currentArticle.category,
        status: 'thrash'
      }),
    });
  }
}

export const apiService = new ApiService();