package middleware

import (
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
)

func AuthMiddleware() gin.HandlerFunc {
	return func(c *gin.Context) {

		role := c.GetHeader("role")
		userIDStr := c.GetHeader("user_id")

		// Validate role
		if role == "" {
			c.JSON(http.StatusUnauthorized, gin.H{"error": "role missing"})
			c.Abort()
			return
		}

		// If not admin → user_id required
		if role != "admin" {
			if userIDStr == "" {
				c.JSON(http.StatusUnauthorized, gin.H{"error": "user_id missing"})
				c.Abort()
				return
			}

			userID, err := strconv.Atoi(userIDStr)
			if err != nil {
				c.JSON(http.StatusBadRequest, gin.H{"error": "invalid user_id"})
				c.Abort()
				return
			}

			c.Set("user_id", userID)
		}

		// Store role in context
		c.Set("role", role)

		c.Next()
	}
}