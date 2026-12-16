package models

import "time"

// User Role constants
const (
	RoleFarmer   = "farmer"
	RoleSupplier = "supplier"
	RoleSeller   = "seller"
	RoleHatchery = "hatchery"
	RoleVet      = "vet"
	RoleBuyer    = "buyer"
)

// RegistrationFeeKES is the one-time fee charged for every KukuLink account.
const RegistrationFeeKES = 500

// Payment status constants
const (
	PaymentStatusPending   = "pending"
	PaymentStatusCompleted = "completed"
	PaymentStatusFailed    = "failed"
)

// User represents a registered member on KukuLink
type User struct {
	ID           string    `json:"id"`
	FullName     string    `json:"fullName"`
	Email        string    `json:"email"`
	Phone        string    `json:"phone"`
	PasswordHash string    `json:"-"`
	Role         string    `json:"role"`
	Region       string    `json:"region"`
	BusinessName string    `json:"businessName,omitempty"`
	FlockSize    string    `json:"flockSize,omitempty"`
	PoultryType  string    `json:"poultryType,omitempty"`
	Verified     bool      `json:"verified"`
	CreatedAt    time.Time `json:"createdAt"`
	UpdatedAt    time.Time `json:"updatedAt"`
}

// DirectoryMember is a public-safe profile for connecting customers, sellers, farmers, and vets
type DirectoryMember struct {
	ID           string `json:"id"`
	Name         string `json:"name"`
	BusinessName string `json:"businessName"`
	Role         string `json:"role"`
	RoleLabel    string `json:"roleLabel"`
	Region       string `json:"region"`
	Phone        string `json:"phone"`
	Specialty    string `json:"specialty"`
	FlockSize    string `json:"flockSize,omitempty"`
	Verified     bool   `json:"verified"`
	ListingCount int    `json:"listingCount"`
}

// RegisterRequest is the payload for user registration
type RegisterRequest struct {
	FullName     string `json:"fullName"`
	Email        string `json:"email"`
	Phone        string `json:"phone"`
	Password     string `json:"password"`
	Role         string `json:"role"`
	Region       string `json:"region"`
	BusinessName string `json:"businessName"`
	FlockSize    string `json:"flockSize"`
	PoultryType  string `json:"poultryType"`
}

// LoginRequest is the payload for user authentication
type LoginRequest struct {
	LoginIdentifier string `json:"loginIdentifier"` // Email or Phone
	Password        string `json:"password"`
}

// AuthResponse is returned upon successful authentication
type AuthResponse struct {
	Token string `json:"token"`
	User  *User  `json:"user"`
}

// Payment records the M-Pesa STK Push used to activate a registration
type Payment struct {
	ID                 string    `json:"id"`
	Reference          string    `json:"reference"`
	UserID             string    `json:"userId"`
	Phone              string    `json:"phone"`
	Amount             float64   `json:"amount"`
	Currency           string    `json:"currency"`
	Purpose            string    `json:"purpose"`
	Status             string    `json:"status"`
	MerchantRequestID  string    `json:"merchantRequestId,omitempty"`
	CheckoutRequestID  string    `json:"checkoutRequestId,omitempty"`
	MpesaReceiptNumber string    `json:"mpesaReceiptNumber,omitempty"`
	ResultCode         string    `json:"resultCode,omitempty"`
	ResultDesc         string    `json:"resultDesc,omitempty"`
	CreatedAt          time.Time `json:"createdAt"`
	UpdatedAt          time.Time `json:"updatedAt"`
}

// RegistrationResponse is returned when registration and its STK Push are initiated
type RegistrationResponse struct {
	User    *User    `json:"user"`
	Payment *Payment `json:"payment"`
}

