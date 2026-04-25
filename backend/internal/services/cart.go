package services

import (
	"errors"

	"github.com/smartshop/backend/internal/models"
)

func GetCart(userID uint) ([]models.CartItem, error) {
	var items []models.CartItem
	if err := DB.Where("user_id = ?", userID).Find(&items).Error; err != nil {
		return nil, err
	}
	return items, nil
}

func AddToCart(userID, productID uint, quantity int) (*models.CartItem, error) {
	if quantity <= 0 {
		return nil, errors.New("quantity must be greater than zero")
	}

	item := &models.CartItem{UserID: userID, ProductID: productID, Quantity: quantity}
	if err := DB.Create(item).Error; err != nil {
		return nil, err
	}
	return item, nil
}

func UpdateCartItem(userID uint, id string, quantity int) (*models.CartItem, error) {
	var item models.CartItem
	if err := DB.Where("id = ? AND user_id = ?", id, userID).First(&item).Error; err != nil {
		return nil, err
	}
	item.Quantity = quantity
	if err := DB.Save(&item).Error; err != nil {
		return nil, err
	}
	return &item, nil
}

func RemoveCartItem(userID uint, id string) error {
	return DB.Where("id = ? AND user_id = ?", id, userID).Delete(&models.CartItem{}).Error
}
