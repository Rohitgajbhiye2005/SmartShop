package services

import (
	"errors"

	"github.com/smartshop/backend/internal/models"
	"golang.org/x/crypto/bcrypt"
)

func CreateUser(name, email, password, role string) (*models.User, error) {
	var exists int64
	DB.Model(&models.User{}).Where("email = ?", email).Count(&exists)
	if exists > 0 {
		return nil, errors.New("email already exists")
	}

	hash, err := bcrypt.GenerateFromPassword([]byte(password), bcrypt.DefaultCost)
	if err != nil {
		return nil, err
	}

	if role == "" {
		role = "customer"
	}
	user := &models.User{Name: name, Email: email, PasswordHash: string(hash), Role: role}
	if err := DB.Create(user).Error; err != nil {
		return nil, err
	}
	return user, nil
}

func AuthenticateUser(email, password string) (string, error) {
	var user models.User
	if err := DB.Where("email = ?", email).First(&user).Error; err != nil {
		return "", errors.New("invalid credentials")
	}
	if err := bcrypt.CompareHashAndPassword([]byte(user.PasswordHash), []byte(password)); err != nil {
		return "", errors.New("invalid credentials")
	}
	token, err := GenerateToken(user.ID, user.Role)
	if err != nil {
		return "", err
	}
	return token, nil
}

func GetUserByID(userID uint) (*models.User, error) {
	var user models.User
	if err := DB.First(&user, userID).Error; err != nil {
		return nil, err
	}
	return &user, nil
}
