package controllers

import (
	"github.com/gofiber/fiber/v2"
	"github.com/smartshop/backend/internal/models"
	"github.com/smartshop/backend/internal/services"
)

func Register(c *fiber.Ctx) error {
	var payload struct {
		Name     string `json:"name"`
		Email    string `json:"email"`
		Password string `json:"password"`
		Role     string `json:"role"`
	}

	if err := c.BodyParser(&payload); err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{"error": "invalid request"})
	}

	if payload.Email == "" || payload.Password == "" {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{"error": "email and password required"})
	}

	user, err := services.CreateUser(payload.Name, payload.Email, payload.Password, payload.Role)
	if err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{"error": err.Error()})
	}

	return c.Status(fiber.StatusCreated).JSON(user)
}

func Login(c *fiber.Ctx) error {
	var payload struct {
		Email    string `json:"email"`
		Password string `json:"password"`
		Role     string `json:"role"`
	}

	if err := c.BodyParser(&payload); err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{"error": "invalid request"})
	}

	token, err := services.AuthenticateUser(payload.Email, payload.Password)
	if err != nil {
		return c.Status(fiber.StatusUnauthorized).JSON(fiber.Map{"error": err.Error()})
	}

	// Fetch user details to return
	var user models.User
	services.DB.Where("email = ?", payload.Email).First(&user)

	if user.Role != payload.Role {
		return c.Status(fiber.StatusForbidden).JSON(fiber.Map{"error": "invalid credentials for this portal"})
	}

	return c.JSON(fiber.Map{"token": token, "user": user})
}

func Me(c *fiber.Ctx) error {
	userID := c.Locals("user_id").(uint)
	user, err := services.GetUserByID(userID)
	if err != nil {
		return c.Status(fiber.StatusNotFound).JSON(fiber.Map{"error": "user not found"})
	}
	return c.JSON(user)
}
