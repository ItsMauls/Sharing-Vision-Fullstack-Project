package article

import (
	"errors"
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"

	articleDomain "article-api/internal/domain/article"
	"article-api/pkg/response"
)

type Handler struct {
	service *articleDomain.Service
}

func NewHandler(service *articleDomain.Service) *Handler {
	return &Handler{service: service}
}

func (h *Handler) Create(c *gin.Context) {
	var dto CreateArticleDTO
	if err := c.ShouldBindJSON(&dto); err != nil {
		response.Error(c, http.StatusBadRequest, "Invalid request body")
		return
	}

	req := ToCreateRequest(&dto)
	if err := h.service.Create(c.Request.Context(), req); err != nil {
		if validationErr, ok := err.(validator.ValidationErrors); ok {
			response.ValidationError(c, validationErr)
			return
		}
		response.Error(c, http.StatusInternalServerError, "Failed to create article")
		return
	}

	response.Success(c, http.StatusCreated, gin.H{})
}

func (h *Handler) GetByID(c *gin.Context) {
	id, err := strconv.Atoi(c.Param("id"))
	if err != nil {
		response.Error(c, http.StatusBadRequest, "Invalid article ID")
		return
	}

	article, err := h.service.GetByID(c.Request.Context(), id)
	if err != nil {
		if errors.Is(err, articleDomain.ErrArticleNotFound) {
			response.Error(c, http.StatusNotFound, "Article not found")
			return
		}
		response.Error(c, http.StatusInternalServerError, "Failed to get article")
		return
	}

	response.Success(c, http.StatusOK, ToResponseDTO(article))
}

func (h *Handler) List(c *gin.Context) {
	limit, offset, err := parseLimitOffset(c)
	if err != nil {
		response.Error(c, http.StatusBadRequest, err.Error())
		return
	}

	articles, err := h.service.List(c.Request.Context(), limit, offset)
	if err != nil {
		response.Error(c, http.StatusInternalServerError, "Failed to list articles")
		return
	}

	response.Success(c, http.StatusOK, ToResponseDTOs(articles))
}

func (h *Handler) Update(c *gin.Context) {
	id, err := strconv.Atoi(c.Param("id"))
	if err != nil {
		response.Error(c, http.StatusBadRequest, "Invalid article ID")
		return
	}

	var dto CreateArticleDTO
	if err := c.ShouldBindJSON(&dto); err != nil {
		response.Error(c, http.StatusBadRequest, "Invalid request body")
		return
	}

	req := ToCreateRequest(&dto)
	if err := h.service.Update(c.Request.Context(), id, req); err != nil {
		if validationErr, ok := err.(validator.ValidationErrors); ok {
			response.ValidationError(c, validationErr)
			return
		}
		if errors.Is(err, articleDomain.ErrArticleNotFound) {
			response.Error(c, http.StatusNotFound, "Article not found")
			return
		}
		response.Error(c, http.StatusInternalServerError, "Failed to update article")
		return
	}

	response.Success(c, http.StatusOK, gin.H{})
}

func (h *Handler) Delete(c *gin.Context) {
	id, err := strconv.Atoi(c.Param("id"))
	if err != nil {
		response.Error(c, http.StatusBadRequest, "Invalid article ID")
		return
	}

	if err := h.service.Delete(c.Request.Context(), id); err != nil {
		if errors.Is(err, articleDomain.ErrArticleNotFound) {
			response.Error(c, http.StatusNotFound, "Article not found")
			return
		}
		response.Error(c, http.StatusInternalServerError, "Failed to delete article")
		return
	}

	response.Success(c, http.StatusOK, gin.H{})
}

// Debug endpoint to check what data we're actually returning
func (h *Handler) Debug(c *gin.Context) {
	articles, err := h.service.List(c.Request.Context(), 5, 0)
	if err != nil {
		c.JSON(500, gin.H{"error": err.Error()})
		return
	}

	// Return both raw articles and DTOs to compare
	c.JSON(200, gin.H{
		"raw_articles": articles,
		"dto_articles": ToResponseDTOs(articles),
		"count":        len(articles),
	})
}

func parseLimitOffset(c *gin.Context) (int, int, error) {
	// Get from query parameters with default values
	limitStr := c.DefaultQuery("limit", "10")
	offsetStr := c.DefaultQuery("offset", "0")

	limit, err := strconv.Atoi(limitStr)
	if err != nil {
		return 0, 0, errors.New("invalid limit parameter")
	}

	offset, err := strconv.Atoi(offsetStr)
	if err != nil {
		return 0, 0, errors.New("invalid offset parameter")
	}

	// Add some validation
	if limit <= 0 || limit > 100 {
		return 0, 0, errors.New("limit must be between 1 and 100")
	}

	if offset < 0 {
		return 0, 0, errors.New("offset must be non-negative")
	}

	return limit, offset, nil
}
