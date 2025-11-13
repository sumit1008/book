
import React from 'react';
// FIX: Corrected typo from 'react-outer-dom' to 'react-router-dom'.
import { NavLink, Link } from 'react-router-dom';
import { useAppState, useAppDispatch } from '../../contexts/AppContext';
import { UserRole } from '../../types';

const ShoppingCartIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
);

const BookIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
    </svg>
);


const Header: React.FC = () => {
  const { currentUser, cart } = useAppState();
  const dispatch = useAppDispatch();

  const handleLogout = () => {
    dispatch({ type: 'LOGOUT' });
  };
  
  const activeLinkStyle = {
    color: '#6366f1', // indigo-500
    textDecoration: 'underline',
  };

  const totalCartItems = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <header className="bg-white dark:bg-gray-800 shadow-md sticky top-0 z-50">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center gap-2">
              <BookIcon />
              <span className="text-xl font-bold text-gray-800 dark:text-white">React Bookstore</span>
            </Link>
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                 <NavLink 
                    to="/" 
                    className="text-gray-600 dark:text-gray-300 hover:text-indigo-500 dark:hover:text-indigo-400 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                    style={({ isActive }) => isActive ? activeLinkStyle : {}}
                 >
                    Books
                 </NavLink>
                {currentUser?.role === UserRole.ADMIN && (
                   <NavLink 
                      to="/admin" 
                      className="text-gray-600 dark:text-gray-300 hover:text-indigo-500 dark:hover:text-indigo-400 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                      style={({ isActive }) => isActive ? activeLinkStyle : {}}
                   >
                      Admin Dashboard
                   </NavLink>
                )}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4">
             <Link to="/cart" className="relative text-gray-600 dark:text-gray-300 hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors">
                <ShoppingCartIcon />
                {totalCartItems > 0 && (
                    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">{totalCartItems}</span>
                )}
            </Link>
            {currentUser ? (
              <>
                <span className="text-sm hidden sm:block">Welcome, {currentUser.email}</span>
                <button onClick={handleLogout} className="bg-indigo-500 hover:bg-indigo-600 text-white px-3 py-2 rounded-md text-sm font-medium transition-colors">
                  Logout
                </button>
              </>
            ) : (
              <div className="flex items-center gap-2">
                 <Link to="/login" className="text-gray-600 dark:text-gray-300 hover:text-indigo-500 dark:hover:text-indigo-400 px-3 py-2 rounded-md text-sm font-medium transition-colors">
                    Login
                </Link>
                 <Link to="/register" className="bg-indigo-500 hover:bg-indigo-600 text-white px-3 py-2 rounded-md text-sm font-medium transition-colors">
                    Register
                </Link>
              </div>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;