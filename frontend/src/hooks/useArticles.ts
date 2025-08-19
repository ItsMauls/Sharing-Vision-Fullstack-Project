import { useState, useEffect } from 'react';
import { Article } from '@/types/article';
import { apiService } from '@/services/api';
import { showErrorToast } from '@/lib/toast-utils';

export function useArticles() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchArticles = async () => {
    try {
      setLoading(true);
      const response = await apiService.getArticles(100, 0); // Get all articles
      console.log('API Response:', response); // Debug log
      // Ensure we always set an array, even if response is undefined
      setArticles(Array.isArray(response) ? response : []);
      setError(null);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch articles';
      setError(errorMessage);
      setArticles([]); // Set empty array on error
      showErrorToast(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchArticles();
  }, []);

  // Defensive filtering - ensure articles is always an array
  const safeArticles = Array.isArray(articles) ? articles : [];
  const publishedArticles = safeArticles.filter(article => article.status === 'publish');
  const draftArticles = safeArticles.filter(article => article.status === 'draft');
  const trashedArticles = safeArticles.filter(article => article.status === 'thrash');

  return {
    articles,
    publishedArticles,
    draftArticles,
    trashedArticles,
    loading,
    error,
    refetch: fetchArticles,
  };
}