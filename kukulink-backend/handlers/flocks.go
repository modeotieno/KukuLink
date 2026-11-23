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

type FlockHandler struct {
	Store *storage.Store
}

func NewFlockHandler(s *storage.Store) *FlockHandler {
	return &FlockHandler{Store: s}
}

// GetFlocks lists flocks owned by the authenticated farmer
func (h *FlockHandler) GetFlocks(w http.ResponseWriter, r *http.Request) {
	claims, _ := middleware.GetUserFromContext(r)
	userID := ""
	if claims != nil {
		userID = claims.UserID
	}

	flocks := h.Store.GetFlocksByUser(userID)
	RespondSuccess(w, "Flocks retrieved", flocks)
}

// CreateFlock registers a new poultry flock batch
func (h *FlockHandler) CreateFlock(w http.ResponseWriter, r *http.Request) {
	claims, _ := middleware.GetUserFromContext(r)

	var f models.Flock
	if err := json.NewDecoder(r.Body).Decode(&f); err != nil {
		RespondError(w, http.StatusBadRequest, "Invalid JSON payload")
		return
	}

	f.FlockName = strings.TrimSpace(f.FlockName)
	if f.FlockName == "" || f.InitialCount <= 0 {
		RespondError(w, http.StatusBadRequest, "Flock name and initial count are required")
		return
	}

	f.ID = fmt.Sprintf("flk_%d", time.Now().UnixNano())
	if claims != nil {
		f.UserID = claims.UserID
	}
	f.CurrentCount = f.InitialCount
	f.Status = "active"
	f.CreatedAt = time.Now()

	h.Store.CreateFlock(&f)
	RespondCreated(w, "Flock batch registered successfully", f)
}

// AddDailyLog records daily mortality, feed consumption, and egg output
func (h *FlockHandler) AddDailyLog(w http.ResponseWriter, r *http.Request) {
	// URL: /api/flocks/{id}/logs
	parts := strings.Split(strings.Trim(r.URL.Path, "/"), "/")
	if len(parts) < 3 {
		RespondError(w, http.StatusBadRequest, "Invalid flock URL")
		return
	}
	flockID := parts[2]

	var log models.DailyLog
	if err := json.NewDecoder(r.Body).Decode(&log); err != nil {
		RespondError(w, http.StatusBadRequest, "Invalid JSON payload")
		return
	}

	log.ID = fmt.Sprintf("log_%d", time.Now().UnixNano())
	log.FlockID = flockID
	if log.Date == "" {
		log.Date = time.Now().Format("2006-01-02")
	}
	log.CreatedAt = time.Now()

	h.Store.AddDailyLog(log)
	RespondCreated(w, "Daily production log recorded", log)
}

// GetDailyLogs fetches logs for a flock
func (h *FlockHandler) GetDailyLogs(w http.ResponseWriter, r *http.Request) {
	parts := strings.Split(strings.Trim(r.URL.Path, "/"), "/")
	if len(parts) < 3 {
		RespondError(w, http.StatusBadRequest, "Invalid flock URL")
		return
	}
	flockID := parts[2]

	logs := h.Store.GetDailyLogs(flockID)
	RespondSuccess(w, "Daily logs retrieved", logs)
}

