package services

import (
	"errors"

	"github.com/gofiber/fiber/v2"
	stripe "github.com/stripe/stripe-go/v74"
	"github.com/stripe/stripe-go/v74/checkout/session"
	"github.com/stripe/stripe-go/v74/webhook"
)

func CreateCheckoutSession(userID uint, successURL, cancelURL string) (map[string]interface{}, error) {
	if successURL == "" || cancelURL == "" {
		return nil, errors.New("success_url and cancel_url are required")
	}

	if StripeSecretKey == "sk_test_replace_me" {
		// Mock success for test environments
		return map[string]interface{}{"url": successURL}, nil
	}

	params := &stripe.CheckoutSessionParams{
		PaymentMethodTypes: stripe.StringSlice([]string{"card"}),
		Mode:               stripe.String(string(stripe.CheckoutSessionModePayment)),
		SuccessURL:         stripe.String(successURL),
		CancelURL:          stripe.String(cancelURL),
		LineItems: []*stripe.CheckoutSessionLineItemParams{{
			PriceData: &stripe.CheckoutSessionLineItemPriceDataParams{
				Currency: stripe.String("usd"),
				ProductData: &stripe.CheckoutSessionLineItemPriceDataProductDataParams{
					Name: stripe.String("SmartShop Order"),
				},
				UnitAmount: stripe.Int64(1000),
			},
			Quantity: stripe.Int64(1),
		}},
	}

	sess, err := session.New(params)
	if err != nil {
		return nil, err
	}
	return map[string]interface{}{"url": sess.URL}, nil
}

func ProcessStripeWebhook(c *fiber.Ctx) error {
	payload := c.Body()
	sigHeader := c.Get("Stripe-Signature")
	event, err := webhook.ConstructEvent(payload, sigHeader, StripeWebhookSecret)
	if err != nil {
		return err
	}

	switch event.Type {
	case "checkout.session.completed":
		// TODO: update order status based on metadata
	}
	return nil
}
