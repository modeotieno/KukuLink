package main

import (
	"bytes"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"os"
	"testing"

	"github.com/modeotieno/kukulink-backend/handlers"
	"github.com/modeotieno/kukulink-backend/models"
	"github.com/modeotieno/kukulink-backend/services"
	"github.com/modeotieno/kukulink-backend/storage"
)

type fakePaymentGateway struct {
	checkoutID string
}

func (f *fakePaymentGateway) InitiateSTKPush(phone string, amount float64, reference, description string) (services.STKPushResult, error) {
	f.checkoutID = "checkout_" + reference
	return services.STKPushResult{
		MerchantRequestID: "merchant_" + reference,
		CheckoutRequestID: f.checkoutID,
	}, nil
}

func setupTestStore(t *testing.T) (*storage.Store, func()) {
	tmpFile := "test_store.json"
	store, err := storage.NewStore(tmpFile)
	if err != nil {
		t.Fatalf("Failed to initialize test store: %v", err)
	}

	cleanup := func() {
		_ = os.Remove(tmpFile)
	}
	return store, cleanup
}

func TestHealthCheck(t *testing.T) {
	store, cleanup := setupTestStore(t)
	defer cleanup()

	h := handlers.NewHealthHandler(store)
	req := httptest.NewRequest(http.MethodGet, "/api/health", nil)
	w := httptest.NewRecorder()

	h.HealthCheck(w, req)

	if w.Code != http.StatusOK {
		t.Errorf("Expected status 200, got %d", w.Code)
	}

	var res models.APIResponse
	if err := json.Unmarshal(w.Body.Bytes(), &res); err != nil {
		t.Fatalf("Failed to decode response: %v", err)
	}

	if !res.Success {
		t.Errorf("Expected success true, got false")
	}
}

func TestBreedsAndCategories(t *testing.T) {
	store, cleanup := setupTestStore(t)
	defer cleanup()

	bh := handlers.NewBreedHandler(store)

	// Categories
	req := httptest.NewRequest(http.MethodGet, "/api/categories", nil)
	w := httptest.NewRecorder()
	bh.GetCategories(w, req)
	if w.Code != http.StatusOK {
		t.Errorf("Expected 200 for categories, got %d", w.Code)
	}

	// Breeds
	req = httptest.NewRequest(http.MethodGet, "/api/breeds?category=improved-kienyeji", nil)
	w = httptest.NewRecorder()
	bh.GetBreeds(w, req)
	if w.Code != http.StatusOK {
		t.Errorf("Expected 200 for breeds, got %d", w.Code)
	}
}

func TestProductsFilter(t *testing.T) {
	store, cleanup := setupTestStore(t)
	defer cleanup()

	ph := handlers.NewProductHandler(store)

	req := httptest.NewRequest(http.MethodGet, "/api/products?category=eggs", nil)
	w := httptest.NewRecorder()
	ph.GetProducts(w, req)

	if w.Code != http.StatusOK {
		t.Errorf("Expected 200, got %d", w.Code)
	}
}

