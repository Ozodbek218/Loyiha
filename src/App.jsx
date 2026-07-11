import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Toaster } from 'sonner';

import { translations } from './data/translations.js';
import { I18nCtx } from './context/I18nContext.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import { StoreProvider } from './context/StoreContext.jsx';
import { SettingsProvider } from './context/SettingsContext.jsx';
import { useLocalStorage } from './hooks/useLocalStorage.js';

import { Header } from './components/Header.jsx';
import { Footer } from './components/Footer.jsx';

import { HomePage } from './pages/HomePage.jsx';
import { ProductsPage } from './pages/ProductsPage.jsx';
import { ProductDetailPage } from './pages/ProductDetailPage.jsx';
import { PortfolioPage } from './pages/PortfolioPage.jsx';
import { AboutPage } from './pages/AboutPage.jsx';
import { ContactPage } from './pages/ContactPage.jsx';
import { WishlistPage, ComparePage } from './pages/WishlistComparePage.jsx';
import { CartPage } from './pages/CartPage.jsx';
import { MyOrdersPage } from './pages/MyOrdersPage.jsx';
import { LoginPage, RegisterPage } from './pages/AuthPages.jsx';
import { RequireAdmin, AdminLayout } from './pages/AdminPages.jsx';
import './App.css';

function Shell() {
  const location = useLocation();
   const hideHeader = location.pathname === "/login";

  useEffect(() => { window.scrollTo(0, 0); }, [location.pathname]);

  return (
    <div className="min-h-screen bg-elite-bg dark:bg-[#151312] text-zinc-900 dark:text-zinc-100">
      {!hideHeader && <Header />}
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/product/:id" element={<ProductDetailPage />} />
          <Route path="/portfolio" element={<PortfolioPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/wishlist" element={<WishlistPage />} />
          <Route path="/compare" element={<ComparePage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/my-orders" element={<MyOrdersPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/admin/*" element={<RequireAdmin><AdminLayout /></RequireAdmin>} />
          <Route path="*" element={<div className="py-24 text-center text-zinc-500">404 — Page not found</div>} />
        </Routes>
      </main>
      <Footer />
      <Toaster richColors position="top-center" />
    </div>
  );
}

export default function App() {
  const [lang, setLang] = useLocalStorage('elite_lang', 'uz');
  const t = translations[lang];

  return (
    <I18nCtx.Provider value={{ lang, setLang, t }}>
      <AuthProvider>
        <SettingsProvider>
          <BrowserRouter>
            <StoreProvider>
              <Shell />
            </StoreProvider>
          </BrowserRouter>
        </SettingsProvider>
      </AuthProvider>
    </I18nCtx.Provider>
  );
}
