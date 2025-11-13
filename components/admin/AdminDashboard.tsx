
import React, { useState } from 'react';
import { useAppState, useAppDispatch } from '../../contexts/AppContext';
import { Book } from '../../types';

const emptyBook: Omit<Book, 'id' | 'reviews'> = {
    title: '',
    author: '',
    price: 0,
    coverImage: '',
    description: '',
};

const BookForm: React.FC<{ book?: Book | null; onSave: (book: Omit<Book, 'id' | 'reviews'> | Book) => void; onCancel: () => void }> = ({ book, onSave, onCancel }) => {
    const [formData, setFormData] = useState(book || emptyBook);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: name === 'price' ? parseFloat(value) : value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(formData);
    };

    return (
         <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
            <div className="bg-white dark:bg-gray-800 rounded-lg p-8 w-full max-w-lg">
                <h2 className="text-2xl font-bold mb-4">{book ? 'Edit Book' : 'Add New Book'}</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                     <div>
                        <label className="block text-sm font-medium">Title</label>
                        <input type="text" name="title" value={formData.title} onChange={handleChange} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 dark:bg-gray-700 dark:border-gray-600" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium">Author</label>
                        <input type="text" name="author" value={formData.author} onChange={handleChange} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 dark:bg-gray-700 dark:border-gray-600" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium">Price</label>
                        <input type="number" name="price" step="0.01" value={formData.price} onChange={handleChange} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 dark:bg-gray-700 dark:border-gray-600" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium">Cover Image URL</label>
                        <input type="text" name="coverImage" value={formData.coverImage} onChange={handleChange} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 dark:bg-gray-700 dark:border-gray-600" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium">Description</label>
                        <textarea name="description" value={formData.description} onChange={handleChange} required rows={4} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 dark:bg-gray-700 dark:border-gray-600" />
                    </div>
                    <div className="flex justify-end gap-4 pt-4">
                        <button type="button" onClick={onCancel} className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded">Cancel</button>
                        <button type="submit" className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded">Save</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

const AdminDashboard: React.FC = () => {
    const { books } = useAppState();
    const dispatch = useAppDispatch();
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingBook, setEditingBook] = useState<Book | null>(null);

    const handleAddBook = () => {
        setEditingBook(null);
        setIsFormOpen(true);
    };

    const handleEditBook = (book: Book) => {
        setEditingBook(book);
        setIsFormOpen(true);
    };
    
    const handleDeleteBook = (bookId: number) => {
        if(window.confirm('Are you sure you want to delete this book?')) {
            dispatch({ type: 'REMOVE_BOOK', payload: bookId });
        }
    };

    const handleSaveBook = (bookData: Omit<Book, 'id' | 'reviews'> | Book) => {
        if ('id' in bookData) {
            dispatch({ type: 'UPDATE_BOOK', payload: bookData });
        } else {
            const newBook: Book = {
                ...bookData,
                id: Date.now(),
                reviews: [],
            };
            dispatch({ type: 'ADD_BOOK', payload: newBook });
        }
        setIsFormOpen(false);
        setEditingBook(null);
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold">Admin Dashboard</h1>
                <button onClick={handleAddBook} className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-lg shadow">
                    Add New Book
                </button>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-x-auto">
                <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                        <tr>
                            <th scope="col" className="px-6 py-3">Title</th>
                            <th scope="col" className="px-6 py-3">Author</th>
                            <th scope="col" className="px-6 py-3">Price</th>
                            <th scope="col" className="px-6 py-3 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {books.map(book => (
                            <tr key={book.id} className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
                                <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                                    {book.title}
                                </th>
                                <td className="px-6 py-4">{book.author}</td>
                                <td className="px-6 py-4">${book.price.toFixed(2)}</td>
                                <td className="px-6 py-4 text-right space-x-2">
                                    <button onClick={() => handleEditBook(book)} className="font-medium text-indigo-600 dark:text-indigo-500 hover:underline">Edit</button>
                                    <button onClick={() => handleDeleteBook(book.id)} className="font-medium text-red-600 dark:text-red-500 hover:underline">Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {isFormOpen && <BookForm book={editingBook} onSave={handleSaveBook} onCancel={() => setIsFormOpen(false)} />}
        </div>
    );
};

export default AdminDashboard;
