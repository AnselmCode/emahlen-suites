/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Outlet, Navigate } from 'react-router-dom';
import { Header } from './components/Header.js';
import { Footer } from './components/Footer.js';
import { WhatsAppFloating } from './components/WhatsAppFloating.js';
import { ScrollToTop } from './components/ScrollToTop.js';
import { ErrorBoundary } from './components/ErrorBoundary.js';

import { HomePage } from './pages/HomePage.js';
import { RoomsPage } from './pages/RoomsPage.js';
import { RoomDetailPage } from './pages/RoomDetailPage.js';
import { GalleryPage } from './pages/GalleryPage.js';
import { ServicesPage } from './pages/ServicesPage.js';
import { ContactPage } from './pages/ContactPage.js';
import { NotFoundPage } from './pages/NotFoundPage.js';
import { AdminGuard } from './pages/admin/AdminGuard.js';
import { AdminLoginPage } from './pages/admin/AdminLoginPage.js';

const AdminPage = React.lazy(() =>
  import('./pages/AdminPage.js').then((module) => ({ default: module.AdminPage }))
);
const BookingPage = React.lazy(() =>
  import('./pages/BookingPage.js').then((module) => ({ default: module.BookingPage }))
);

function GuestLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-[#02131A] text-[#F5F1E6] font-sans antialiased selection:bg-[#D4AF37] selection:text-[#02131A]">
      {/* Main Navigation Header (Fixed at top) */}
      <Header />

      {/* Main Page Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Persistent Footer */}
      <Footer />

      {/* Floating WhatsApp Action Button */}
      <WhatsAppFloating />
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <ErrorBoundary>
        <Suspense fallback={<div className="min-h-screen bg-[#02131A]" />}>
          <Routes>
            {/* Admin Access */}
            <Route path="/admin/login" element={<AdminLoginPage />} />

            {/* Protected Executive Admin & Control Panel */}
            <Route element={<AdminGuard />}>
              <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
              <Route path="/admin/dashboard" element={<AdminPage section="overview" />} />
              <Route path="/admin/bookings" element={<AdminPage section="reservations" />} />
              <Route path="/admin/rooms" element={<AdminPage section="rooms" />} />
              <Route path="/admin/gallery" element={<AdminPage section="gallery" />} />
              <Route path="/admin/services" element={<AdminPage section="services" />} />
              <Route path="/admin/inquiries" element={<AdminPage section="inquiries" />} />
              <Route path="/admin/settings" element={<AdminPage section="settings" />} />
              <Route path="/admin/users" element={<AdminPage section="users" />} />
            </Route>

            {/* Public Hotel Guest Pages via Layout Route */}
            <Route element={<GuestLayout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/rooms" element={<RoomsPage />} />
              <Route path="/rooms/:id" element={<RoomDetailPage />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/book" element={<BookingPage />} />
              <Route path="/reservation" element={<BookingPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </Suspense>
      </ErrorBoundary>
    </Router>
  );
}
