package handlers

import (
	"encoding/json"
	"fmt"
	"net/http"
	"strconv"
	"strings"
	"time"

	"github.com/modeotieno/kukulink-backend/middleware"
	"github.com/modeotieno/kukulink-backend/models"
	"github.com/modeotieno/kukulink-backend/storage"
)

type ProductHandler struct {
	Store *storage.Store
}

func NewProductHandler(s *storage.Store) *ProductHandler {
	return &ProductHandler{Store: s}
}

// GetProducts handles searching and filtering marketplace items
func (h *ProductHandler) GetProducts(w http.ResponseWriter, r *http.Request) {
	category := r.URL.Query().Get("category")
	search := r.URL.Query().Get("search")
	location := r.URL.Query().Get("location")
	minPriceStr := r.URL.Query().Get("min_price")
	maxPriceStr := r.URL.Query().Get("max_price")

	var minPrice, maxPrice float64
	if minPriceStr != "" {
		minPrice, _ = strconv.ParseFloat(minPriceStr, 64)
	}
	if maxPriceStr != "" {
		maxPrice, _ = strconv.ParseFloat(maxPriceStr, 64)
	}

	products := h.Store.GetProducts(category, search, location, minPrice, maxPrice)
	RespondSuccess(w, "Marketplace products retrieved", products)
}

// GetProductByID retrieves a single product by ID
func (h *ProductHandler) GetProductByID(w http.ResponseWriter, r *http.Request) {
	path := strings.TrimPrefix(r.URL.Path, "/api/products/")
	id := strings.TrimSpace(path)

	product, found := h.Store.GetProductByID(id)
	if !found {
		RespondError(w, http.StatusNotFound, "Product not found")
		return
	}

	RespondSuccess(w, "Product retrieved", product)
}

// CreateProduct creates a new marketplace listing
func (h *ProductHandler) CreateProduct(w http.ResponseWriter, r *http.Request) {
	claims, _ := middleware.GetUserFromContext(r)

	var p models.Product
	if err := json.NewDecoder(r.Body).Decode(&p); err != nil {
		RespondError(w, http.StatusBadRequest, "Invalid JSON payload")
		return
	}

	p.Title = strings.TrimSpace(p.Title)
	if p.Title == "" || p.Price <= 0 {
		RespondError(w, http.StatusBadRequest, "Product title and valid price are required")
		return
	}

	p.ID = fmt.Sprintf("prod_%d", time.Now().UnixNano())
	if claims != nil {
		p.SellerID = claims.UserID
	}
	if p.Currency == "" {
		p.Currency = "KES"
	}
	if p.ContactPhone == "" && p.Phone != "" {
		p.ContactPhone = p.Phone
	}
	if p.Phone == "" && p.ContactPhone != "" {
		p.Phone = p.ContactPhone
	}
	p.Verified = true
	p.InStock = true
	p.CreatedAt = time.Now()
	p.UpdatedAt = time.Now()

	h.Store.CreateProduct(&p)
	RespondCreated(w, "Product listing created successfully", p)
}

// DeleteProduct removes a product listing
func (h *ProductHandler) DeleteProduct(w http.ResponseWriter, r *http.Request) {
	path := strings.TrimPrefix(r.URL.Path, "/api/products/")
	id := strings.TrimSpace(path)

	if !h.Store.DeleteProduct(id) {
		RespondError(w, http.StatusNotFound, "Product not found")
		return
	}

	RespondSuccess(w, "Product listing deleted successfully", nil)
}

