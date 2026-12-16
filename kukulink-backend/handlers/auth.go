package handlers

import (
	"encoding/json"
	"fmt"
	"net/http"
	"strings"
	"time"

	"github.com/modeotieno/kukulink-backend/middleware"
	"github.com/modeotieno/kukulink-backend/models"
	"github.com/modeotieno/kukulink-backend/services"
	"github.com/modeotieno/kukulink-backend/storage"
)

type AuthHandler struct {
	Store   *storage.Store
	Gateway services.PaymentGateway
}

func NewAuthHandler(s *storage.Store) *AuthHandler {
	return NewAuthHandlerWithGateway(s, services.NewMpesaGatewayFromEnv())
}

func NewAuthHandlerWithGateway(s *storage.Store, gateway services.PaymentGateway) *AuthHandler {
	return &AuthHandler{Store: s, Gateway: gateway}
}

// Register creates a new user account
func (h *AuthHandler) Register(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		RespondError(w, http.StatusMethodNotAllowed, "Method not allowed")
		return
	}

	var req models.RegisterRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		RespondError(w, http.StatusBadRequest, "Invalid JSON payload")
		return
	}

	req.Email = strings.TrimSpace(req.Email)
	req.Phone = strings.TrimSpace(req.Phone)
	req.FullName = strings.TrimSpace(req.FullName)

	if req.FullName == "" {
		RespondError(w, http.StatusBadRequest, "Full name is required")
		return
	}
	if req.Phone == "" {
		RespondError(w, http.StatusBadRequest, "Phone number is required for the KES 500 M-Pesa registration payment")
		return
	}
	if len(req.Password) < 6 {
		RespondError(w, http.StatusBadRequest, "Password must be at least 6 characters")
		return
	}

	role := strings.ToLower(req.Role)
	if role == "" {
		role = models.RoleFarmer
	}

	userID := fmt.Sprintf("usr_%d", time.Now().UnixNano())
	if h.Store.HasUserWithEmailOrPhone(req.Email, req.Phone) {
		RespondError(w, http.StatusConflict, "An account already uses that email or phone number")
		return
	}

	stk, err := h.Gateway.InitiateSTKPush(req.Phone, models.RegistrationFeeKES, userID, "KukuLink registration fee")
	if err != nil {
		RespondError(w, http.StatusBadGateway, fmt.Sprintf("Could not start the M-Pesa payment: %v", err))
		return
	}

	now := time.Now()
	user := &models.User{
		ID:           userID,
		FullName:     req.FullName,
		Email:        req.Email,
		Phone:        req.Phone,
		PasswordHash: middleware.HashPassword(req.Password),
		Role:         role,
		Region:       req.Region,
		BusinessName: req.BusinessName,
		FlockSize:    req.FlockSize,
		PoultryType:  req.PoultryType,
		Verified:     false,
		CreatedAt:    now,
		UpdatedAt:    now,
	}

	if err := h.Store.CreateUser(user); err != nil {
		RespondError(w, http.StatusConflict, err.Error())
		return
	}

	payment := &models.Payment{
		ID:                fmt.Sprintf("pay_%d", now.UnixNano()),
		Reference:         userID,
		UserID:            userID,
		Phone:             req.Phone,
		Amount:            models.RegistrationFeeKES,
		Currency:          "KES",
		Purpose:           "registration",
		Status:            models.PaymentStatusPending,
		MerchantRequestID: stk.MerchantRequestID,
		CheckoutRequestID: stk.CheckoutRequestID,
		CreatedAt:         now,
		UpdatedAt:         now,
	}

	if err := h.Store.CreatePayment(payment); err != nil {
		RespondError(w, http.StatusInternalServerError, err.Error())
		return
	}

	RespondCreated(w, "Registration received. Approve the KES 500 M-Pesa prompt on your phone to activate your account.", models.RegistrationResponse{
		User:    user,
		Payment: payment,
	})
}

// Login authenticates an existing user
func (h *AuthHandler) Login(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		RespondError(w, http.StatusMethodNotAllowed, "Method not allowed")
		return
	}

	var req models.LoginRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		RespondError(w, http.StatusBadRequest, "Invalid JSON payload")
		return
	}

	req.LoginIdentifier = strings.TrimSpace(req.LoginIdentifier)
	if req.LoginIdentifier == "" || req.Password == "" {
		RespondError(w, http.StatusBadRequest, "Identifier (email or phone) and password are required")
		return
	}

	user, found := h.Store.FindUserByIdentifier(req.LoginIdentifier)
	if !found {
		RespondError(w, http.StatusUnauthorized, "Invalid credentials")
		return
	}

	if !middleware.CheckPassword(user.PasswordHash, req.Password) {
		RespondError(w, http.StatusUnauthorized, "Invalid credentials")
		return
	}
	if !user.Verified {
		RespondError(w, http.StatusForbidden, "Account pending payment. Complete the KES 500 M-Pesa registration fee to activate it.")
		return
	}

	token, err := middleware.GenerateToken(user)
	if err != nil {
		RespondError(w, http.StatusInternalServerError, "Failed to issue access token")
		return
	}

	RespondSuccess(w, "Logged in successfully", models.AuthResponse{
		Token: token,
		User:  user,
	})
}

// GetProfile returns the authenticated user's profile
func (h *AuthHandler) GetProfile(w http.ResponseWriter, r *http.Request) {
	claims, ok := middleware.GetUserFromContext(r)
	if !ok {
		RespondError(w, http.StatusUnauthorized, "Unauthorized")
		return
	}

	user, found := h.Store.GetUserByID(claims.UserID)
	if !found {
		RespondError(w, http.StatusNotFound, "User not found")
		return
	}

	RespondSuccess(w, "Profile retrieved", user)
}
