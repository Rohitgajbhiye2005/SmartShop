package controllers

import (
	"github.com/gofiber/fiber/v2"
	"github.com/smartshop/backend/internal/models"
	"github.com/smartshop/backend/internal/services"
)

func ListProducts(c *fiber.Ctx) error {
	products, err := services.ListProducts()
	if err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{"error": err.Error()})
	}
	return c.JSON(products)
}

func GetProduct(c *fiber.Ctx) error {
	id := c.Params("id")
	product, err := services.GetProductByID(id)
	if err != nil {
		return c.Status(fiber.StatusNotFound).JSON(fiber.Map{"error": "product not found"})
	}
	return c.JSON(product)
}

func SearchProducts(c *fiber.Ctx) error {
	query := c.Query("q")
	products, err := services.SearchProducts(query)
	if err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{"error": err.Error()})
	}
	return c.JSON(products)
}

func CreateProduct(c *fiber.Ctx) error {
	userID := c.Locals("user_id").(uint)
	var product models.Product

	if err := c.BodyParser(&product); err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{"error": "invalid request"})
	}

	product.ShopOwnerID = userID

	if err := services.CreateProduct(&product); err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{"error": err.Error()})
	}

	return c.Status(fiber.StatusCreated).JSON(product)
}

func GetMyProducts(c *fiber.Ctx) error {
	userID := c.Locals("user_id").(uint)
	products, err := services.GetProductsByOwner(userID)
	if err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{"error": err.Error()})
	}
	return c.JSON(products)
}
