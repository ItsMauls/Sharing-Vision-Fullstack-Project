import { Article } from '@/types/article';

interface ArticleCardProps {
  article: Article;
}

export function ArticleCard({ article }: ArticleCardProps) {
  return (
    <article className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <h2 className="text-xl font-bold mb-2">{article.title}</h2>
      <p className="text-gray-600 mb-4">{article.category}</p>
      <div className="prose max-w-none">
        <p className="text-gray-800 line-clamp-3">{article.content}</p>
      </div>
      <div className="mt-4 text-sm text-gray-500">
        Published on {new Date(article.created_date).toLocaleDateString()}
      </div>
    </article>
  );
}