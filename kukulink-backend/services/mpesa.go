package services

import (
	"bytes"
	"encoding/base64"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"os"
	"strconv"
	"strings"
	"time"
)

// STKPushResult identifies an accepted M-Pesa STK Push request.
type STKPushResult struct {
	MerchantRequestID string
	CheckoutRequestID string
}

// PaymentGateway abstracts the payment provider so handlers can be tested without live credentials.
type PaymentGateway interface {
	InitiateSTKPush(phone string, amount float64, reference, description string) (STKPushResult, error)
}

// MpesaGateway calls the Safaricom Daraja STK Push API.
type MpesaGateway struct {
	ConsumerKey    string
	ConsumerSecret string
	Shortcode      string
	Passkey        string
	CallbackURL    string
	BaseURL        string
	Client         *http.Client
}

// NewMpesaGatewayFromEnv builds a gateway from MPESA_* environment variables.
func NewMpesaGatewayFromEnv() *MpesaGateway {
	baseURL := "https://sandbox.safaricom.co.ke"
	if env := strings.ToLower(os.Getenv("MPESA_ENV")); env == "production" || env == "prod" {
		baseURL = "https://api.safaricom.co.ke"
	}

	return &MpesaGateway{
		ConsumerKey:    os.Getenv("MPESA_CONSUMER_KEY"),
		ConsumerSecret: os.Getenv("MPESA_CONSUMER_SECRET"),
		Shortcode:      os.Getenv("MPESA_SHORTCODE"),
		Passkey:        os.Getenv("MPESA_PASSKEY"),
		CallbackURL:    os.Getenv("MPESA_CALLBACK_URL"),
		BaseURL:        baseURL,
		Client:         &http.Client{Timeout: 20 * time.Second},
	}
}

// Configured reports whether all required Daraja credentials are present.
func (g *MpesaGateway) Configured() bool {
	return g.ConsumerKey != "" && g.ConsumerSecret != "" && g.Shortcode != "" && g.Passkey != "" && g.CallbackURL != ""
}

// NormalizePhone converts common Kenyan phone formats to the 254XXXXXXXXX format Daraja expects.
func NormalizePhone(phone string) string {
	var digits strings.Builder
	for _, r := range phone {
		if r >= '0' && r <= '9' {
			digits.WriteRune(r)
		}
	}
	value := digits.String()

	switch {
	case len(value) == 10 && strings.HasPrefix(value, "0"):
		return "254" + value[1:]
	case len(value) == 9 && strings.HasPrefix(value, "7"):
		return "254" + value
	case len(value) == 12 && strings.HasPrefix(value, "254"):
		return value
	default:
		return value
	}
}

// InitiateSTKPush sends a payment prompt to the customer's M-Pesa phone.
func (g *MpesaGateway) InitiateSTKPush(phone string, amount float64, reference, description string) (STKPushResult, error) {
	if !g.Configured() {
		return STKPushResult{}, fmt.Errorf("M-Pesa is not configured: set MPESA_CONSUMER_KEY, MPESA_CONSUMER_SECRET, MPESA_SHORTCODE, MPESA_PASSKEY and MPESA_CALLBACK_URL")
	}

	normalizedPhone := NormalizePhone(phone)
	if len(normalizedPhone) != 12 {
		return STKPushResult{}, fmt.Errorf("invalid M-Pesa phone number: %s", phone)
	}

	token, err := g.accessToken()
	if err != nil {
		return STKPushResult{}, err
	}

	timestamp := time.Now().Format("20060102150405")
	password := base64.StdEncoding.EncodeToString([]byte(g.Shortcode + g.Passkey + timestamp))

	payload := map[string]string{
		"BusinessShortCode": g.Shortcode,
		"Password":          password,
		"Timestamp":         timestamp,
		"TransactionType":   "CustomerPayBillOnline",
		"Amount":            strconv.FormatInt(int64(amount), 10),
		"PartyA":            normalizedPhone,
		"PartyB":            g.Shortcode,
		"PhoneNumber":       normalizedPhone,
		"CallBackURL":       g.CallbackURL,
		"AccountReference":  reference,
		"TransactionDesc":   description,
	}

	body, err := json.Marshal(payload)
	if err != nil {
		return STKPushResult{}, fmt.Errorf("failed to encode STK Push request: %w", err)
	}

	req, err := http.NewRequest(http.MethodPost, g.BaseURL+"/mpesa/stkpush/v1/processrequest", bytes.NewReader(body))
	if err != nil {
		return STKPushResult{}, err
	}
	req.Header.Set("Authorization", "Bearer "+token)
	req.Header.Set("Content-Type", "application/json")

	resp, err := g.Client.Do(req)
	if err != nil {
		return STKPushResult{}, fmt.Errorf("M-Pesa STK Push request failed: %w", err)
	}
	defer resp.Body.Close()

	raw, err := io.ReadAll(io.LimitReader(resp.Body, 1<<20))
	if err != nil {
		return STKPushResult{}, err
	}

	var result struct {
		MerchantRequestID   string `json:"MerchantRequestID"`
		CheckoutRequestID   string `json:"CheckoutRequestID"`
		ResponseCode        string `json:"ResponseCode"`
		ResponseDescription string `json:"ResponseDescription"`
		CustomerMessage     string `json:"CustomerMessage"`
		ErrorCode           string `json:"errorCode"`
		ErrorMessage        string `json:"errorMessage"`
	}
	if err := json.Unmarshal(raw, &result); err != nil {
		return STKPushResult{}, fmt.Errorf("invalid M-Pesa response: %w", err)
	}

	if result.ResponseCode != "0" {
		message := result.ResponseDescription
		if message == "" {
			message = result.ErrorMessage
		}
		if message == "" {
			message = "M-Pesa rejected the payment request"
		}
		return STKPushResult{}, fmt.Errorf("%s", message)
	}

	return STKPushResult{
		MerchantRequestID: result.MerchantRequestID,
		CheckoutRequestID: result.CheckoutRequestID,
	}, nil
}

func (g *MpesaGateway) accessToken() (string, error) {
	req, err := http.NewRequest(http.MethodGet, g.BaseURL+"/oauth/v1/generate?grant_type=client_credentials", nil)
	if err != nil {
		return "", err
	}
	req.SetBasicAuth(g.ConsumerKey, g.ConsumerSecret)

	resp, err := g.Client.Do(req)
	if err != nil {
		return "", fmt.Errorf("M-Pesa authentication failed: %w", err)
	}
	defer resp.Body.Close()

	raw, err := io.ReadAll(io.LimitReader(resp.Body, 1<<20))
	if err != nil {
		return "", err
	}

	var result struct {
		AccessToken string `json:"access_token"`
		ErrorCode   string `json:"errorCode"`
		ErrorDesc   string `json:"errorMessage"`
	}
	if err := json.Unmarshal(raw, &result); err != nil {
		return "", fmt.Errorf("invalid M-Pesa authentication response: %w", err)
	}
	if result.AccessToken == "" {
		return "", fmt.Errorf("M-Pesa authentication failed: %s", result.ErrorDesc)
	}

	return result.AccessToken, nil
}
