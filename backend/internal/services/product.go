package services

import (
	"strings"

	"github.com/smartshop/backend/internal/models"
)

func ListProducts() ([]models.Product, error) {
	var products []models.Product
	if err := DB.Find(&products).Error; err != nil {
		return nil, err
	}
	return products, nil
}

func GetProductByID(id string) (*models.Product, error) {
	var product models.Product
	if err := DB.First(&product, id).Error; err != nil {
		return nil, err
	}
	return &product, nil
}

func SearchProducts(query string) ([]models.Product, error) {
	var products []models.Product
	matcher := "%" + strings.TrimSpace(query) + "%"
	if err := DB.Where("name ILIKE ? OR description ILIKE ?", matcher, matcher).Find(&products).Error; err != nil {
		return nil, err
	}
	return products, nil
}

func CreateProduct(product *models.Product) error {
	return DB.Create(product).Error
}

func GetProductsByOwner(ownerID uint) ([]models.Product, error) {
	var products []models.Product
	if err := DB.Where("shop_owner_id = ?", ownerID).Find(&products).Error; err != nil {
		return nil, err
	}
	return products, nil
}
