
import React, { useState } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { useAppState, useAppDispatch } from '../../contexts/AppContext';
import StarRating from '../shared/StarRating';

const BookDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { books, currentUser } = useAppState();
  const dispatch = useAppDispatch();

  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');

  const book = books.find(b => b.id === Number(id));

  if (!book) {
    return <Navigate to="/" />;
  }

  const averageRating = book.reviews.length > 0
    ? book.reviews.reduce((acc, review) => acc + review.rating, 0) / book.reviews.length
    : 0;
  
  const handleAddToCart = () => {
    dispatch({ type: 'ADD_TO_CART', payload: book });
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (rating > 0 && comment && currentUser) {
      const newReview = {
        userId: currentUser.id,
        userEmail: currentUser.email,
        rating,
        comment,
      };
      dispatch({ type: 'ADD_REVIEW', payload: { bookId: book.id, review: newReview } });
      setRating(0);
      setComment('');
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6 md:p-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1">
          <img src={book.coverImage} alt={book.title} className="w-full h-auto object-cover rounded-lg shadow-md" />
        </div>
        <div className="md:col-span-2 space-y-4">
          <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white">{book.title}</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">by {book.author}</p>
          <div className="flex items-center gap-2">
            <StarRating rating={averageRating} />
            <span className="text-gray-600 dark:text-gray-400">({book.reviews.length} reviews)</span>
          </div>
          <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed">{book.description}</p>
          <div className="flex items-center justify-between pt-4">
            <p className="text-3xl font-bold text-indigo-600 dark:text-indigo-400">${book.price.toFixed(2)}</p>
            <button onClick={handleAddToCart} className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-lg shadow-lg transition-transform transform hover:scale-105">
              Add to Cart
            </button>
          </div>
        </div>
      </div>
      <div className="mt-12">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Reviews</h2>
        <div className="space-y-6">
          {book.reviews.length > 0 ? book.reviews.map((review, index) => (
            <div key={index} className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
              <div className="flex items-center mb-2">
                <StarRating rating={review.rating} size="sm" />
                <p className="ml-4 font-semibold text-gray-800 dark:text-white">{review.userEmail}</p>
              </div>
              <p className="text-gray-600 dark:text-gray-300">{review.comment}</p>
            </div>
          )) : <p className="text-gray-500 dark:text-gray-400">No reviews yet. Be the first to write one!</p>}
        </div>
      </div>
       {currentUser && (
        <div className="mt-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Write a Review</h2>
          <form onSubmit={handleReviewSubmit} className="bg-gray-50 dark:bg-gray-700 p-6 rounded-lg space-y-4">
            <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Your Rating</label>
                <StarRating rating={rating} setRating={setRating} />
            </div>
            <div>
                 <label htmlFor="comment" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Your Comment</label>
                 <textarea
                    id="comment"
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    rows={4}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 dark:bg-gray-600 dark:border-gray-500 dark:text-white"
                    required
                 />
            </div>
            <button type="submit" className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-lg transition-colors">
                Submit Review
            </button>
          </form>
        </div>
       )}
    </div>
  );
};

export default BookDetail;
