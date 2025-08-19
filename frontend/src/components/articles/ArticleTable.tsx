import { Article } from '@/types/article';
import { Button } from '@/components/ui/button';
import { Edit, Trash2, Eye } from 'lucide-react';
import Link from 'next/link';

interface ArticleTableProps {
  articles: Article[];
  onTrash: (id: number) => void;
}

export function ArticleTable({ articles, onTrash }: ArticleTableProps) {
  console.log('ArticleTable received articles:', articles); // Debug log
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse border border-gray-300">
        <thead>
          <tr className="bg-gray-50">
            <th className="border border-gray-300 px-4 py-2 text-left">Title</th>
            <th className="border border-gray-300 px-4 py-2 text-left">Category</th>
            <th className="border border-gray-300 px-4 py-2 text-left">Actions</th>
          </tr>
        </thead>
        <tbody>
          {articles.length === 0 ? (
            <tr>
              <td colSpan={3} className="border border-gray-300 px-4 py-8 text-center text-gray-500">
                No articles found
              </td>
            </tr>
          ) : (
            articles.map((article) => (
              <tr key={article.id} className="hover:bg-gray-50">
                <td className="border border-gray-300 px-4 py-2">{article.title}</td>
                <td className="border border-gray-300 px-4 py-2">{article.category}</td>
                <td className="border border-gray-300 px-4 py-2">
                  <div className="flex gap-2">
                    <Link href={`/dashboard/preview/${article.id}`}>
                      <Button variant="outline" size="sm" title="Preview">
                        <Eye className="h-4 w-4" />
                      </Button>
                    </Link>
                    <Link href={`/dashboard/edit/${article.id}`}>
                      <Button variant="outline" size="sm" title="Edit">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </Link>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onTrash(article.id)}
                      title="Delete"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}