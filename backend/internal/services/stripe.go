package services

import (
	"github.com/stripe/stripe-go/v74"
)

var StripeSecretKey string
var StripeWebhookSecret string

func ConfigureStripe() {
	stripe.Key = StripeSecretKey
}
