
import React from 'react';
import { Link } from 'react-router-dom';
import { Book } from '../../types';
import StarRating from '../shared/StarRating';
import { useAppDispatch } from '../../contexts/AppContext';

interface BookCardProps {
  book: Book;
}

const BookCard: React.FC<BookCardProps> = ({ book }) => {
  const dispatch = useAppDispatch();
  const averageRating = book.reviews.length > 0
    ? book.reviews.reduce((acc, review) => acc + review.rating, 0) / book.reviews.length
    : 0;
  
  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    dispatch({ type: 'ADD_TO_CART', payload: book });
  };

  return (
    <Link to={`/book/${book.id}`} className="group block">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-2xl flex flex-col h-full">
        <img src={book.coverImage} alt={book.title} className="w-full h-64 object-cover" />
        <div className="p-4 flex flex-col flex-grow">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white truncate group-hover:text-indigo-500 transition-colors">{book.title}</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{book.author}</p>
          <div className="flex items-center mb-2">
            <StarRating rating={averageRating} size="sm" />
            <span className="text-xs text-gray-500 ml-2">({book.reviews.length})</span>
          </div>
          <div className="mt-auto flex justify-between items-center">
            <p className="text-xl font-semibold text-indigo-600 dark:text-indigo-400">${book.price.toFixed(2)}</p>
            <button 
              onClick={handleAddToCart}
              className="bg-indigo-500 text-white px-3 py-1 rounded-md text-sm font-medium hover:bg-indigo-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-transform transform hover:scale-110 z-10"
            >
              Add
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default BookCard;
