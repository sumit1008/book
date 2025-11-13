
import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useAppState } from './contexts/AppContext';
import { UserRole } from './types';
import Header from './components/shared/Header';
import BookList from './components/books/BookList';
import BookDetail from './components/books/BookDetail';
import Login from './components/auth/Login';
import Register from './components/auth/Register';
import Cart from './components/cart/Cart';
import AdminDashboard from './components/admin/AdminDashboard';

interface ProtectedRouteProps {
  // FIX: Changed type from React.ReactElement to React.ReactNode for better flexibility.
  children: React.ReactNode;
  roles?: UserRole[];
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, roles }) => {
    const { currentUser } = useAppState();

    if (!currentUser) {
        return <Navigate to="/login" replace />;
    }

    if (roles && !roles.includes(currentUser.role)) {
        return <Navigate to="/" replace />;
    }

    return <>{children}</>;
};

const AppContent: React.FC = () => {
  return (
    <HashRouter>
      <div className="flex flex-col min-h-screen text-gray-800 dark:text-gray-200">
        <Header />
        <main className="flex-grow container mx-auto p-4 md:p-6">
          <Routes>
            <Route path="/" element={<BookList />} />
            <Route path="/book/:id" element={<BookDetail />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/cart" element={
              <ProtectedRoute>
                <Cart />
              </ProtectedRoute>
            } />
            <Route path="/admin" element={
              <ProtectedRoute roles={[UserRole.ADMIN]}>
                <AdminDashboard />
              </ProtectedRoute>
            } />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
        <footer className="bg-white dark:bg-gray-800 shadow mt-auto">
            <div className="container mx-auto p-4 text-center text-gray-600 dark:text-gray-400">
                &copy; {new Date().getFullYear()} React Bookstore. All rights reserved.
            </div>
        </footer>
      </div>
    </HashRouter>
  );
};


const App: React.FC = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;