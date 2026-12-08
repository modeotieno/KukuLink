package main

import (
	"fmt"
	"log"
	"net/http"
	"os"
	"strings"

	"github.com/modeotieno/kukulink-backend/handlers"
	"github.com/modeotieno/kukulink-backend/middleware"
	"github.com/modeotieno/kukulink-backend/storage"
)

func main() {
	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}

	dataPath := os.Getenv("DATA_PATH")
	if dataPath == "" {
		dataPath = "data/kukulink_store.json"
	}

	// Initialize persistent storage with seed data
	store, err := storage.NewStore(dataPath)
	if err != nil {
		log.Fatalf("Failed to initialize storage: %v", err)
	}

	// Handlers
	authHandler := handlers.NewAuthHandler(store)
	breedHandler := handlers.NewBreedHandler(store)
	productHandler := handlers.NewProductHandler(store)
	inquiryHandler := handlers.NewInquiryHandler(store)
	connectHandler := handlers.NewConnectHandler(store)
	flockHandler := handlers.NewFlockHandler(store)
	contactHandler := handlers.NewContactHandler(store)
	healthHandler := handlers.NewHealthHandler(store)

	mux := http.NewServeMux()

	// System Health & Info
	mux.HandleFunc("GET /api/health", healthHandler.HealthCheck)

	// Auth Endpoints
	mux.HandleFunc("POST /api/auth/register", authHandler.Register)
	mux.HandleFunc("POST /api/auth/login", authHandler.Login)
	mux.HandleFunc("GET /api/auth/profile", middleware.AuthRequired(authHandler.GetProfile))

	// Connect Ecosystem: Directory (Customers, Sellers, Farmers, Producers, Vets) & Demand Board
	mux.HandleFunc("GET /api/directory", connectHandler.GetDirectory)
	mux.HandleFunc("GET /api/requests", connectHandler.GetBuyerRequests)
	mux.HandleFunc("POST /api/requests", connectHandler.CreateBuyerRequest)
	mux.HandleFunc("POST /api/connections", connectHandler.CreateConnection)
	mux.HandleFunc("GET /api/connections", connectHandler.GetConnections)

	// Breeds & Categories
	mux.HandleFunc("GET /api/categories", breedHandler.GetCategories)
	mux.HandleFunc("GET /api/breeds", breedHandler.GetBreeds)
	mux.HandleFunc("GET /api/breeds/{id}", breedHandler.GetBreedByID)

	// Marketplace Products
	mux.HandleFunc("GET /api/products", productHandler.GetProducts)
	mux.HandleFunc("GET /api/products/{id}", productHandler.GetProductByID)
	mux.HandleFunc("POST /api/products", middleware.OptionalAuth(productHandler.CreateProduct))
	mux.HandleFunc("DELETE /api/products/{id}", middleware.OptionalAuth(productHandler.DeleteProduct))

	// Inquiries & Orders
	mux.HandleFunc("POST /api/inquiries", inquiryHandler.CreateInquiry)
	mux.HandleFunc("GET /api/inquiries", inquiryHandler.GetInquiries)

	// Flocks & Daily Records
	mux.HandleFunc("GET /api/flocks", middleware.AuthRequired(flockHandler.GetFlocks))
	mux.HandleFunc("POST /api/flocks", middleware.AuthRequired(flockHandler.CreateFlock))
	mux.HandleFunc("POST /api/flocks/{id}/logs", middleware.AuthRequired(flockHandler.AddDailyLog))
	mux.HandleFunc("GET /api/flocks/{id}/logs", middleware.AuthRequired(flockHandler.GetDailyLogs))

	// Contact & Emergency Vet Inquiries
	mux.HandleFunc("POST /api/contact", contactHandler.CreateContact)
	mux.HandleFunc("GET /api/contact", middleware.AuthRequired(contactHandler.GetContacts))

	// Wrap router with CORS and basic request router fallback
	handler := middleware.CORS(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		// Log incoming request
		log.Printf("[%s] %s from %s", r.Method, r.URL.Path, r.RemoteAddr)

		// Support Go 1.22 exact path routing or prefix matching
		if strings.HasPrefix(r.URL.Path, "/api/breeds/") && r.Method == http.MethodGet {
			breedHandler.GetBreedByID(w, r)
			return
		}
		if strings.HasPrefix(r.URL.Path, "/api/products/") {
			if r.Method == http.MethodGet {
				productHandler.GetProductByID(w, r)
				return
			}
			if r.Method == http.MethodDelete {
				middleware.OptionalAuth(productHandler.DeleteProduct)(w, r)
				return
			}
		}
		if strings.HasPrefix(r.URL.Path, "/api/flocks/") && strings.HasSuffix(r.URL.Path, "/logs") {
			if r.Method == http.MethodPost {
				middleware.AuthRequired(flockHandler.AddDailyLog)(w, r)
				return
			}
			if r.Method == http.MethodGet {
				middleware.AuthRequired(flockHandler.GetDailyLogs)(w, r)
				return
			}
		}

		mux.ServeHTTP(w, r)
	}))

	serverAddr := fmt.Sprintf(":%s", port)
	log.Printf("==================================================")
	log.Printf(" 🐓 KukuLink Backend Service starting on port %s", port)
	log.Printf(" Local Health: http://localhost:%s/api/health", port)
	log.Printf("==================================================")

	if err := http.ListenAndServe(serverAddr, handler); err != nil {
		log.Fatalf("Server stopped: %v", err)
	}
}

