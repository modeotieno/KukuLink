package storage

import (
	"encoding/json"
	"fmt"
	"os"
	"path/filepath"
	"sort"
	"strings"
	"sync"

	"github.com/modeotieno/kukulink-backend/models"
)

// Store defines thread-safe storage operations
type Store struct {
	mu            sync.RWMutex
	filePath      string
	Users         map[string]*models.User
	Categories    []models.PoultryCategory
	Breeds        map[string]*models.Breed
	Products      map[string]*models.Product
	Inquiries     map[string]*models.Inquiry
	BuyerRequests map[string]*models.BuyerRequest
	Connections   map[string]*models.ConnectionMessage
	Flocks        map[string]*models.Flock
	DailyLogs     map[string][]models.DailyLog
	Contacts      map[string]*models.ContactMessage
}

type dataSnapshot struct {
	Users         []*models.User              `json:"users"`
	Breeds        []*models.Breed             `json:"breeds"`
	Products      []*models.Product           `json:"products"`
	Inquiries     []*models.Inquiry           `json:"inquiries"`
	BuyerRequests []*models.BuyerRequest      `json:"buyerRequests"`
	Connections   []*models.ConnectionMessage `json:"connections"`
	Flocks        []*models.Flock             `json:"flocks"`
	DailyLogs     map[string][]models.DailyLog `json:"dailyLogs"`
	Contacts      []*models.ContactMessage    `json:"contacts"`
}

// NewStore initializes memory cache and loads persisted state from disk
func NewStore(dataFile string) (*Store, error) {
	s := &Store{
		filePath:      dataFile,
		Users:         make(map[string]*models.User),
		Categories:    GetDefaultCategories(),
		Breeds:        make(map[string]*models.Breed),
		Products:      make(map[string]*models.Product),
		Inquiries:     make(map[string]*models.Inquiry),
		BuyerRequests: make(map[string]*models.BuyerRequest),
		Connections:   make(map[string]*models.ConnectionMessage),
		Flocks:        make(map[string]*models.Flock),
		DailyLogs:     make(map[string][]models.DailyLog),
		Contacts:      make(map[string]*models.ContactMessage),
	}

	// Seed default rich data first
	s.seedDefaults()

	// Check if data file exists
	if _, err := os.Stat(dataFile); err == nil {
		if err := s.loadFromFile(); err != nil {
			return nil, fmt.Errorf("failed to load data from %s: %w", dataFile, err)
		}
	} else {
		dir := filepath.Dir(dataFile)
		if err := os.MkdirAll(dir, 0755); err == nil {
			_ = s.saveToFileLocked()
		}
	}

	return s, nil
}

func (s *Store) seedDefaults() {
	for _, b := range GetDefaultBreeds() {
		breedCopy := b
		s.Breeds[breedCopy.ID] = &breedCopy
	}
	for _, p := range GetDefaultProducts() {
		prodCopy := p
		s.Products[prodCopy.ID] = &prodCopy
	}
	for _, u := range GetDefaultUsers() {
		userCopy := u
		s.Users[userCopy.ID] = &userCopy
	}
	for _, r := range GetDefaultBuyerRequests() {
		reqCopy := r
		s.BuyerRequests[reqCopy.ID] = &reqCopy
	}
}

func (s *Store) loadFromFile() error {
	s.mu.Lock()
	defer s.mu.Unlock()

	data, err := os.ReadFile(s.filePath)
	if err != nil {
		return err
	}

	var snap dataSnapshot
	if err := json.Unmarshal(data, &snap); err != nil {
		return err
	}

	for _, u := range snap.Users {
		s.Users[u.ID] = u
	}
	for _, b := range snap.Breeds {
		s.Breeds[b.ID] = b
	}
	for _, p := range snap.Products {
		s.Products[p.ID] = p
	}
	for _, inq := range snap.Inquiries {
		s.Inquiries[inq.ID] = inq
	}
	for _, req := range snap.BuyerRequests {
		s.BuyerRequests[req.ID] = req
	}
	for _, conn := range snap.Connections {
		s.Connections[conn.ID] = conn
	}
	for _, f := range snap.Flocks {
		s.Flocks[f.ID] = f
	}
	if snap.DailyLogs != nil {
		s.DailyLogs = snap.DailyLogs
	}
	for _, c := range snap.Contacts {
		s.Contacts[c.ID] = c
	}

	return nil
}

func (s *Store) Save() error {
	s.mu.Lock()
	defer s.mu.Unlock()
	return s.saveToFileLocked()
}

