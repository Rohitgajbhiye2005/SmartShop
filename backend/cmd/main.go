package main

import (
	"log"

	"github.com/smartshop/backend/internal/config"
	"github.com/smartshop/backend/internal/routes"
)

func main() {
	cfg, err := config.Load()
	if err != nil {
		log.Fatalf("failed to load config: %v", err)
	}

	app, err := routes.Setup(cfg)
	if err != nil {
		log.Fatalf("failed to initialize routes: %v", err)
	}

	log.Println("starting backend on :8080")
	if err := app.Listen(":8080"); err != nil {
		log.Fatalf("failed to start server: %v", err)
	}
}
