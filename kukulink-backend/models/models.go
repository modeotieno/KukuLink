package models

import "time"

// User Role constants
const (
	RoleFarmer   = "farmer"
	RoleSupplier = "supplier"
	RoleVet      = "vet"
	RoleBuyer    = "buyer"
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
	CreatedAt    time.Time `json:"createdAt"`
	UpdatedAt    time.Time `json:"updatedAt"`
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
	ID                  string   `json:"id"`
	Name                string   `json:"name"`
	Category            string   `json:"category"`
	MaturityPeriod      string   `json:"maturityPeriod"`
	AverageWeightKg     string   `json:"averageWeightKg"`
	EggsPerYear         string   `json:"eggsPerYear"`
	FeedConversionRatio string   `json:"feedConversionRatio"`
	ClimateSuitability  string   `json:"climateSuitability"`
	DiseaseResilience   string   `json:"diseaseResilience"`
	HousingRequirement  string   `json:"housingRequirement"`
	VaccinationSchedule []string `json:"vaccinationSchedule"`
	Description         string   `json:"description"`
	Image               string   `json:"image"`
	CreatedAt           time.Time `json:"createdAt"`
}

// Product represents items listed on the KukuLink agri-marketplace
type Product struct {
	ID          string    `json:"id"`
	Title       string    `json:"title"`
	Category    string    `json:"category"` // 'eggs', 'vet', 'chicks', 'equipment', 'feed'
	Price       float64   `json:"price"`
	Currency    string    `json:"currency"` // Default KES
	Unit        string    `json:"unit"`
	Location    string    `json:"location"`
	Seller      string    `json:"seller"`
	SellerID    string    `json:"sellerId,omitempty"`
	Rating      float64   `json:"rating"`
	ReviewCount int       `json:"reviewCount"`
	Description string    `json:"description"`
	Badge       string    `json:"badge"`
	InStock     bool      `json:"inStock"`
	MinOrder    string    `json:"minOrder"`
	Phone       string    `json:"phone"`
	Image       string    `json:"image"`
	CreatedAt   time.Time `json:"createdAt"`
	UpdatedAt   time.Time `json:"updatedAt"`
}

// Inquiry represents a buyer order or inquiry for a marketplace product
type Inquiry struct {
	ID           string    `json:"id"`
	ProductID    string    `json:"productId"`
	ProductTitle string    `json:"productTitle"`
	BuyerName    string    `json:"buyerName"`
	BuyerPhone   string    `json:"buyerPhone"`
	BuyerEmail   string    `json:"buyerEmail"`
	BuyerRegion  string    `json:"buyerRegion"`
	Quantity     int       `json:"quantity"`
	Message      string    `json:"message"`
	Status       string    `json:"status"` // 'pending', 'contacted', 'fulfilled', 'cancelled'
	CreatedAt    time.Time `json:"createdAt"`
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

