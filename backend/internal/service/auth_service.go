package service

import (
	"errors"

	"RoleBasedAC/backend/internal/models"
	"RoleBasedAC/backend/internal/repository"
)

func Login(email, password string) (models.User, error) {
	user, err := repository.GetUserByEmail(email)
	if err != nil {
		return user, err
	}

	if user.Password != password {
		return user, errors.New("invalid password")
	}

	return user, nil
}