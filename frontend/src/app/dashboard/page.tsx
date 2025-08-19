'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { ArticleTable } from '@/components/articles/ArticleTable';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useArticles } from '@/hooks/useArticles';
import { apiService } from '@/services/api';
import { showSuccessToast, showErrorToast } from '@/lib/toast-utils';

export default function DashboardPage() {
  const { publishedArticles, draftArticles, trashedArticles, loading, error, refetch } = useArticles();
  const [actionLoading, setActionLoading] = useState(false);

  const handleTrash = async (id: number) => {
    try {
      setActionLoading(true);
      await apiService.trashArticle(id);
      await refetch();
      showSuccessToast("Article moved to trash successfully");
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to trash article';
      showErrorToast(errorMessage);
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex justify-center items-center h-64">
          <div className="text-lg">Loading articles...</div>
        </div>
      </DashboardLayout>
    );
  }

  if (error) {
    return (
      <DashboardLayout>
        <div className="flex justify-center items-center h-64">
          <div className="text-lg text-red-600">Error: {error}</div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">All Posts</h1>
          <p className="mt-1 text-sm text-gray-600">
            Manage your articles across different statuses
          </p>
        </div>

        <Tabs defaultValue="published" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="published">
              Published ({publishedArticles.length})
            </TabsTrigger>
            <TabsTrigger value="drafts">
              Drafts ({draftArticles.length})
            </TabsTrigger>
            <TabsTrigger value="trashed">
              Trashed ({trashedArticles.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="published" className="space-y-4">
            <ArticleTable articles={publishedArticles} onTrash={handleTrash} />
          </TabsContent>

          <TabsContent value="drafts" className="space-y-4">
            <ArticleTable articles={draftArticles} onTrash={handleTrash} />
          </TabsContent>

          <TabsContent value="trashed" className="space-y-4">
            <ArticleTable articles={trashedArticles} onTrash={handleTrash} />
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}