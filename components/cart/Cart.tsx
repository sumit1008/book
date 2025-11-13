import React from 'react';
import { useAppState, useAppDispatch } from '../../contexts/AppContext';
import { Link } from 'react-router-dom';

// Since we are using a CDN, we declare the jspdf types for TypeScript
declare const jspdf: any;


const Cart: React.FC = () => {
  const { cart, currentUser } = useAppState();
  const dispatch = useAppDispatch();

  const handleQuantityChange = (bookId: number, quantity: number) => {
    dispatch({ type: 'UPDATE_CART_QUANTITY', payload: { bookId, quantity } });
  };
  
  const handleRemove = (bookId: number) => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: bookId });
  };

  const handleCheckout = () => {
    const doc = new jspdf.jsPDF();
    
    // Header
    doc.setFontSize(22);
    doc.text('Invoice', 14, 22);
    doc.setFontSize(12);
    doc.text('React Bookstore', 14, 32);

    // Invoice Info
    doc.setFontSize(10);
    doc.text(`Invoice #: ${Date.now()}`, 150, 22);
    doc.text(`Date: ${new Date().toLocaleDateString()}`, 150, 28);
    
    if (currentUser) {
        doc.text(`Bill To: ${currentUser.email}`, 14, 45);
    }

    // Table
    const tableColumn = ["Item", "Author", "Quantity", "Unit Price", "Total"];
    const tableRows: (string | number)[][] = [];

    cart.forEach(item => {
        const itemData = [
            item.title,
            item.author,
            item.quantity,
            `$${item.price.toFixed(2)}`,
            `$${(item.price * item.quantity).toFixed(2)}`
        ];
        tableRows.push(itemData);
    });

    doc.autoTable({
        head: [tableColumn],
        body: tableRows,
        startY: 55
    });

    const finalY = (doc as any).autoTable.previous.finalY;

    // Totals
    const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const gst = subtotal * 0.18;
    const grandTotal = subtotal + gst;

    doc.setFontSize(12);
    doc.text(`Subtotal: $${subtotal.toFixed(2)}`, 140, finalY + 15);
    doc.text(`GST (18%): $${gst.toFixed(2)}`, 140, finalY + 22);
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text(`Grand Total: $${grandTotal.toFixed(2)}`, 140, finalY + 30);
    
    // Footer
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text('Thank you for your purchase!', 14, doc.internal.pageSize.height - 10);


    // Save the PDF
    doc.save(`invoice-${Date.now()}.pdf`);

    // In a real app, this would redirect to a payment gateway
    alert('Thank you for your purchase! Your invoice has been downloaded.');
    dispatch({ type: 'CLEAR_CART' });
  }

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 md:p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Your Shopping Cart</h1>
      {cart.length === 0 ? (
        <div className="text-center py-10">
          <p className="text-xl text-gray-600 dark:text-gray-400">Your cart is empty.</p>
           <Link to="/" className="mt-4 inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-lg transition-colors">
                Continue Shopping
            </Link>
        </div>
      ) : (
        <div>
          <div className="divide-y divide-gray-200 dark:divide-gray-700">
            {cart.map(item => (
              <div key={item.id} className="py-4 flex flex-col sm:flex-row items-center justify-between">
                <div className="flex items-center mb-4 sm:mb-0">
                  <img src={item.coverImage} alt={item.title} className="w-16 h-24 object-cover rounded-md mr-4" />
                  <div>
                    <h2 className="text-lg font-semibold text-gray-800 dark:text-white">{item.title}</h2>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{item.author}</p>
                     <p className="text-sm text-gray-600 dark:text-gray-300">${item.price.toFixed(2)}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <input
                    type="number"
                    min="1"
                    value={item.quantity}
                    onChange={(e) => handleQuantityChange(item.id, parseInt(e.target.value, 10))}
                    className="w-16 text-center border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  />
                  <p className="w-20 text-right font-semibold text-gray-800 dark:text-white">${(item.price * item.quantity).toFixed(2)}</p>
                  <button onClick={() => handleRemove(item.id)} className="text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300">
                    &times;
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700 flex flex-col items-end">
             <div className="text-2xl font-bold text-gray-900 dark:text-white">
                Subtotal: ${subtotal.toFixed(2)}
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400">Shipping and taxes calculated at checkout.</p>
            <button onClick={handleCheckout} className="mt-4 bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg shadow-lg transition-transform transform hover:scale-105">
                Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;