package handler

import (
	"net/http"
	"strconv"

	"RoleBasedAC/backend/internal/service"

	"github.com/gin-gonic/gin"
)

func GetMeters(c *gin.Context) {

	role := c.Query("role")
	userIDStr := c.Query("user_id")

	userID, err := strconv.Atoi(userIDStr)
	if err != nil && role != "admin" {
		c.JSON(http.StatusBadRequest, gin.H{"error": "invalid user_id"})
		return
	}

	data, err := service.GetMetersByRole(role, uint(userID))
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "failed to fetch"})
		return
	}

	c.JSON(http.StatusOK, data)
}