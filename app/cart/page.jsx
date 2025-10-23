'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getCart, getCartTotal, clearCart } from '../../lib/cart';
import CartItem from '../../components/CartItem';

export default function CartPage() {
  const [cart, setCart] = useState([]);
  const [total, setTotal] = useState(0);
  const router = useRouter();

  useEffect(() => {
    const cartItems = getCart();
    setCart(cartItems);
    setTotal(getCartTotal());
  }, []);

  const handleCartUpdate = () => {
    const cartItems = getCart();
    setCart(cartItems);
    setTotal(getCartTotal());
  };

  const handlePayNow = () => {
    clearCart();
    router.push('/success');
  };

  if (cart.length === 0) {
    return (
      <div className="text-center py-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Your Cart is Empty
        </h1>
        <p className="text-gray-600 mb-8">
          Add some products to your cart to get started!
        </p>
        <a
          href="/"
          className="inline-block bg-blue-600 text-white py-3 px-6 rounded-md hover:bg-blue-700 transition-colors font-medium"
        >
          Continue Shopping
        </a>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-8">
        Shopping Cart
      </h1>
      
      <div className="space-y-4 mb-8">
        {cart.map((item) => (
          <CartItem 
            key={item.id} 
            item={item} 
            onCartUpdate={handleCartUpdate}
          />
        ))}
      </div>
      
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">
            Total: ₹{total.toFixed(2)}
          </h2>
        </div>
        
        <button
          onClick={handlePayNow}
          className="w-full bg-green-600 text-white py-3 px-6 rounded-md hover:bg-green-700 transition-colors font-medium text-lg"
        >
          Pay Now
        </button>
      </div>
    </div>
  );
}
