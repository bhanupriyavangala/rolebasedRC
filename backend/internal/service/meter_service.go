package service

import "RoleBasedAC/backend/internal/repository"

func GetMetersByRole(role string, userID uint) (interface{}, error) {

	if role == "admin" {
		return repository.GetAllMeters()
	}

	return repository.GetMetersByUser(userID)
}