'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { ArticleForm } from '@/components/articles/ArticleForm';
import { apiService } from '@/services/api';
import { Article, CreateArticleRequest } from '@/types/article';
import { showSuccessToast, showErrorToast } from '@/lib/toast-utils';

export default function EditArticlePage() {
  const [article, setArticle] = useState<Article | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const router = useRouter();
  const params = useParams();
  const id = parseInt(params.id as string);

  useEffect(() => {
    const fetchArticle = async () => {
      try {
        const response = await apiService.getArticle(id);
        setArticle(response);
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Failed to load article';
        showErrorToast(errorMessage);
        router.push('/dashboard');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchArticle();
    }
  }, [id, router]);

  const handleSubmit = async (data: CreateArticleRequest, status: 'publish' | 'draft') => {
    try {
      setSaving(true);
      await apiService.updateArticle(id, { ...data, status });
      showSuccessToast(`Article ${status === 'publish' ? 'published' : 'saved as draft'} successfully`);
      router.push('/dashboard');
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to update article';
      showErrorToast(errorMessage);
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    router.back();
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex justify-center items-center h-64">
          <div className="text-lg">Loading article...</div>
        </div>
      </DashboardLayout>
    );
  }

  if (!article) {
    return (
      <DashboardLayout>
        <div className="flex justify-center items-center h-64">
          <div className="text-lg text-red-600">Article not found</div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Edit Article</h1>
          <p className="mt-1 text-sm text-gray-600">
            Update your article content and settings
          </p>
        </div>

        <div className="bg-white shadow rounded-lg p-6">
          <ArticleForm
            initialData={{
              title: article.title,
              content: article.content,
              category: article.category,
              status: article.status,
            }}
            onSubmit={handleSubmit}
            onCancel={handleCancel}
            loading={saving}
          />
        </div>
      </div>
    </DashboardLayout>
  );
}