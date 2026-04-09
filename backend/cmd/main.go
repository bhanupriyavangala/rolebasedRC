package main

import (
	"fmt"
	"os"

	"RoleBasedAC/backend/api"
	"RoleBasedAC/backend/config"
	"RoleBasedAC/backend/internal/models"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
	"github.com/joho/godotenv"
)

func main() {

	// Load .env from backend or parent folder
	err := godotenv.Load()
	if err != nil {
		fmt.Println("Error loading .env from backend folder, trying parent folder")
		err = godotenv.Load("../.env")
		if err != nil {
			fmt.Println("Error loading .env file:", err)
		}
	}

	// Connect DB
	config.ConnectDB()

	// Auto migrate tables
	config.DB.AutoMigrate(
		&models.User{},
		&models.Meter{},
		&models.UserMeter{},
	)

	// Setup router
	r := gin.Default()
	r.Use(cors.Default())
	api.SetupRoutes(r)

	// Print server start
	port := os.Getenv("PORT")
	if port == "" {
		port = "8081"
	}
	fmt.Println("Server is running on port " + port)

	// START SERVER (VERY IMPORTANT)
	r.Run(":" + port)
}
