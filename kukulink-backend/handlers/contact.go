package handlers

import (
	"encoding/json"
	"fmt"
	"net/http"
	"strings"
	"time"

	"github.com/modeotieno/kukulink-backend/models"
	"github.com/modeotieno/kukulink-backend/storage"
)

type ContactHandler struct {
	Store *storage.Store
}

func NewContactHandler(s *storage.Store) *ContactHandler {
	return &ContactHandler{Store: s}
}

// CreateContact handles messages and emergency vet consultation forms
func (h *ContactHandler) CreateContact(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		RespondError(w, http.StatusMethodNotAllowed, "Method not allowed")
		return
	}

	var msg models.ContactMessage
	if err := json.NewDecoder(r.Body).Decode(&msg); err != nil {
		RespondError(w, http.StatusBadRequest, "Invalid JSON payload")
		return
	}

	msg.Name = strings.TrimSpace(msg.Name)
	msg.Phone = strings.TrimSpace(msg.Phone)
	msg.Message = strings.TrimSpace(msg.Message)

	if msg.Name == "" || (msg.Phone == "" && msg.Email == "") || msg.Message == "" {
		RespondError(w, http.StatusBadRequest, "Name, contact details (phone or email), and message are required")
		return
	}

	// Detect urgent vet keywords
	lowerMsg := strings.ToLower(msg.Message)
	if strings.Contains(lowerMsg, "urgent") || strings.Contains(lowerMsg, "mortality") || strings.Contains(lowerMsg, "outbreak") || strings.Contains(lowerMsg, "emergency") {
		msg.IsUrgent = true
	}

	msg.ID = fmt.Sprintf("cnt_%d", time.Now().UnixNano())
	msg.Status = "new"
	msg.CreatedAt = time.Now()

	h.Store.CreateContact(&msg)

	responseMsg := "Thank you. An agricultural extension officer will contact you shortly."
	if msg.IsUrgent {
		responseMsg = "Urgent vet consultation flagged. An avian health officer is being notified immediately."
	}

	RespondCreated(w, responseMsg, msg)
}

// GetContacts returns submitted contact queries
func (h *ContactHandler) GetContacts(w http.ResponseWriter, r *http.Request) {
	contacts := h.Store.GetContacts()
	RespondSuccess(w, "Contact messages retrieved", contacts)
}