func (s *Store) saveToFileLocked() error {
	if s.filePath == "" {
		return nil
	}

	snap := dataSnapshot{
		Users:         make([]*models.User, 0, len(s.Users)),
		Breeds:        make([]*models.Breed, 0, len(s.Breeds)),
		Products:      make([]*models.Product, 0, len(s.Products)),
		Inquiries:     make([]*models.Inquiry, 0, len(s.Inquiries)),
		BuyerRequests: make([]*models.BuyerRequest, 0, len(s.BuyerRequests)),
		Connections:   make([]*models.ConnectionMessage, 0, len(s.Connections)),
		Flocks:        make([]*models.Flock, 0, len(s.Flocks)),
		DailyLogs:     s.DailyLogs,
		Contacts:      make([]*models.ContactMessage, 0, len(s.Contacts)),
	}

	for _, u := range s.Users {
		snap.Users = append(snap.Users, u)
	}
	for _, b := range s.Breeds {
		snap.Breeds = append(snap.Breeds, b)
	}
	for _, p := range s.Products {
		snap.Products = append(snap.Products, p)
	}
	for _, inq := range s.Inquiries {
		snap.Inquiries = append(snap.Inquiries, inq)
	}
	for _, req := range s.BuyerRequests {
		snap.BuyerRequests = append(snap.BuyerRequests, req)
	}
	for _, conn := range s.Connections {
		snap.Connections = append(snap.Connections, conn)
	}
	for _, f := range s.Flocks {
		snap.Flocks = append(snap.Flocks, f)
	}
	for _, c := range s.Contacts {
		snap.Contacts = append(snap.Contacts, c)
	}

	bytes, err := json.MarshalIndent(snap, "", "  ")
	if err != nil {
		return err
	}

	dir := filepath.Dir(s.filePath)
	if dir != "" && dir != "." {
		_ = os.MkdirAll(dir, 0755)
	}

	return os.WriteFile(s.filePath, bytes, 0644)
}

// User operations
func (s *Store) CreateUser(u *models.User) error {
	s.mu.Lock()
	defer s.mu.Unlock()

	for _, existing := range s.Users {
		if u.Email != "" && strings.EqualFold(existing.Email, u.Email) {
			return fmt.Errorf("email already in use")
		}
		if u.Phone != "" && existing.Phone == u.Phone {
			return fmt.Errorf("phone number already in use")
		}
	}

	u.Verified = true
	s.Users[u.ID] = u
	_ = s.saveToFileLocked()
	return nil
}

func (s *Store) FindUserByIdentifier(identifier string) (*models.User, bool) {
	s.mu.RLock()
	defer s.mu.RUnlock()

	ident := strings.TrimSpace(identifier)
	for _, u := range s.Users {
		if strings.EqualFold(u.Email, ident) || u.Phone == ident {
			return u, true
		}
	}
	return nil, false
}

func (s *Store) GetUserByID(id string) (*models.User, bool) {
	s.mu.RLock()
	defer s.mu.RUnlock()
	u, ok := s.Users[id]
	return u, ok
}

func roleLabelFor(role string) string {
	switch strings.ToLower(role) {
	case models.RoleFarmer:
		return "Farmer & Producer"
	case models.RoleVet:
		return "Veterinary Doctor"
	case models.RoleHatchery:
		return "Hatchery & Chicks Producer"
	case models.RoleSupplier, models.RoleSeller:
		return "Product Seller & Agrovet"
	case models.RoleBuyer:
		return "Customer & Bulk Buyer"
	default:
		return "KukuLink Member"
	}
}

// GetDirectory returns public profiles of farmers, sellers, hatcheries, vets, and buyers
func (s *Store) GetDirectory(roleFilter, locationFilter, search string) []models.DirectoryMember {
	s.mu.RLock()
	defer s.mu.RUnlock()

	listingCounts := make(map[string]int)
	for _, p := range s.Products {
		if p.SellerID != "" {
			listingCounts[p.SellerID]++
		}
	}

	var members []models.DirectoryMember
	searchLower := strings.ToLower(strings.TrimSpace(search))
	locLower := strings.ToLower(strings.TrimSpace(locationFilter))
	roleLower := strings.ToLower(strings.TrimSpace(roleFilter))

	for _, u := range s.Users {
		uRole := strings.ToLower(u.Role)
		if roleLower != "" && roleLower != "all" {
			if roleLower == "seller" || roleLower == "supplier" {
				if uRole != "seller" && uRole != "supplier" && uRole != "hatchery" {
					continue
				}
			} else if uRole != roleLower {
				continue
			}
		}

		if locLower != "" && locLower != "all" && !strings.Contains(strings.ToLower(u.Region), locLower) {
			continue
		}

		displayName := u.BusinessName
		if displayName == "" {
			displayName = u.FullName
		}

		if searchLower != "" {
			matched := strings.Contains(strings.ToLower(u.FullName), searchLower) ||
				strings.Contains(strings.ToLower(u.BusinessName), searchLower) ||
				strings.Contains(strings.ToLower(u.PoultryType), searchLower) ||
				strings.Contains(strings.ToLower(u.Region), searchLower)
			if !matched {
				continue
			}
		}

		members = append(members, models.DirectoryMember{
			ID:           u.ID,
			Name:         u.FullName,
			BusinessName: displayName,
			Role:         u.Role,
			RoleLabel:    roleLabelFor(u.Role),
			Region:       u.Region,
			Phone:        u.Phone,
			Specialty:    u.PoultryType,
			FlockSize:    u.FlockSize,
			Verified:     u.Verified,
			ListingCount: listingCounts[u.ID],
		})
	}

	sort.Slice(members, func(i, j int) bool {
		return members[i].BusinessName < members[j].BusinessName
	})

	return members
}

