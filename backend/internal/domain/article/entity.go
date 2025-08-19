package article

import (
	"context"
	"time"
)

type Article struct {
	ID          int       `json:"id" db:"id"`
	Title       string    `json:"title" db:"title"`
	Content     string    `json:"content" db:"content"`
	Category    string    `json:"category" db:"category"`
	Status      string    `json:"status" db:"status"`
	CreatedDate time.Time `json:"created_date" db:"created_date"`
	UpdatedDate time.Time `json:"updated_date" db:"updated_date"`
}

type ArticleRepository interface {
	Create(ctx context.Context, a *Article) error
	GetByID(ctx context.Context, id int) (*Article, error)
	List(ctx context.Context, limit, offset int) ([]Article, error)
	Update(ctx context.Context, id int, a *Article) error
	Delete(ctx context.Context, id int) error
}
