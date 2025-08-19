'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { ArticleForm } from '@/components/articles/ArticleForm';
import { apiService } from '@/services/api';
import { CreateArticleRequest } from '@/types/article';
import { showSuccessToast, showErrorToast } from '@/lib/toast-utils';

export default function AddArticlePage() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (data: CreateArticleRequest, status: 'publish' | 'draft') => {
    try {
      setLoading(true);
      await apiService.createArticle({ ...data, status });
      showSuccessToast(`Article ${status === 'publish' ? 'published' : 'saved as draft'} successfully`);
      router.push('/dashboard');
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to create article';
      showErrorToast(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    router.back();
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Add New Article</h1>
          <p className="mt-1 text-sm text-gray-600">
            Create a new article for your blog
          </p>
        </div>

        <div className="bg-white shadow rounded-lg p-6">
          <ArticleForm onSubmit={handleSubmit} onCancel={handleCancel} loading={loading} />
        </div>
      </div>
    </DashboardLayout>
  );
}