// Category operations
func (s *Store) GetCategories() []models.PoultryCategory {
	s.mu.RLock()
	defer s.mu.RUnlock()
	return s.Categories
}

// Breed operations
func (s *Store) GetBreeds(category, search string) []*models.Breed {
	s.mu.RLock()
	defer s.mu.RUnlock()

	var result []*models.Breed
	searchLower := strings.ToLower(search)

	for _, b := range s.Breeds {
		if category != "" && category != "all" && !strings.EqualFold(b.Category, category) {
			continue
		}
		if search != "" {
			match := strings.Contains(strings.ToLower(b.Name), searchLower) ||
				strings.Contains(strings.ToLower(b.Description), searchLower) ||
				strings.Contains(strings.ToLower(b.Category), searchLower)
			if !match {
				continue
			}
		}
		result = append(result, b)
	}
	return result
}

func (s *Store) GetBreedByID(id string) (*models.Breed, bool) {
	s.mu.RLock()
	defer s.mu.RUnlock()
	b, ok := s.Breeds[id]
	return b, ok
}

// Product operations
func (s *Store) GetProducts(category, search, location string, minPrice, maxPrice float64) []*models.Product {
	s.mu.RLock()
	defer s.mu.RUnlock()

	var result []*models.Product
	searchLower := strings.ToLower(search)
	locLower := strings.ToLower(location)

	for _, p := range s.Products {
		if category != "" && category != "all" {
			if category == "chicks" {
				if !strings.EqualFold(p.Category, "chicks") && !strings.EqualFold(p.Category, "mature") {
					continue
				}
			} else if !strings.EqualFold(p.Category, category) {
				continue
			}
		}
		if location != "" && location != "all" && !strings.Contains(strings.ToLower(p.Location), locLower) {
			continue
		}
		if minPrice > 0 && p.Price < minPrice {
			continue
		}
		if maxPrice > 0 && p.Price > maxPrice {
			continue
		}
		if search != "" {
			match := strings.Contains(strings.ToLower(p.Title), searchLower) ||
				strings.Contains(strings.ToLower(p.Seller), searchLower) ||
				strings.Contains(strings.ToLower(p.Location), searchLower) ||
				strings.Contains(strings.ToLower(p.Description), searchLower)
			if !match {
				continue
			}
		}
		result = append(result, p)
	}

	sort.Slice(result, func(i, j int) bool {
		return result[i].CreatedAt.After(result[j].CreatedAt)
	})
	return result
}

func (s *Store) GetProductByID(id string) (*models.Product, bool) {
	s.mu.RLock()
	defer s.mu.RUnlock()
	p, ok := s.Products[id]
	return p, ok
}

func (s *Store) CreateProduct(p *models.Product) {
	s.mu.Lock()
	defer s.mu.Unlock()
	s.Products[p.ID] = p
	_ = s.saveToFileLocked()
}

func (s *Store) DeleteProduct(id string) bool {
	s.mu.Lock()
	defer s.mu.Unlock()
	if _, ok := s.Products[id]; ok {
		delete(s.Products, id)
		_ = s.saveToFileLocked()
		return true
	}
	return false
}

// BuyerRequest operations (Customer & Farmer Demand Board)
func (s *Store) GetBuyerRequests(lookingFor, location, search string) []*models.BuyerRequest {
	s.mu.RLock()
	defer s.mu.RUnlock()

	var result []*models.BuyerRequest
	searchLower := strings.ToLower(strings.TrimSpace(search))
	locLower := strings.ToLower(strings.TrimSpace(location))

	for _, r := range s.BuyerRequests {
		if lookingFor != "" && lookingFor != "all" && !strings.EqualFold(r.LookingFor, lookingFor) {
			continue
		}
		if location != "" && location != "all" && !strings.Contains(strings.ToLower(r.Location), locLower) {
			continue
		}
		if searchLower != "" {
			match := strings.Contains(strings.ToLower(r.Title), searchLower) ||
				strings.Contains(strings.ToLower(r.RequesterName), searchLower) ||
				strings.Contains(strings.ToLower(r.Notes), searchLower) ||
				strings.Contains(strings.ToLower(r.Location), searchLower)
			if !match {
				continue
			}
		}
		result = append(result, r)
	}

	sort.Slice(result, func(i, j int) bool {
		return result[i].CreatedAt.After(result[j].CreatedAt)
	})
	return result
}