func TestAuthRegisterPaymentAndLogin(t *testing.T) {
	store, cleanup := setupTestStore(t)
	defer cleanup()

	gateway := &fakePaymentGateway{}
	ah := handlers.NewAuthHandlerWithGateway(store, gateway)
	ph := handlers.NewPaymentHandler(store, gateway)

	// 1. Register starts the KES 500 STK Push but issues no token
	regPayload := models.RegisterRequest{
		FullName: "Test Farmer",
		Email:    "test@kukulink.com",
		Phone:    "+254700999888",
		Password: "strongPassword123",
		Role:     models.RoleFarmer,
		Region:   "Kiambu County",
	}
	body, _ := json.Marshal(regPayload)
	req := httptest.NewRequest(http.MethodPost, "/api/auth/register", bytes.NewReader(body))
	w := httptest.NewRecorder()

	ah.Register(w, req)
	if w.Code != http.StatusCreated {
		t.Fatalf("Expected 201 Created, got %d: %s", w.Code, w.Body.String())
	}

	var regRes struct {
		Data models.RegistrationResponse `json:"data"`
	}
	if err := json.Unmarshal(w.Body.Bytes(), &regRes); err != nil {
		t.Fatalf("Failed to decode registration response: %v", err)
	}
	if regRes.Data.Payment == nil || regRes.Data.Payment.Amount != models.RegistrationFeeKES {
		t.Fatalf("Expected a KES 500 pending payment")
	}
	if regRes.Data.Payment.Status != models.PaymentStatusPending {
		t.Fatalf("Expected pending payment, got %s", regRes.Data.Payment.Status)
	}
	reference := regRes.Data.Payment.Reference

	// 2. Login must be blocked until the payment is confirmed
	loginPayload := models.LoginRequest{
		LoginIdentifier: "test@kukulink.com",
		Password:        "strongPassword123",
	}
	body, _ = json.Marshal(loginPayload)
	req = httptest.NewRequest(http.MethodPost, "/api/auth/login", bytes.NewReader(body))
	w = httptest.NewRecorder()
	ah.Login(w, req)
	if w.Code != http.StatusForbidden {
		t.Fatalf("Expected 403 before payment, got %d: %s", w.Code, w.Body.String())
	}

	// 3. Daraja callback confirms payment and activates the account
	callback := map[string]interface{}{
		"Body": map[string]interface{}{
			"stkCallback": map[string]interface{}{
				"MerchantRequestID": "merchant_" + reference,
				"CheckoutRequestID": gateway.checkoutID,
				"ResultCode":        0,
				"ResultDesc":        "The service request is processed successfully.",
				"CallbackMetadata": map[string]interface{}{
					"Item": []map[string]interface{}{
						{"Name": "Amount", "Value": 500},
						{"Name": "MpesaReceiptNumber", "Value": "QKTEST123"},
					},
				},
			},
		},
	}
	body, _ = json.Marshal(callback)
	req = httptest.NewRequest(http.MethodPost, "/api/payments/callback", bytes.NewReader(body))
	w = httptest.NewRecorder()
	ph.Callback(w, req)
	if w.Code != http.StatusOK {
		t.Fatalf("Expected 200 for callback, got %d: %s", w.Code, w.Body.String())
	}

	// 4. Status now returns a token
	req = httptest.NewRequest(http.MethodGet, "/api/payments/status?reference="+reference, nil)
	w = httptest.NewRecorder()
	ph.Status(w, req)
	if w.Code != http.StatusOK {
		t.Fatalf("Expected 200 for payment status, got %d: %s", w.Code, w.Body.String())
	}
	var statusRes struct {
		Data models.PaymentStatusResponse `json:"data"`
	}
	_ = json.Unmarshal(w.Body.Bytes(), &statusRes)
	if statusRes.Data.Status != models.PaymentStatusCompleted || statusRes.Data.Token == "" {
		t.Fatalf("Expected completed payment with token, got %+v", statusRes.Data)
	}

	// 5. Login succeeds after payment
	body, _ = json.Marshal(loginPayload)
	req = httptest.NewRequest(http.MethodPost, "/api/auth/login", bytes.NewReader(body))
	w = httptest.NewRecorder()
	ah.Login(w, req)
	if w.Code != http.StatusOK {
		t.Fatalf("Expected 200 OK for login after payment, got %d: %s", w.Code, w.Body.String())
	}
}

