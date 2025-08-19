package response

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type ErrorResponse struct {
	Error   string            `json:"error"`
	Details map[string]string `json:"details,omitempty"`
}

func Success(c *gin.Context, statusCode int, data interface{}) {
	c.JSON(statusCode, data)
}

func Error(c *gin.Context, statusCode int, message string) {
	c.JSON(statusCode, ErrorResponse{
		Error: message,
	})
}

func ValidationError(c *gin.Context, err validator.ValidationErrors) {
	details := make(map[string]string)
	for _, fieldErr := range err {
		fieldName := strings.ToLower(fieldErr.Field())

		switch fieldErr.Tag() {
		case "required":
			switch fieldName {
			case "title":
				details[fieldName] = "Title is required"
			case "content":
				details[fieldName] = "Content is required"
			case "category":
				details[fieldName] = "Category is required"
			case "status":
				details[fieldName] = "Status is required"
			default:
				details[fieldName] = "This field is required"
			}
		case "min":
			switch fieldName {
			case "title":
				details[fieldName] = "Title must be at least 20 characters long"
			case "content":
				details[fieldName] = "Content must be at least 200 characters long"
			case "category":
				details[fieldName] = "Category must be at least 3 characters long"
			default:
				details[fieldName] = "This field must be at least " + fieldErr.Param() + " characters long"
			}
		case "validstatus":
			details[fieldName] = "Status must be one of: publish, draft, thrash"
		default:
			details[fieldName] = "This field is invalid"
		}
	}

	c.JSON(http.StatusBadRequest, ErrorResponse{
		Error:   "Validation failed",
		Details: details,
	})
}
