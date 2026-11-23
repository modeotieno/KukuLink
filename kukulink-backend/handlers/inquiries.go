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

type InquiryHandler struct {
	Store *storage.Store
}

func NewInquiryHandler(s *storage.Store) *InquiryHandler {
	return &InquiryHandler{Store: s}
}

// CreateInquiry submits a buyer order or inquiry for a marketplace item
func (h *InquiryHandler) CreateInquiry(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		RespondError(w, http.StatusMethodNotAllowed, "Method not allowed")
		return
	}

	var inq models.Inquiry
	if err := json.NewDecoder(r.Body).Decode(&inq); err != nil {
		RespondError(w, http.StatusBadRequest, "Invalid JSON payload")
		return
	}

	inq.BuyerPhone = strings.TrimSpace(inq.BuyerPhone)
	inq.BuyerName = strings.TrimSpace(inq.BuyerName)

	if inq.ProductID == "" || inq.BuyerPhone == "" {
		RespondError(w, http.StatusBadRequest, "Product ID and buyer contact phone are required")
		return
	}

	// Verify product exists to attach title
	if prod, found := h.Store.GetProductByID(inq.ProductID); found {
		inq.ProductTitle = prod.Title
	}

	if inq.Quantity <= 0 {
		inq.Quantity = 1
	}

	inq.ID = fmt.Sprintf("inq_%d", time.Now().UnixNano())
	inq.Status = "pending"
	inq.CreatedAt = time.Now()

	h.Store.CreateInquiry(&inq)
	RespondCreated(w, "Order inquiry received. The supplier will contact you promptly.", inq)
}

// GetInquiries lists all inquiries
func (h *InquiryHandler) GetInquiries(w http.ResponseWriter, r *http.Request) {
	inquiries := h.Store.GetInquiries()
	RespondSuccess(w, "Inquiries retrieved", inquiries)
}

