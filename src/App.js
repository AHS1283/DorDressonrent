// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';

import HomePage from './HomePage';
import AdminHome from "./AdminHome";
import CategoryPage from './components/CategoryPage';
import AdminLogin from "./pages/AdminLogin";
import ProtectedRoute from "./components/ProtectedRoute";
import ProductsPage from './ProductsPage';
import ProductDetailPage from './ProductDetailPage';
import BulkProductsWizard from './BulkProductsWizard';
import AdminProductsManager from './AdminProductsManager';
import BlogsPage from "./pages/BlogsPage";
import { BlogDetails } from "./pages/BlogDetails";
import { AddEditBlog } from "./pages/AddEditBlog";
import AddProductPage from './AddProductPage';
import PartnershipPage from './pages/PartnershipPage';
import TermsConditions from "./pages/TermsConditions";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import DeleteAccount from "./pages/DeleteAccount";
import DownloadApp from "./pages/DownloadApp";

// Ads landing pages
import LandingPage from './landing/LandingPage';

// ✅ Shared footer
import Footer from './components/Footer';

// Routes where the public footer should NOT appear
const HIDE_FOOTER_PREFIXES = ['/admin', '/categories'];

function Layout({ children }) {
  const { pathname } = useLocation();
  const hideFooter = HIDE_FOOTER_PREFIXES.some((p) => pathname.startsWith(p));

  return (
    <>
      {children}
      {!hideFooter && <Footer />}
    </>
  );
}

function App() {
  return (
    <Router>
      <HelmetProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/deleteaccount" element={<DeleteAccount />} />

            {/* Category Management Page (admin tool) */}
            <Route path="/categories" element={<CategoryPage />} />

            {/* Product Listing Page */}
            <Route path="/collection/:gender/:subcategoryName" element={<ProductsPage />} />
            <Route path="/admin-login" element={<AdminLogin />} />

            <Route path="/admin" element={<ProtectedRoute><AdminHome /></ProtectedRoute>} />
            <Route path="/admin/products" element={<ProtectedRoute><AdminProductsManager /></ProtectedRoute>} />
            <Route path="/admin/bulk-products" element={<ProtectedRoute><BulkProductsWizard /></ProtectedRoute>} />
            <Route path="/admin/add-product" element={<ProtectedRoute><AddProductPage /></ProtectedRoute>} />

            {/* Product Details Page */}
            <Route path="/product/:gender/:subcategoryName/:productId" element={<ProductDetailPage />} />

            <Route path="/blog" element={<BlogsPage />} />
            <Route path="/blog/new" element={<AddEditBlog />} />
            <Route path="/blog/:slug" element={<BlogDetails />} />
            <Route path="/partner" element={<PartnershipPage />} />
            <Route path="/terms" element={<TermsConditions />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />

            {/* Download App Page (Android + iOS) */}
            <Route path="/download-app" element={<DownloadApp />} />

            {/* Ads landing pages (one route per campaign) */}
            <Route
              path="/lehenga-on-rent-pune"
              element={<LandingPage slug="lehenga-on-rent-pune" />}
            />

            {/* 404 Fallback */}
            <Route
              path="*"
              element={
                <div style={{ padding: "20px", textAlign: "center" }}>
                  <h1>404 Not Found</h1>
                  <p>The page you are looking for does not exist.</p>
                </div>
              }
            />
          </Routes>
        </Layout>
      </HelmetProvider>
    </Router>
  );
}

export default App;