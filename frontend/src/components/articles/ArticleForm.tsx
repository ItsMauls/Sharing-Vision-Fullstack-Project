import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { CreateArticleRequest } from '@/types/article';

interface ArticleFormProps {
  initialData?: Partial<CreateArticleRequest>;
  onSubmit: (data: CreateArticleRequest, status: 'publish' | 'draft') => void;
  onCancel?: () => void;
  loading?: boolean;
}

export function ArticleForm({ initialData, onSubmit, onCancel, loading }: ArticleFormProps) {
  const [formData, setFormData] = useState<CreateArticleRequest>({
    title: initialData?.title || '',
    content: initialData?.content || '',
    category: initialData?.category || '',
    status: initialData?.status || 'draft',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    } else if (formData.title.trim().length < 20) {
      newErrors.title = 'Title must be at least 20 characters long';
    }

    if (!formData.content.trim()) {
      newErrors.content = 'Content is required';
    } else if (formData.content.trim().length < 200) {
      newErrors.content = 'Content must be at least 200 characters long';
    }

    if (!formData.category.trim()) {
      newErrors.category = 'Category is required';
    } else if (formData.category.trim().length < 3) {
      newErrors.category = 'Category must be at least 3 characters long';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (status: 'publish' | 'draft') => {
    if (validateForm()) {
      onSubmit({ ...formData, status }, status);
    }
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="title">Title</Label>
        <Input
          id="title"
          value={formData.title}
          onChange={(e) => {
            setFormData({ ...formData, title: e.target.value });
            if (errors.title) {
              setErrors({ ...errors, title: '' });
            }
          }}
          placeholder="Enter article title (minimum 20 characters)"
          className={errors.title ? 'border-red-500' : ''}
        />
        {errors.title && <p className="text-sm text-red-500">{errors.title}</p>}
        <p className="text-xs text-gray-500">{formData.title.length}/20 characters</p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="category">Category</Label>
        <Input
          id="category"
          value={formData.category}
          onChange={(e) => {
            setFormData({ ...formData, category: e.target.value });
            if (errors.category) {
              setErrors({ ...errors, category: '' });
            }
          }}
          placeholder="Enter article category (minimum 3 characters)"
          className={errors.category ? 'border-red-500' : ''}
        />
        {errors.category && <p className="text-sm text-red-500">{errors.category}</p>}
        <p className="text-xs text-gray-500">{formData.category.length}/3 characters</p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="content">Content</Label>
        <Textarea
          id="content"
          value={formData.content}
          onChange={(e) => {
            setFormData({ ...formData, content: e.target.value });
            if (errors.content) {
              setErrors({ ...errors, content: '' });
            }
          }}
          placeholder="Enter article content (minimum 200 characters)"
          className={`min-h-[200px] ${errors.content ? 'border-red-500' : ''}`}
        />
        {errors.content && <p className="text-sm text-red-500">{errors.content}</p>}
        <p className="text-xs text-gray-500">{formData.content.length}/200 characters</p>
      </div>

      <div className="flex gap-4">
        {onCancel && (
          <Button
            onClick={onCancel}
            variant="outline"
            disabled={loading}
            type="button"
          >
            Cancel
          </Button>
        )}
        <Button
          onClick={() => handleSubmit('draft')}
          variant="outline"
          disabled={loading}
        >
          Save as Draft
        </Button>
        <Button
          onClick={() => handleSubmit('publish')}
          disabled={loading}
        >
          Publish
        </Button>
      </div>
    </div>
  );
}