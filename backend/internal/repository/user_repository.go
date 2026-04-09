package repository

import (
	"RoleBasedAC/backend/config"
	"RoleBasedAC/backend/internal/models"
)

func GetUserByEmail(email string) (models.User, error) {
	var user models.User
	err := config.DB.Where("email = ?", email).First(&user).Error
	return user, err
}