package handlers

import (
	"encoding/json"
	"fmt"
	"net/http"
	"strings"
	"time"

	"github.com/modeotieno/kukulink-backend/middleware"
	"github.com/modeotieno/kukulink-backend/models"
	"github.com/modeotieno/kukulink-backend/storage"
)

type AuthHandler struct {
	Store *storage.Store
}

func NewAuthHandler(s *storage.Store) *AuthHandler {
	return &AuthHandler{Store: s}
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
	if req.Email == "" && req.Phone == "" {
		RespondError(w, http.StatusBadRequest, "Either email or phone number is required")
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

	hashedPassword := middleware.HashPassword(req.Password)

	userID := fmt.Sprintf("usr_%d", time.Now().UnixNano())
	user := &models.User{
		ID:           userID,
		FullName:     req.FullName,
		Email:        req.Email,
		Phone:        req.Phone,
		PasswordHash: hashedPassword,
		Role:         role,
		Region:       req.Region,
		BusinessName: req.BusinessName,
		FlockSize:    req.FlockSize,
		PoultryType:  req.PoultryType,
		CreatedAt:    time.Now(),
		UpdatedAt:    time.Now(),
	}

	if err := h.Store.CreateUser(user); err != nil {
		RespondError(w, http.StatusConflict, err.Error())
		return
	}

	token, err := middleware.GenerateToken(user)
	if err != nil {
		RespondError(w, http.StatusInternalServerError, "Failed to issue access token")
		return
	}

	RespondCreated(w, "Account registered successfully", models.AuthResponse{
		Token: token,
		User:  user,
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
