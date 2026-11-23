package storage

import (
	"encoding/json"
	"fmt"
	"os"
	"path/filepath"
	"strings"
	"sync"

	"github.com/modeotieno/kukulink-backend/models"
)

// Store defines thread-safe storage operations
type Store struct {
	mu          sync.RWMutex
	filePath    string
	Users       map[string]*models.User
	Categories  []models.PoultryCategory
	Breeds      map[string]*models.Breed
	Products    map[string]*models.Product
	Inquiries   map[string]*models.Inquiry
	Flocks      map[string]*models.Flock
	DailyLogs   map[string][]models.DailyLog
	Contacts    map[string]*models.ContactMessage
}

type dataSnapshot struct {
	Users      []*models.User            `json:"users"`
	Breeds     []*models.Breed           `json:"breeds"`
	Products   []*models.Product         `json:"products"`
	Inquiries  []*models.Inquiry         `json:"inquiries"`
	Flocks     []*models.Flock           `json:"flocks"`
	DailyLogs  map[string][]models.DailyLog `json:"dailyLogs"`
	Contacts   []*models.ContactMessage  `json:"contacts"`
}

// NewStore initializes memory cache and loads persisted state from disk
func NewStore(dataFile string) (*Store, error) {
	s := &Store{
		filePath:   dataFile,
		Users:      make(map[string]*models.User),
		Categories: GetDefaultCategories(),
		Breeds:     make(map[string]*models.Breed),
		Products:   make(map[string]*models.Product),
		Inquiries:  make(map[string]*models.Inquiry),
		Flocks:     make(map[string]*models.Flock),
		DailyLogs:  make(map[string][]models.DailyLog),
		Contacts:   make(map[string]*models.ContactMessage),
	}

	// Seed default rich data first
	s.seedDefaults()

	// Check if data file exists
	if _, err := os.Stat(dataFile); err == nil {
		if err := s.loadFromFile(); err != nil {
			return nil, fmt.Errorf("failed to load data from %s: %w", dataFile, err)
		}
	} else {
		// Ensure parent directory exists and persist default seed
		dir := filepath.Dir(dataFile)
		if err := os.MkdirAll(dir, 0755); err == nil {
			_ = s.saveToFileLocked()
		}
	}

	return s, nil
}

func (s *Store) seedDefaults() {
	// Seed Breeds
	for _, b := range GetDefaultBreeds() {
		breedCopy := b
		s.Breeds[breedCopy.ID] = &breedCopy
	}

	// Seed Marketplace Products
	for _, p := range GetDefaultProducts() {
		prodCopy := p
		s.Products[prodCopy.ID] = &prodCopy
	}

	// Seed Demo Users
	for _, u := range GetDefaultUsers() {
		userCopy := u
		s.Users[userCopy.ID] = &userCopy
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
		Users:     make([]*models.User, 0, len(s.Users)),
		Breeds:    make([]*models.Breed, 0, len(s.Breeds)),
		Products:  make([]*models.Product, 0, len(s.Products)),
		Inquiries: make([]*models.Inquiry, 0, len(s.Inquiries)),
		Flocks:    make([]*models.Flock, 0, len(s.Flocks)),
		DailyLogs: s.DailyLogs,
		Contacts:  make([]*models.ContactMessage, 0, len(s.Contacts)),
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

	// Check uniqueness of email and phone
	for _, existing := range s.Users {
		if u.Email != "" && strings.EqualFold(existing.Email, u.Email) {
			return fmt.Errorf("email already in use")
		}
		if u.Phone != "" && existing.Phone == u.Phone {
			return fmt.Errorf("phone number already in use")
		}
	}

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
		if category != "" && category != "all" && !strings.EqualFold(p.Category, category) {
			continue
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

	// Update current count on flock if mortality recorded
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
		"users":      len(s.Users),
		"categories": len(s.Categories),
		"breeds":     len(s.Breeds),
		"products":   len(s.Products),
		"inquiries":  len(s.Inquiries),
		"flocks":     len(s.Flocks),
		"contacts":   len(s.Contacts),
	}
}
