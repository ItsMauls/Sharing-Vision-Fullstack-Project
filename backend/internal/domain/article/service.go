package article

import (
	"context"
	"errors"
	"strings"

	"github.com/go-playground/validator/v10"
)

var (
	ErrArticleNotFound = errors.New("article not found")
	ErrInvalidStatus   = errors.New("invalid status")
)

type Service struct {
	repo      ArticleRepository
	validator *validator.Validate
}

func NewService(repo ArticleRepository) *Service {
	v := validator.New()

	// Register custom validation for status field
	v.RegisterValidation("validstatus", validateStatus)

	return &Service{
		repo:      repo,
		validator: v,
	}
}

type CreateArticleRequest struct {
	Title    string `json:"title" validate:"required,min=20"`
	Content  string `json:"content" validate:"required,min=200"`
	Category string `json:"category" validate:"required,min=3"`
	Status   string `json:"status" validate:"required,validstatus"`
}

func (s *Service) Create(ctx context.Context, req *CreateArticleRequest) error {
	if err := s.validator.Struct(req); err != nil {
		return err
	}

	// Normalize status (validation already passed, so this is safe)
	status := strings.ToLower(strings.TrimSpace(req.Status))

	article := &Article{
		Title:    req.Title,
		Content:  req.Content,
		Category: req.Category,
		Status:   status,
	}

	return s.repo.Create(ctx, article)
}

func (s *Service) GetByID(ctx context.Context, id int) (*Article, error) {
	return s.repo.GetByID(ctx, id)
}

func (s *Service) List(ctx context.Context, limit, offset int) ([]Article, error) {
	if limit > 100 {
		limit = 100
	}
	if limit <= 0 {
		limit = 10
	}
	if offset < 0 {
		offset = 0
	}

	return s.repo.List(ctx, limit, offset)
}

func (s *Service) Update(ctx context.Context, id int, req *CreateArticleRequest) error {
	if err := s.validator.Struct(req); err != nil {
		return err
	}

	// Normalize status (validation already passed, so this is safe)
	status := strings.ToLower(strings.TrimSpace(req.Status))

	article := &Article{
		Title:    req.Title,
		Content:  req.Content,
		Category: req.Category,
		Status:   status,
	}

	return s.repo.Update(ctx, id, article)
}

func (s *Service) Delete(ctx context.Context, id int) error {
	return s.repo.Delete(ctx, id)
}

// validateStatus is a custom validator function for status field
func validateStatus(fl validator.FieldLevel) bool {
	status := strings.ToLower(strings.TrimSpace(fl.Field().String()))
	switch status {
	case "publish", "draft", "thrash":
		return true
	default:
		return false
	}
}

func (s *Service) normalizeStatus(status string) (string, error) {
	normalized := strings.ToLower(strings.TrimSpace(status))
	switch normalized {
	case "publish", "draft", "thrash":
		return normalized, nil
	default:
		return "", ErrInvalidStatus
	}
}
