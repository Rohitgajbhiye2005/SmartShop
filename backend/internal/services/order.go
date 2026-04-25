package services

import "github.com/smartshop/backend/internal/models"

func ListOrders(userID uint) ([]models.Order, error) {
	var orders []models.Order
	if err := DB.Where("user_id = ?", userID).Find(&orders).Error; err != nil {
		return nil, err
	}
	return orders, nil
}

func GetOrder(userID uint, id string) (*models.Order, error) {
	var order models.Order
	if err := DB.Where("id = ? AND user_id = ?", id, userID).First(&order).Error; err != nil {
		return nil, err
	}
	return &order, nil
}
