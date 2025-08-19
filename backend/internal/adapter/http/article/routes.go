package article

import "github.com/gin-gonic/gin"

func RegisterRoutes(router *gin.Engine, handler *Handler) {
	// Article CRUD operations
	router.POST("/article", handler.Create)

	// List with pagination - use query parameters (more RESTful)
	router.GET("/articles", handler.List)

	// Single article operations
	router.GET("/article/:id", handler.GetByID)
	router.PUT("/article/:id", handler.Update)
	router.PATCH("/article/:id", handler.Update)
	router.DELETE("/article/:id", handler.Delete)

	// Debug endpoint
	router.GET("/debug", handler.Debug)
}
