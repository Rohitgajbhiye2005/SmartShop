package services

import "github.com/smartshop/backend/internal/models"

func GetAdminAnalytics() (map[string]interface{}, error) {
	var totalOrders int64
	var totalUsers int64
	var totalProducts int64

	if err := DB.Model(&models.Order{}).Count(&totalOrders).Error; err != nil {
		return nil, err
	}
	if err := DB.Model(&models.User{}).Count(&totalUsers).Error; err != nil {
		return nil, err
	}
	if err := DB.Model(&models.Product{}).Count(&totalProducts).Error; err != nil {
		return nil, err
	}

	stats := map[string]interface{}{
		"orders":   totalOrders,
		"users":    totalUsers,
		"products": totalProducts,
	}
	return stats, nil
}
