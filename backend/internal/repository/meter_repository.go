package repository

import (
	"RoleBasedAC/backend/config"
	"RoleBasedAC/backend/internal/models"
)

func GetAllMeters() ([]models.Meter, error) {
	var meters []models.Meter
	err := config.DB.Find(&meters).Error
	return meters, err
}

func GetMetersByUser(userID uint) ([]models.Meter, error) {
	var meters []models.Meter

	err := config.DB.
		Table("meters").
		Select("meters.*").
		Joins("JOIN user_meters ON user_meters.meter_id = meters.id").
		Where("user_meters.user_id = ?", userID).
		Scan(&meters).Error

	return meters, err
}