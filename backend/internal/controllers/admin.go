package controllers

import (
	"github.com/gofiber/fiber/v2"
	"github.com/smartshop/backend/internal/services"
)

func AdminAnalytics(c *fiber.Ctx) error {
	stats, err := services.GetAdminAnalytics()
	if err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{"error": err.Error()})
	}
	return c.JSON(stats)
}

func AdminListProducts(c *fiber.Ctx) error {
	products, err := services.ListProducts()
	if err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{"error": err.Error()})
	}
	return c.JSON(products)
}
