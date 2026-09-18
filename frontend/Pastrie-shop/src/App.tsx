import { Route, Routes } from 'react-router-dom';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { CatalogPage } from './pages/CatalogPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { AdminLoginPage } from './pages/admin/AdminLoginPage';
import { AdminCakesPage } from './pages/admin/AdminCakesPage';
import { AdminOrdersPage } from './pages/admin/AdminOrdersPage';
import { RequireAuth } from './components/admin/RequireAuth';

function StorefrontLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      {children}
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <StorefrontLayout>
            <CatalogPage />
          </StorefrontLayout>
        }
      />
      <Route
        path="/checkout"
        element={
          <StorefrontLayout>
            <CheckoutPage />
          </StorefrontLayout>
        }
      />

      <Route path="/admin/login" element={<AdminLoginPage />} />
      <Route
        path="/admin/cakes"
        element={
          <RequireAuth>
            <AdminCakesPage />
          </RequireAuth>
        }
      />
      <Route
        path="/admin/orders"
        element={
          <RequireAuth>
            <AdminOrdersPage />
          </RequireAuth>
        }
      />
    </Routes>
  );
}
