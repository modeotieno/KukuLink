package handlers

import (
	"encoding/json"
	"fmt"
	"net/http"
	"strconv"
	"strings"

	"github.com/modeotieno/kukulink-backend/middleware"
	"github.com/modeotieno/kukulink-backend/models"
	"github.com/modeotieno/kukulink-backend/services"
	"github.com/modeotieno/kukulink-backend/storage"
)

type PaymentHandler struct {
	Store   *storage.Store
	Gateway services.PaymentGateway
}

func NewPaymentHandler(s *storage.Store, gateway services.PaymentGateway) *PaymentHandler {
	return &PaymentHandler{Store: s, Gateway: gateway}
}

type stkCallbackDetails struct {
	MerchantRequestID string `json:"MerchantRequestID"`
	CheckoutRequestID string `json:"CheckoutRequestID"`
	ResultCode        int    `json:"ResultCode"`
	ResultDesc        string `json:"ResultDesc"`
	CallbackMetadata  struct {
		Item []struct {
			Name  string      `json:"Name"`
			Value interface{} `json:"Value"`
		} `json:"Item"`
	} `json:"CallbackMetadata"`
}

type mpesaCallback struct {
	Body struct {
		STKCallback stkCallbackDetails `json:"stkCallback"`
	} `json:"Body"`
}

// Callback receives the Daraja STK Push result and activates paid registrations.
func (h *PaymentHandler) Callback(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		RespondError(w, http.StatusMethodNotAllowed, "Method not allowed")
		return
	}

	var payload mpesaCallback
	if err := json.NewDecoder(r.Body).Decode(&payload); err != nil {
		RespondError(w, http.StatusBadRequest, "Invalid callback payload")
		return
	}

	stk := payload.Body.STKCallback
	if stk.CheckoutRequestID == "" {
		RespondError(w, http.StatusBadRequest, "Missing checkout request ID")
		return
	}

	resultCode := strconv.Itoa(stk.ResultCode)
	if stk.ResultCode == 0 {
		amount := callbackAmount(stk)
		receipt := callbackString(stk, "MpesaReceiptNumber")
		payment, finalized := h.Store.CompletePayment(stk.CheckoutRequestID, receipt, resultCode, stk.ResultDesc, amount)
		if payment == nil {
			RespondError(w, http.StatusNotFound, "Unknown payment")
			return
		}
		if finalized {
			RespondSuccess(w, "Payment confirmed and account activated", payment)
			return
		}
		RespondSuccess(w, "Payment already processed", payment)
		return
	}

	payment := h.Store.FailPayment(stk.CheckoutRequestID, resultCode, stk.ResultDesc)
	if payment == nil {
		RespondError(w, http.StatusNotFound, "Unknown payment")
		return
	}
	RespondSuccess(w, "Payment failure recorded", payment)
}

// Status lets the registration page poll until M-Pesa confirms the payment.
func (h *PaymentHandler) Status(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodGet {
		RespondError(w, http.StatusMethodNotAllowed, "Method not allowed")
		return
	}

	reference := strings.TrimSpace(r.URL.Query().Get("reference"))
	if reference == "" {
		RespondError(w, http.StatusBadRequest, "Payment reference is required")
		return
	}

	payment, found := h.Store.GetPaymentByReference(reference)
	if !found {
		RespondError(w, http.StatusNotFound, "Payment not found")
		return
	}

	data := models.PaymentStatusResponse{
		Reference:          payment.Reference,
		Status:             payment.Status,
		Amount:             payment.Amount,
		Currency:           payment.Currency,
		MpesaReceiptNumber: payment.MpesaReceiptNumber,
		ResultDesc:         payment.ResultDesc,
	}

	if payment.Status == models.PaymentStatusCompleted {
		user, ok := h.Store.GetUserByID(payment.UserID)
		if ok {
			token, err := middleware.GenerateToken(user)
			if err != nil {
				RespondError(w, http.StatusInternalServerError, "Failed to issue access token")
				return
			}
			data.Token = token
			data.User = user
		}
	}

	RespondSuccess(w, "Payment status retrieved", data)
}

// Retry resends the M-Pesa prompt for an account still awaiting payment.
func (h *PaymentHandler) Retry(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		RespondError(w, http.StatusMethodNotAllowed, "Method not allowed")
		return
	}

	var req struct {
		Reference string `json:"reference"`
	}
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		RespondError(w, http.StatusBadRequest, "Invalid JSON payload")
		return
	}
	req.Reference = strings.TrimSpace(req.Reference)
	if req.Reference == "" {
		RespondError(w, http.StatusBadRequest, "Payment reference is required")
		return
	}

	payment, found := h.Store.GetPaymentByReference(req.Reference)
	if !found {
		RespondError(w, http.StatusNotFound, "Payment not found")
		return
	}
	if payment.Status == models.PaymentStatusCompleted {
		RespondSuccess(w, "Payment already completed", payment)
		return
	}

	result, err := h.Gateway.InitiateSTKPush(payment.Phone, payment.Amount, payment.Reference, "KukuLink registration fee")
	if err != nil {
		RespondError(w, http.StatusBadGateway, fmt.Sprintf("Could not resend the M-Pesa prompt: %v", err))
		return
	}

	h.Store.UpdatePaymentRequestIDs(payment.ID, result.MerchantRequestID, result.CheckoutRequestID)
	payment.Status = models.PaymentStatusPending
	payment.ResultDesc = ""
	RespondSuccess(w, "M-Pesa prompt resent. Check your phone.", payment)
}

func callbackAmount(stk stkCallbackDetails) float64 {
	for _, item := range stk.CallbackMetadata.Item {
		if item.Name != "Amount" {
			continue
		}
		switch value := item.Value.(type) {
		case float64:
			return value
		case string:
			parsed, _ := strconv.ParseFloat(value, 64)
			return parsed
		}
	}
	return 0
}

func callbackString(stk stkCallbackDetails, name string) string {
	for _, item := range stk.CallbackMetadata.Item {
		if item.Name == name {
			if value, ok := item.Value.(string); ok {
				return value
			}
		}
	}
	return ""
}
