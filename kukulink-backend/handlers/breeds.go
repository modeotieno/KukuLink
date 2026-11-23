package handlers

import (
	"net/http"
	"strings"

	"github.com/modeotieno/kukulink-backend/storage"
)

type BreedHandler struct {
	Store *storage.Store
}

func NewBreedHandler(s *storage.Store) *BreedHandler {
	return &BreedHandler{Store: s}
}

// GetCategories returns high-level poultry classes
func (h *BreedHandler) GetCategories(w http.ResponseWriter, r *http.Request) {
	categories := h.Store.GetCategories()
	RespondSuccess(w, "Poultry categories retrieved", categories)
}

// GetBreeds returns list of detailed breed profiles with optional category/search filters
func (h *BreedHandler) GetBreeds(w http.ResponseWriter, r *http.Request) {
	category := r.URL.Query().Get("category")
	search := r.URL.Query().Get("search")

	breeds := h.Store.GetBreeds(category, search)
	RespondSuccess(w, "Poultry breeds retrieved", breeds)
}

// GetBreedByID returns a specific breed by ID
func (h *BreedHandler) GetBreedByID(w http.ResponseWriter, r *http.Request) {
	// Extract ID from path: /api/breeds/{id}
	path := strings.TrimPrefix(r.URL.Path, "/api/breeds/")
	id := strings.TrimSpace(path)

	if id == "" {
		RespondError(w, http.StatusBadRequest, "Breed ID is required")
		return
	}

	breed, found := h.Store.GetBreedByID(id)
	if !found {
		RespondError(w, http.StatusNotFound, "Breed not found")
		return
	}

	RespondSuccess(w, "Breed retrieved", breed)
}

