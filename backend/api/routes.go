package api

import (
	"RoleBasedAC/backend/internal/handler"
	"RoleBasedAC/backend/internal/middleware"

	"github.com/gin-gonic/gin"
)

func SetupRoutes(r *gin.Engine) {

	// Public route
	r.POST("/login", handler.Login)

	// Protected routes
	protected := r.Group("/")
	protected.Use(middleware.AuthMiddleware())

	protected.GET("/meters", handler.GetMeters)
}