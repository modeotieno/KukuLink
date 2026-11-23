package handlers

import (
	"encoding/json"
	"net/http"

	"github.com/modeotieno/kukulink-backend/models"
)

func RespondJSON(w http.ResponseWriter, status int, payload interface{}) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(status)
	_ = json.NewEncoder(w).Encode(payload)
}

func RespondSuccess(w http.ResponseWriter, msg string, data interface{}) {
	RespondJSON(w, http.StatusOK, models.APIResponse{
		Success: true,
		Message: msg,
		Data:    data,
	})
}

func RespondCreated(w http.ResponseWriter, msg string, data interface{}) {
	RespondJSON(w, http.StatusCreated, models.APIResponse{
		Success: true,
		Message: msg,
		Data:    data,
	})
}

func RespondError(w http.ResponseWriter, status int, msg string) {
	RespondJSON(w, status, models.APIResponse{
		Success: false,
		Error:   msg,
	})
}