func TestContactAndInquiries(t *testing.T) {
	store, cleanup := setupTestStore(t)
	defer cleanup()

	ch := handlers.NewContactHandler(store)
	contactPayload := models.ContactMessage{
		Name:    "Mary Wanjiku",
		Phone:   "+254712345678",
		Email:   "mary@gmail.com",
		Message: "Need urgent vet consultation regarding flock mortality",
	}
	body, _ := json.Marshal(contactPayload)
	req := httptest.NewRequest(http.MethodPost, "/api/contact", bytes.NewReader(body))
	w := httptest.NewRecorder()

	ch.CreateContact(w, req)
	if w.Code != http.StatusCreated {
		t.Errorf("Expected 201 for contact, got %d", w.Code)
	}

	ih := handlers.NewInquiryHandler(store)
	inqPayload := models.Inquiry{
		ProductID:  "prod_eggs_01",
		BuyerName:  "John Ouma",
		BuyerPhone: "+254798765432",
		Quantity:   5,
		Message:    "Need 5 crates delivered to Kisumu CBD",
	}
	body, _ = json.Marshal(inqPayload)
	req = httptest.NewRequest(http.MethodPost, "/api/inquiries", bytes.NewReader(body))
	w = httptest.NewRecorder()

	ih.CreateInquiry(w, req)
	if w.Code != http.StatusCreated {
		t.Errorf("Expected 201 for inquiry, got %d", w.Code)
	}
}

func TestDirectoryRequestsAndConnections(t *testing.T) {
	store, cleanup := setupTestStore(t)
	defer cleanup()

	ch := handlers.NewConnectHandler(store)

	// 1. Directory query
	req := httptest.NewRequest(http.MethodGet, "/api/directory?location=Kisumu", nil)
	w := httptest.NewRecorder()
	ch.GetDirectory(w, req)
	if w.Code != http.StatusOK {
		t.Fatalf("Expected 200 for directory, got %d", w.Code)
	}

	var dirRes models.APIResponse
	if err := json.Unmarshal(w.Body.Bytes(), &dirRes); err != nil {
		t.Fatalf("Failed to parse directory JSON: %v", err)
	}
	if !dirRes.Success {
		t.Errorf("Expected directory success true")
	}

	// 2. Create buyer request
	buyerReqPayload := models.BuyerRequest{
		RequesterName:  "Kondele Fresh Mart",
		RequesterPhone: "+254711223344",
		RequesterRole:  "customer",
		LookingFor:     "eggs",
		Title:          "Looking for 15 crates of eggs weekly",
		QuantityNeeded: "15 crates",
		BudgetKES:      490,
		Location:       "Kisumu Central",
		Notes:          "Consistent Monday deliveries",
	}
	body, _ := json.Marshal(buyerReqPayload)
	req = httptest.NewRequest(http.MethodPost, "/api/requests", bytes.NewReader(body))
	w = httptest.NewRecorder()
	ch.CreateBuyerRequest(w, req)
	if w.Code != http.StatusCreated {
		t.Fatalf("Expected 201 for buyer request, got %d: %s", w.Code, w.Body.String())
	}

	// 3. List buyer requests
	req = httptest.NewRequest(http.MethodGet, "/api/requests?lookingFor=eggs", nil)
	w = httptest.NewRecorder()
	ch.GetBuyerRequests(w, req)
	if w.Code != http.StatusOK {
		t.Fatalf("Expected 200 for buyer requests, got %d", w.Code)
	}

	// 4. Create direct connection
	connPayload := models.ConnectionMessage{
		TargetID:     "req_01",
		TargetType:   "request",
		TargetName:   "Acacia Lakefront Hotel",
		SenderName:   "Omondi Heritage Farm",
		SenderPhone:  "+254722894510",
		SenderRole:   "farmer",
		OfferDetails: "We can supply 30 crates every Monday morning at KES 490/crate.",
	}
	body, _ = json.Marshal(connPayload)
	req = httptest.NewRequest(http.MethodPost, "/api/connections", bytes.NewReader(body))
	w = httptest.NewRecorder()
	ch.CreateConnection(w, req)
	if w.Code != http.StatusCreated {
		t.Fatalf("Expected 201 for connection, got %d: %s", w.Code, w.Body.String())
	}
}
