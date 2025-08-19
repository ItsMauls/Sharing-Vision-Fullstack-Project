package mysql

import (
	"context"
	"database/sql"
	"errors"

	"github.com/jmoiron/sqlx"

	articleDomain "article-api/internal/domain/article"
)

type ArticleRepo struct {
	db *sqlx.DB
}

func NewArticleRepo(db *sqlx.DB) *ArticleRepo {
	return &ArticleRepo{db: db}
}

func (r *ArticleRepo) Create(ctx context.Context, a *articleDomain.Article) error {
	query := `
		INSERT INTO posts (title, content, category, status, created_date, updated_date)
		VALUES (?, ?, ?, ?, NOW(), NOW())
	`

	_, err := r.db.ExecContext(ctx, query, a.Title, a.Content, a.Category, a.Status)
	return err
}

func (r *ArticleRepo) GetByID(ctx context.Context, id int) (*articleDomain.Article, error) {
	query := `
		SELECT id, title, content, category, status, created_date, updated_date
		FROM posts
		WHERE id = ?
	`

	var a articleDomain.Article
	err := r.db.GetContext(ctx, &a, query, id)
	if err != nil {
		if errors.Is(err, sql.ErrNoRows) {
			return nil, articleDomain.ErrArticleNotFound
		}
		return nil, err
	}

	return &a, nil
}

func (r *ArticleRepo) List(ctx context.Context, limit, offset int) ([]articleDomain.Article, error) {
	query := `
		SELECT id, title, content, category, status, created_date, updated_date
		FROM posts
		ORDER BY created_date DESC
		LIMIT ? OFFSET ?
	`

	var articles []articleDomain.Article
	err := r.db.SelectContext(ctx, &articles, query, limit, offset)
	if err != nil {
		return nil, err
	}

	return articles, nil
}

func (r *ArticleRepo) Update(ctx context.Context, id int, a *articleDomain.Article) error {
	query := `
		UPDATE posts
		SET title = ?, content = ?, category = ?, status = ?, updated_date = NOW()
		WHERE id = ?
	`

	result, err := r.db.ExecContext(ctx, query, a.Title, a.Content, a.Category, a.Status, id)
	if err != nil {
		return err
	}

	rowsAffected, err := result.RowsAffected()
	if err != nil {
		return err
	}

	if rowsAffected == 0 {
		return articleDomain.ErrArticleNotFound
	}

	return nil
}

func (r *ArticleRepo) Delete(ctx context.Context, id int) error {
	query := `DELETE FROM posts WHERE id = ?`

	result, err := r.db.ExecContext(ctx, query, id)
	if err != nil {
		return err
	}

	rowsAffected, err := result.RowsAffected()
	if err != nil {
		return err
	}

	if rowsAffected == 0 {
		return articleDomain.ErrArticleNotFound
	}

	return nil
}
