package handler

import (
	"net/http"

	"RoleBasedAC/backend/internal/service"

	"github.com/gin-gonic/gin"
)

func Login(c *gin.Context) {
	var req map[string]string

	if err := c.BindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "invalid input"})
		return
	}

	user, err := service.Login(req["email"], req["password"])
	if err != nil {
		c.JSON(http.StatusUnauthorized, gin.H{"error": "invalid credentials"})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"user_id": user.ID,
		"role":    user.Role,
	})
}