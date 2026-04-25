package config

import (
	"errors"
	"os"

	"github.com/joho/godotenv"
)

// Config stores application settings.
type Config struct {
	DatabaseURL         string
	RedisAddr           string
	JWTSecret           string
	StripeSecretKey     string
	StripeWebhookSecret string
	AppEnv              string
}

func Load() (*Config, error) {
	_ = godotenv.Load()

	cfg := &Config{
		DatabaseURL:         os.Getenv("DATABASE_URL"),
		RedisAddr:           os.Getenv("REDIS_ADDR"),
		JWTSecret:           os.Getenv("JWT_SECRET"),
		StripeSecretKey:     os.Getenv("STRIPE_SECRET_KEY"),
		StripeWebhookSecret: os.Getenv("STRIPE_WEBHOOK_SECRET"),
		AppEnv:              os.Getenv("APP_ENV"),
	}

	if cfg.DatabaseURL == "" || cfg.RedisAddr == "" || cfg.JWTSecret == "" {
		return nil, errors.New("missing required environment variables")
	}

	return cfg, nil
}