func (s *Store) CreateBuyerRequest(req *models.BuyerRequest) {
	s.mu.Lock()
	defer s.mu.Unlock()
	s.BuyerRequests[req.ID] = req
	_ = s.saveToFileLocked()
}

// Connection operations
func (s *Store) CreateConnection(conn *models.ConnectionMessage) {
	s.mu.Lock()
	defer s.mu.Unlock()
	s.Connections[conn.ID] = conn
	if conn.TargetType == "request" {
		if req, ok := s.BuyerRequests[conn.TargetID]; ok {
			req.ResponseCount++
		}
	}
	_ = s.saveToFileLocked()
}

func (s *Store) GetConnections() []*models.ConnectionMessage {
	s.mu.RLock()
	defer s.mu.RUnlock()

	var result []*models.ConnectionMessage
	for _, c := range s.Connections {
		result = append(result, c)
	}
	sort.Slice(result, func(i, j int) bool {
		return result[i].CreatedAt.After(result[j].CreatedAt)
	})
	return result
}

// Inquiry operations
func (s *Store) CreateInquiry(inq *models.Inquiry) {
	s.mu.Lock()
	defer s.mu.Unlock()
	s.Inquiries[inq.ID] = inq
	_ = s.saveToFileLocked()
}

func (s *Store) GetInquiries() []*models.Inquiry {
	s.mu.RLock()
	defer s.mu.RUnlock()

	var result []*models.Inquiry
	for _, inq := range s.Inquiries {
		result = append(result, inq)
	}
	sort.Slice(result, func(i, j int) bool {
		return result[i].CreatedAt.After(result[j].CreatedAt)
	})
	return result
}

// Contact operations
func (s *Store) CreateContact(c *models.ContactMessage) {
	s.mu.Lock()
	defer s.mu.Unlock()
	s.Contacts[c.ID] = c
	_ = s.saveToFileLocked()
}

func (s *Store) GetContacts() []*models.ContactMessage {
	s.mu.RLock()
	defer s.mu.RUnlock()

	var result []*models.ContactMessage
	for _, c := range s.Contacts {
		result = append(result, c)
	}
	return result
}

// Flock operations
func (s *Store) CreateFlock(f *models.Flock) {
	s.mu.Lock()
	defer s.mu.Unlock()
	s.Flocks[f.ID] = f
	_ = s.saveToFileLocked()
}

func (s *Store) GetFlocksByUser(userID string) []*models.Flock {
	s.mu.RLock()
	defer s.mu.RUnlock()

	var result []*models.Flock
	for _, f := range s.Flocks {
		if userID == "" || f.UserID == userID {
			result = append(result, f)
		}
	}
	return result
}

func (s *Store) GetFlockByID(id string) (*models.Flock, bool) {
	s.mu.RLock()
	defer s.mu.RUnlock()
	f, ok := s.Flocks[id]
	return f, ok
}

func (s *Store) AddDailyLog(log models.DailyLog) {
	s.mu.Lock()
	defer s.mu.Unlock()

	s.DailyLogs[log.FlockID] = append(s.DailyLogs[log.FlockID], log)

	if f, ok := s.Flocks[log.FlockID]; ok && log.Mortality > 0 {
		f.CurrentCount -= log.Mortality
		if f.CurrentCount < 0 {
			f.CurrentCount = 0
		}
	}

	_ = s.saveToFileLocked()
}

func (s *Store) GetDailyLogs(flockID string) []models.DailyLog {
	s.mu.RLock()
	defer s.mu.RUnlock()
	return s.DailyLogs[flockID]
}

// Stats returns high-level system metrics
func (s *Store) GetStats() map[string]int {
	s.mu.RLock()
	defer s.mu.RUnlock()

	return map[string]int{
		"users":         len(s.Users),
		"categories":    len(s.Categories),
		"breeds":        len(s.Breeds),
		"products":      len(s.Products),
		"inquiries":     len(s.Inquiries),
		"buyerRequests": len(s.BuyerRequests),
		"connections":   len(s.Connections),
		"flocks":        len(s.Flocks),
		"contacts":      len(s.Contacts),
	}
}
