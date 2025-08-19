package article

import articleDomain "article-api/internal/domain/article"

type CreateArticleDTO struct {
	Title    string `json:"title"`
	Content  string `json:"content"`
	Category string `json:"category"`
	Status   string `json:"status"`
}

type ArticleResponseDTO struct {
	ID          int    `json:"id"`
	Title       string `json:"title"`
	Content     string `json:"content"`
	Category    string `json:"category"`
	Status      string `json:"status"`
	CreatedDate string `json:"created_date"`
	UpdatedDate string `json:"updated_date"`
}

func ToCreateRequest(dto *CreateArticleDTO) *articleDomain.CreateArticleRequest {
	return &articleDomain.CreateArticleRequest{
		Title:    dto.Title,
		Content:  dto.Content,
		Category: dto.Category,
		Status:   dto.Status,
	}
}

func ToResponseDTO(a *articleDomain.Article) *ArticleResponseDTO {
	return &ArticleResponseDTO{
		ID:          a.ID,
		Title:       a.Title,
		Content:     a.Content,
		Category:    a.Category,
		Status:      a.Status,
		CreatedDate: a.CreatedDate.Format("2006-01-02T15:04:05Z07:00"),
		UpdatedDate: a.UpdatedDate.Format("2006-01-02T15:04:05Z07:00"),
	}
}

func ToResponseDTOs(articles []articleDomain.Article) []ArticleResponseDTO {
	dtos := make([]ArticleResponseDTO, len(articles))
	for i, a := range articles {
		dtos[i] = *ToResponseDTO(&a)
	}
	return dtos
}