// PaymentStatusResponse is returned while the frontend polls for payment confirmation
type PaymentStatusResponse struct {
	Reference          string  `json:"reference"`
	Status             string  `json:"status"`
	Amount             float64 `json:"amount"`
	Currency           string  `json:"currency"`
	MpesaReceiptNumber string  `json:"mpesaReceiptNumber,omitempty"`
	ResultDesc         string  `json:"resultDesc,omitempty"`
	Token              string  `json:"token,omitempty"`
	User               *User   `json:"user,omitempty"`
}

// PoultryCategory represents high-level poultry classes
type PoultryCategory struct {
	ID            string   `json:"id"`
	Name          string   `json:"name"`
	LocalName     string   `json:"localName"`
	Tag           string   `json:"tag"`
	Description   string   `json:"description"`
	Cycle         string   `json:"cycle"`
	FeedStrategy  string   `json:"feedStrategy"`
	BestFor       string   `json:"bestFor"`
	Highlight     string   `json:"highlight"`
	Image         string   `json:"image"`
	PopularBreeds []string `json:"popularBreeds"`
}

// Breed represents a detailed poultry breed profile
type Breed struct {
	ID                  string    `json:"id"`
	Name                string    `json:"name"`
	Category            string    `json:"category"`
	MaturityPeriod      string    `json:"maturityPeriod"`
	AverageWeightKg     string    `json:"averageWeightKg"`
	EggsPerYear         string    `json:"eggsPerYear"`
	FeedConversionRatio string    `json:"feedConversionRatio"`
	ClimateSuitability  string    `json:"climateSuitability"`
	DiseaseResilience   string    `json:"diseaseResilience"`
	HousingRequirement  string    `json:"housingRequirement"`
	VaccinationSchedule []string  `json:"vaccinationSchedule"`
	Description         string    `json:"description"`
	Image               string    `json:"image"`
	CreatedAt           time.Time `json:"createdAt"`
}

// Product represents items listed on the KukuLink agri-marketplace
type Product struct {
	ID              string    `json:"id"`
	Title           string    `json:"title"`
	Category        string    `json:"category"` // 'eggs', 'vet', 'chicks', 'mature', 'equipment', 'feed'
	CategoryLabel   string    `json:"categoryLabel,omitempty"`
	SellerRole      string    `json:"sellerRole,omitempty"`      // 'farmer', 'vet', 'seller'
	SellerRoleLabel string    `json:"sellerRoleLabel,omitempty"` // 'Farmer', 'Veterinary Doctor', 'Product Seller'
	Price           float64   `json:"price"`
	Currency        string    `json:"currency"` // Default KES
	Unit            string    `json:"unit"`
	Location        string    `json:"location"`
	Seller          string    `json:"seller"`
	SellerID        string    `json:"sellerId,omitempty"`
	Rating          float64   `json:"rating"`
	ReviewCount     int       `json:"reviewCount"`
	Reviews         int       `json:"reviews,omitempty"`
	Description     string    `json:"description"`
	Badge           string    `json:"badge"`
	Verified        bool      `json:"verified"`
	InStock         bool      `json:"inStock"`
	MinOrder        string    `json:"minOrder"`
	Phone           string    `json:"phone,omitempty"`
	ContactPhone    string    `json:"contactPhone,omitempty"`
	Image           string    `json:"image"`
	CreatedAt       time.Time `json:"createdAt"`
	UpdatedAt       time.Time `json:"updatedAt"`
}

// Inquiry represents a buyer order or inquiry for a marketplace product
type Inquiry struct {
	ID           string    `json:"id"`
	ProductID    string    `json:"productId"`
	ProductTitle string    `json:"productTitle"`
	Seller       string    `json:"seller,omitempty"`
	BuyerName    string    `json:"buyerName"`
	BuyerPhone   string    `json:"buyerPhone"`
	BuyerEmail   string    `json:"buyerEmail,omitempty"`
	BuyerRegion  string    `json:"buyerRegion,omitempty"`
	Quantity     int       `json:"quantity"`
	Message      string    `json:"message,omitempty"`
	Status       string    `json:"status"` // 'pending', 'contacted', 'fulfilled', 'cancelled'
	CreatedAt    time.Time `json:"createdAt"`
}

