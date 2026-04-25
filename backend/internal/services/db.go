package services

import (
	"fmt"
	"log"

	"github.com/redis/go-redis/v9"
	"github.com/smartshop/backend/internal/config"
	"github.com/smartshop/backend/internal/models"
	"golang.org/x/crypto/bcrypt"
	"gorm.io/driver/postgres"
	"gorm.io/gorm"
)

var DB *gorm.DB
var RedisClient *redis.Client

func Initialize(cfg *config.Config) error {
	db, err := gorm.Open(postgres.Open(cfg.DatabaseURL), &gorm.Config{})
	if err != nil {
		return fmt.Errorf("connect db: %w", err)
	}

	DB = db
	if err := DB.AutoMigrate(&models.User{}, &models.Product{}, &models.CartItem{}, &models.Order{}, &models.OrderItem{}); err != nil {
		return fmt.Errorf("migrate db: %w", err)
	}

	RedisClient = redis.NewClient(&redis.Options{
		Addr: cfg.RedisAddr,
	})

	seedDemoData()
	return nil
}

func seedDemoData() {
	var count int64
	DB.Model(&models.Product{}).Count(&count)
	if count > 0 {
		return
	}

	products := []models.Product{
        {Name: "SmartShop Hoodie", Description: "Premium cotton hoodie for your store. Comfortable and stylish.", Price: 3999, Category: "Apparel", Stock: 42, ImageURL: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400"},
        {Name: "Wireless Earbuds", Description: "High quality audio with long battery life and noise cancellation.", Price: 7999, Category: "Electronics", Stock: 65, ImageURL: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400"},
        {Name: "Travel Backpack", Description: "Durable backpack for everyday commuting with multiple compartments.", Price: 5599, Category: "Accessories", Stock: 29, ImageURL: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400"},
        {Name: "Smart Watch", Description: "Fitness tracking smartwatch with heart rate monitor.", Price: 12999, Category: "Electronics", Stock: 18, ImageURL: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400"},
        {Name: "Coffee Mug", Description: "Insulated coffee mug that keeps drinks hot for hours.", Price: 1499, Category: "Kitchen", Stock: 120, ImageURL: "https://images.unsplash.com/photo-1514228742587-6b1558fcf93a?w=400"},
        {Name: "Running Shoes", Description: "Lightweight running shoes with excellent cushioning.", Price: 8999, Category: "Sports", Stock: 35, ImageURL: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400"},
        {Name: "Laptop Stand", Description: "Adjustable laptop stand for better ergonomics.", Price: 2999, Category: "Accessories", Stock: 67, ImageURL: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400"},
        {Name: "Wireless Mouse", Description: "Ergonomic wireless mouse with long battery life.", Price: 2499, Category: "Electronics", Stock: 89, ImageURL: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=400"},
        {Name: "Mechanical Keyboard", Description: "RGB mechanical gaming keyboard with tactile switches.", Price: 10999, Category: "Electronics", Stock: 45, ImageURL: "https://images.unsplash.com/photo-1595225476474-87563907a212?w=400"},
        {Name: "Noise Cancelling Headphones", Description: "Over-ear headphones with active noise cancellation.", Price: 19999, Category: "Electronics", Stock: 25, ImageURL: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400"},
        {Name: "Desk Planter", Description: "Modern geometric desk planter for small succulents.", Price: 1899, Category: "Home", Stock: 150, ImageURL: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=400"},
        {Name: "Yoga Mat", Description: "Eco-friendly non-slip yoga mat with alignment lines.", Price: 3499, Category: "Sports", Stock: 80, ImageURL: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400"},
    }
    if err := DB.Create(&products).Error; err != nil {
        log.Println("seed products failed:", err)
    }

    // Seed admin user
    hash, err := bcrypt.GenerateFromPassword([]byte("admin123"), bcrypt.DefaultCost)
    if err != nil {
        log.Println("failed to hash admin password:", err)
        return
    }
    admin := &models.User{Name: "Admin", Email: "admin@smartshop.com", PasswordHash: string(hash), Role: "admin"}
    if err := DB.Create(admin).Error; err != nil {
        log.Println("seed admin failed:", err)
    }

    log.Println("Demo data seeded successfully")
}