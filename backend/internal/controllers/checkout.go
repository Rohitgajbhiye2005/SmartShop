package controllers

import (
	"github.com/gofiber/fiber/v2"
	"github.com/smartshop/backend/internal/services"
)

func CreateCheckoutSession(c *fiber.Ctx) error {
	userID := c.Locals("user_id").(uint)
	var payload struct {
		SuccessURL string `json:"success_url"`
		CancelURL  string `json:"cancel_url"`
	}
	if err := c.BodyParser(&payload); err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{"error": "invalid request"})
	}
	session, err := services.CreateCheckoutSession(userID, payload.SuccessURL, payload.CancelURL)
	if err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{"error": err.Error()})
	}
	return c.JSON(session)
}

func HandleStripeWebhook(c *fiber.Ctx) error {
	err := services.ProcessStripeWebhook(c)
	if err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{"error": err.Error()})
	}
	return c.SendStatus(fiber.StatusOK)
}
