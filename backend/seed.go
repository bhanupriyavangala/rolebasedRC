package main

import (
	"RoleBasedAC/backend/config"
	"RoleBasedAC/backend/internal/models"
	"fmt"
)

func main() {
	config.ConnectDB()

	// Create test users
	admin := models.User{
		Name:     "Admin User",
		Email:    "admin@example.com",
		Password: "admin123",
		Role:     "admin",
	}

	consumer := models.User{
		Name:     "Consumer User",
		Email:    "consumer@example.com",
		Password: "consumer123",
		Role:     "consumer",
	}

	config.DB.Create(&admin)
	config.DB.Create(&consumer)

	// Create test meters
	meter1 := models.Meter{
		MeterNumber: "METER001",
		Consumption: 150.5,
		IPAddress:   "192.168.1.100",
	}

	meter2 := models.Meter{
		MeterNumber: "METER002",
		Consumption: 200.0,
		IPAddress:   "192.168.1.101",
	}

	config.DB.Create(&meter1)
	config.DB.Create(&meter2)

	// Create user-meter associations
	userMeter1 := models.UserMeter{
		UserID:  admin.ID,
		MeterID: meter1.ID,
	}

	userMeter2 := models.UserMeter{
		UserID:  consumer.ID,
		MeterID: meter2.ID,
	}

	config.DB.Create(&userMeter1)
	config.DB.Create(&userMeter2)

	fmt.Println("Test data created successfully!")
	fmt.Println("Admin login: admin@example.com / admin123")
	fmt.Println("Consumer login: consumer@example.com / consumer123")
}