// BuyerRequest represents a customer or farmer demand post ("Looking to Buy / Need Producer")
type BuyerRequest struct {
	ID             string    `json:"id"`
	RequesterName  string    `json:"requesterName"`
	RequesterPhone string    `json:"requesterPhone"`
	RequesterRole  string    `json:"requesterRole"` // 'customer', 'farmer', 'buyer'
	LookingFor     string    `json:"lookingFor"`    // 'eggs', 'birds', 'chicks', 'vet', 'equipment', 'feed'
	Title          string    `json:"title"`
	QuantityNeeded string    `json:"quantityNeeded"`
	BudgetKES      float64   `json:"budgetKes,omitempty"`
	Location       string    `json:"location"`
	Notes          string    `json:"notes"`
	Status         string    `json:"status"` // 'open', 'matched', 'fulfilled'
	ResponseCount  int       `json:"responseCount"`
	CreatedAt      time.Time `json:"createdAt"`
}

// ConnectionMessage represents a direct link between customer <-> seller <-> farmer <-> vet
type ConnectionMessage struct {
	ID             string    `json:"id"`
	TargetID       string    `json:"targetId"`
	TargetType     string    `json:"targetType"` // 'member', 'request'
	TargetName     string    `json:"targetName"`
	SenderName     string    `json:"senderName"`
	SenderPhone    string    `json:"senderPhone"`
	SenderRole     string    `json:"senderRole"`
	SenderLocation string    `json:"senderLocation,omitempty"`
	OfferDetails   string    `json:"offerDetails"`
	Status         string    `json:"status"` // 'sent', 'accepted'
	CreatedAt      time.Time `json:"createdAt"`
}

// Flock represents a farmer's active poultry flock batch
type Flock struct {
	ID           string    `json:"id"`
	UserID       string    `json:"userId"`
	FlockName    string    `json:"flockName"`
	Breed        string    `json:"breed"`
	Purpose      string    `json:"purpose"` // 'meat', 'eggs', 'dual'
	InitialCount int       `json:"initialCount"`
	CurrentCount int       `json:"currentCount"`
	AgeWeeks     int       `json:"ageWeeks"`
	HousingType  string    `json:"housingType"`
	StartDate    string    `json:"startDate"`
	Status       string    `json:"status"` // 'active', 'completed'
	CreatedAt    time.Time `json:"createdAt"`
}

// DailyLog represents daily production records for a flock batch
type DailyLog struct {
	ID             string    `json:"id"`
	FlockID        string    `json:"flockId"`
	Date           string    `json:"date"`
	Mortality      int       `json:"mortality"`
	FeedConsumedKg float64   `json:"feedConsumedKg"`
	EggsCollected  int       `json:"eggsCollected"`
	VaccinesGiven  string    `json:"vaccinesGiven"`
	Notes          string    `json:"notes"`
	CreatedAt      time.Time `json:"createdAt"`
}

// ContactMessage represents inquiries or urgent veterinary consultation requests
type ContactMessage struct {
	ID        string    `json:"id"`
	Name      string    `json:"name"`
	Phone     string    `json:"phone"`
	Email     string    `json:"email"`
	Region    string    `json:"region"`
	Role      string    `json:"role"`
	Message   string    `json:"message"`
	IsUrgent  bool      `json:"isUrgent"`
	Status    string    `json:"status"` // 'new', 'in_progress', 'resolved'
	CreatedAt time.Time `json:"createdAt"`
}

// APIResponse is standard envelope for API replies
type APIResponse struct {
	Success bool        `json:"success"`
	Message string      `json:"message,omitempty"`
	Data    interface{} `json:"data,omitempty"`
	Error   string      `json:"error,omitempty"`
}
