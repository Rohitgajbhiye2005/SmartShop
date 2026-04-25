package routes

import (
	"github.com/gofiber/fiber/v2"
	"github.com/gofiber/fiber/v2/middleware/cors"
	"github.com/gofiber/fiber/v2/middleware/logger"
	"github.com/smartshop/backend/internal/config"
	"github.com/smartshop/backend/internal/controllers"
	"github.com/smartshop/backend/internal/middleware"
	"github.com/smartshop/backend/internal/services"
)

func Setup(cfg *config.Config) (*fiber.App, error) {
	if err := services.Initialize(cfg); err != nil {
		return nil, err
	}
	services.JWTSecret = cfg.JWTSecret
	services.StripeSecretKey = cfg.StripeSecretKey
	services.StripeWebhookSecret = cfg.StripeWebhookSecret
	services.ConfigureStripe()

	app := fiber.New()
	app.Use(cors.New(cors.Config{
		AllowOrigins:     "http://localhost:3000",
		AllowHeaders:     "Origin, Content-Type, Accept, Authorization",
		AllowMethods:     "GET, POST, PUT, DELETE, OPTIONS",
		AllowCredentials: true,
	}))
	app.Use(logger.New())

	api := app.Group("/api")

	auth := api.Group("/auth")
	auth.Post("/register", controllers.Register)
	auth.Post("/login", controllers.Login)
	auth.Get("/me", middleware.Protected(), controllers.Me)

	products := api.Group("/products")
	products.Get("/", controllers.ListProducts)
	products.Get("/:id", controllers.GetProduct)
	products.Get("/search", controllers.SearchProducts)
	products.Post("/", middleware.Protected(), middleware.RequireShopOwner(), controllers.CreateProduct)

	owner := api.Group("/owner", middleware.Protected(), middleware.RequireShopOwner())
	owner.Get("/products", controllers.GetMyProducts)

	cart := api.Group("/cart", middleware.Protected())
	cart.Get("/", controllers.GetCart)
	cart.Post("/", controllers.AddToCart)
	cart.Put("/:id", controllers.UpdateCartItem)
	cart.Delete("/:id", controllers.RemoveCartItem)

	orders := api.Group("/orders", middleware.Protected())
	orders.Get("/", controllers.ListOrders)
	orders.Get("/:id", controllers.GetOrder)

	api.Post("/checkout", middleware.Protected(), controllers.CreateCheckoutSession)
	api.Post("/stripe/webhook", controllers.HandleStripeWebhook)

	admin := api.Group("/admin", middleware.Protected(), middleware.RequireAdmin())
	admin.Get("/analytics", controllers.AdminAnalytics)
	admin.Get("/products", controllers.AdminListProducts)

	return app, nil
}
