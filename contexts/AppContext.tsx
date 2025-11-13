
import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { User, Book, CartItem } from '../types';
import { initialUsers, initialBooks } from '../data/db';

interface AppState {
  users: User[];
  books: Book[];
  cart: CartItem[];
  currentUser: User | null;
}

type AppAction =
  | { type: 'LOGIN'; payload: User }
  | { type: 'LOGOUT' }
  | { type: 'REGISTER'; payload: User }
  | { type: 'ADD_BOOK'; payload: Book }
  | { type: 'UPDATE_BOOK'; payload: Book }
  | { type: 'REMOVE_BOOK'; payload: number }
  | { type: 'ADD_TO_CART'; payload: Book }
  | { type: 'UPDATE_CART_QUANTITY'; payload: { bookId: number; quantity: number } }
  | { type: 'REMOVE_FROM_CART'; payload: number }
  | { type: 'CLEAR_CART' }
  | { type: 'ADD_REVIEW'; payload: { bookId: number; review: Book['reviews'][0] } };

const AppStateContext = createContext<AppState | undefined>(undefined);
const AppDispatchContext = createContext<React.Dispatch<AppAction> | undefined>(undefined);

const appReducer = (state: AppState, action: AppAction): AppState => {
  switch (action.type) {
    case 'LOGIN':
      return { ...state, currentUser: action.payload };
    case 'LOGOUT':
      return { ...state, currentUser: null, cart: [] };
    case 'REGISTER':
      return { ...state, users: [...state.users, action.payload] };
    case 'ADD_BOOK':
      return { ...state, books: [...state.books, action.payload] };
    case 'UPDATE_BOOK':
        return {
            ...state,
            books: state.books.map(b => b.id === action.payload.id ? action.payload : b)
        };
    case 'REMOVE_BOOK':
        return {
            ...state,
            books: state.books.filter(b => b.id !== action.payload)
        };
    case 'ADD_TO_CART': {
        const existingItem = state.cart.find(item => item.id === action.payload.id);
        if (existingItem) {
            return {
                ...state,
                cart: state.cart.map(item => item.id === action.payload.id ? { ...item, quantity: item.quantity + 1 } : item)
            };
        }
        return { ...state, cart: [...state.cart, { ...action.payload, quantity: 1 }] };
    }
    case 'UPDATE_CART_QUANTITY': {
        return {
            ...state,
            cart: state.cart.map(item => item.id === action.payload.bookId ? { ...item, quantity: action.payload.quantity } : item)
                      .filter(item => item.quantity > 0)
        }
    }
    case 'REMOVE_FROM_CART': {
        return {
            ...state,
            cart: state.cart.filter(item => item.id !== action.payload)
        }
    }
    case 'CLEAR_CART':
      return { ...state, cart: [] };
    case 'ADD_REVIEW': {
      return {
        ...state,
        books: state.books.map(book =>
          book.id === action.payload.bookId
            ? { ...book, reviews: [...book.reviews, action.payload.review] }
            : book
        ),
      };
    }
    default:
      return state;
  }
};


const getInitialState = (): AppState => {
    try {
        const persistedState = localStorage.getItem('bookstoreState');
        if (persistedState) {
            return JSON.parse(persistedState);
        }
    } catch (error) {
        console.error("Could not load state from localStorage", error);
    }

    return {
        users: initialUsers,
        books: initialBooks,
        cart: [],
        currentUser: null,
    };
};


export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(appReducer, getInitialState());

  useEffect(() => {
    try {
        localStorage.setItem('bookstoreState', JSON.stringify(state));
    } catch (error) {
        console.error("Could not save state to localStorage", error);
    }
  }, [state]);

  return (
    <AppStateContext.Provider value={state}>
      <AppDispatchContext.Provider value={dispatch}>
        {children}
      </AppDispatchContext.Provider>
    </AppStateContext.Provider>
  );
};

export const useAppState = () => {
  const context = useContext(AppStateContext);
  if (context === undefined) {
    throw new Error('useAppState must be used within an AppProvider');
  }
  return context;
};

export const useAppDispatch = () => {
  const context = useContext(AppDispatchContext);
  if (context === undefined) {
    throw new Error('useAppDispatch must be used within an AppProvider');
  }
  return context;
};
