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

type ConnectHandler struct {
	Store *storage.Store
}

func NewConnectHandler(s *storage.Store) *ConnectHandler {
	return &ConnectHandler{Store: s}
}

// GetDirectory lists verified farmers, sellers, hatcheries, vet doctors, and buyers
func (h *ConnectHandler) GetDirectory(w http.ResponseWriter, r *http.Request) {
	role := r.URL.Query().Get("role")
	location := r.URL.Query().Get("location")
	search := r.URL.Query().Get("search")

	members := h.Store.GetDirectory(role, location, search)
	RespondSuccess(w, "Directory members retrieved", members)
}

// GetBuyerRequests returns active "Looking to Buy / Looking for Producer" posts
func (h *ConnectHandler) GetBuyerRequests(w http.ResponseWriter, r *http.Request) {
	lookingFor := r.URL.Query().Get("lookingFor")
	location := r.URL.Query().Get("location")
	search := r.URL.Query().Get("search")

	requests := h.Store.GetBuyerRequests(lookingFor, location, search)
	RespondSuccess(w, "Buyer and farmer requests retrieved", requests)
}

// CreateBuyerRequest publishes a new demand post from a customer or farmer
func (h *ConnectHandler) CreateBuyerRequest(w http.ResponseWriter, r *http.Request) {
	var req models.BuyerRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		RespondError(w, http.StatusBadRequest, "Invalid JSON payload")
		return
	}

	req.RequesterName = strings.TrimSpace(req.RequesterName)
	req.RequesterPhone = strings.TrimSpace(req.RequesterPhone)
	req.Title = strings.TrimSpace(req.Title)

	if req.RequesterName == "" || req.RequesterPhone == "" || req.Title == "" {
		RespondError(w, http.StatusBadRequest, "Name, phone number, and request title are required")
		return
	}

	if req.RequesterRole == "" {
		req.RequesterRole = "customer"
	}
	if req.LookingFor == "" {
		req.LookingFor = "eggs"
	}
	if req.Location == "" {
		req.Location = "Kisumu Central"
	}

	req.ID = fmt.Sprintf("req_%d", time.Now().UnixNano())
	req.Status = "open"
	req.CreatedAt = time.Now()

	h.Store.CreateBuyerRequest(&req)
	RespondCreated(w, "Demand request posted. Local farmers and sellers can now connect with you.", req)
}

// CreateConnection creates a direct link between customer <-> seller <-> farmer <-> vet
func (h *ConnectHandler) CreateConnection(w http.ResponseWriter, r *http.Request) {
	var conn models.ConnectionMessage
	if err := json.NewDecoder(r.Body).Decode(&conn); err != nil {
		RespondError(w, http.StatusBadRequest, "Invalid JSON payload")
		return
	}

	conn.SenderName = strings.TrimSpace(conn.SenderName)
	conn.SenderPhone = strings.TrimSpace(conn.SenderPhone)
	conn.OfferDetails = strings.TrimSpace(conn.OfferDetails)

	if conn.SenderName == "" || conn.SenderPhone == "" || conn.OfferDetails == "" {
		RespondError(w, http.StatusBadRequest, "Your name, phone number, and message are required")
		return
	}

	if conn.TargetType == "" {
		conn.TargetType = "member"
	}
	if conn.SenderRole == "" {
		conn.SenderRole = "customer"
	}

	conn.ID = fmt.Sprintf("conn_%d", time.Now().UnixNano())
	conn.Status = "sent"
	conn.CreatedAt = time.Now()

	h.Store.CreateConnection(&conn)
	RespondCreated(w, "Direct connection request sent successfully!", conn)
}

// GetConnections lists connection messages
func (h *ConnectHandler) GetConnections(w http.ResponseWriter, r *http.Request) {
	connections := h.Store.GetConnections()
	RespondSuccess(w, "Connections retrieved", connections)
}

