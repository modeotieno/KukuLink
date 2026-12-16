package handlers

import (
	"net/http"
	"time"

	"github.com/modeotieno/kukulink-backend/storage"
)

var startTime = time.Now()

type HealthHandler struct {
	Store *storage.Store
}

func NewHealthHandler(s *storage.Store) *HealthHandler {
	return &HealthHandler{Store: s}
}

// HealthCheck provides uptime, status and database inventory
func (h *HealthHandler) HealthCheck(w http.ResponseWriter, r *http.Request) {
	stats := h.Store.GetStats()

	RespondSuccess(w, "KukuLink Backend API is operational", map[string]interface{}{
		"status":    "healthy",
		"service":   "kukulink-backend",
		"version":   "1.0.0",
		"uptime":    time.Since(startTime).String(),
		"timestamp": time.Now().UTC().Format(time.RFC3339),
		"inventory": stats,
	})
}

