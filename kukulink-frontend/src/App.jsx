import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import BreedsPage from './pages/BreedsPage';
import ServicesPage from './pages/ServicesPage';
import MarketPage from './pages/MarketPage';
import ConnectPage from './pages/ConnectPage';
import ContactPage from './pages/ContactPage';
import RegisterPage from './pages/RegisterPage';
import ProductModal from './components/ProductModal';
import api from './services/api';

import './App.css';

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [registerTab, setRegisterTab] = useState('signin');
  const [registerRole, setRegisterRole] = useState('farmer');
  const [authNavCount, setAuthNavCount] = useState(0);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [productModalOpen, setProductModalOpen] = useState(false);
  const [marketInitialSearch, setMarketInitialSearch] = useState('');
  const [currentUser, setCurrentUser] = useState(() => api.getCurrentUser());

  // Sync with URL hash on load and back/forward navigation
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '').toLowerCase();
      if (['home', 'about', 'breeds', 'services', 'market', 'connect', 'contact', 'register'].includes(hash)) {
        setActivePage(hash);
      } else if (hash === 'login' || hash === 'signin') {
        setActivePage('register');
        setRegisterTab('signin');
      } else if (hash === 'signup') {
        setActivePage('register');
        setRegisterTab('signup');
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (page, subTab = 'signup', role = 'farmer') => {
    setActivePage(page);
    if (page !== 'market') {
      setMarketInitialSearch('');
    }
    if (page === 'register') {
      setRegisterTab(subTab);
      setRegisterRole(role);
      setAuthNavCount((c) => c + 1);
    }
    window.location.hash = page;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearchSellerInMarket = (sellerName) => {
    setMarketInitialSearch(sellerName);
    setActivePage('market');
    window.location.hash = 'market';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectProduct = (product) => {
    setSelectedProduct(product);
    setProductModalOpen(true);
  };

  const handleLogout = () => {
    api.logout();
    setCurrentUser(null);
    handleNavigate('home');
  };

  return (
    <div className="kukulink-app-root">
      {/* Universal Navigation Bar */}
      <Navbar
        activePage={activePage}
        onNavigate={handleNavigate}
        currentUser={currentUser}
        onLogout={handleLogout}
      />

      {/* Dynamic Page Rendering */}
      <main className="main-content-area">
        {activePage === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onSelectProduct={handleSelectProduct}
          />
        )}

        {activePage === 'about' && (
          <AboutPage onNavigate={handleNavigate} />
        )}

        {activePage === 'breeds' && (
          <BreedsPage onNavigate={handleNavigate} />
        )}

        {activePage === 'services' && (
          <ServicesPage onNavigate={handleNavigate} />
        )}

        {activePage === 'market' && (
          <MarketPage
            key={`market-${marketInitialSearch}`}
            initialSearch={marketInitialSearch}
            onSelectProduct={handleSelectProduct}
            onNavigate={handleNavigate}
          />
        )}

        {activePage === 'connect' && (
          <ConnectPage
            onNavigate={handleNavigate}
            onSearchSellerInMarket={handleSearchSellerInMarket}
            currentUser={currentUser}
          />
        )}

        {activePage === 'contact' && (
          <ContactPage />
        )}

        {activePage === 'register' && (
          <RegisterPage
            key={`${registerTab}-${registerRole}-${authNavCount}`}
            initialTab={registerTab}
            initialRole={registerRole}
            currentUser={currentUser}
            onAuthSuccess={(user) => setCurrentUser(user)}
            onNavigate={handleNavigate}
            onLogout={handleLogout}
          />
        )}
      </main>

      {/* Universal Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Global Interactive Product Modal */}
      <ProductModal
        isOpen={productModalOpen}
        product={selectedProduct}
        onClose={() => {
          setProductModalOpen(false);
          setSelectedProduct(null);
        }}
      />
    </div>
  );
}
