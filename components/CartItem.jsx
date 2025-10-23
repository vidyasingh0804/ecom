'use client';

import { removeFromCart, updateQuantity } from '../lib/cart';

export default function CartItem({ item, onCartUpdate }) {
  const handleQuantityChange = (newQuantity) => {
    if (newQuantity < 1) {
      handleRemove();
    } else {
      updateQuantity(item.id, newQuantity);
      onCartUpdate();
    }
  };

  const handleRemove = () => {
    removeFromCart(item.id);
    onCartUpdate();
  };

  return (
    <div className="flex items-center space-x-4 bg-white p-4 rounded-lg shadow-sm border">
      <img 
        src={item.image} 
        alt={item.name}
        className="w-16 h-16 object-cover rounded-md"
      />
      <div className="flex-1">
        <h3 className="text-lg font-semibold text-gray-900">
          {item.name}
        </h3>
        <p className="text-gray-600">
          ₹{item.price} each
        </p>
      </div>
      <div className="flex items-center space-x-2">
        <button
          onClick={() => handleQuantityChange(item.quantity - 1)}
          className="w-8 h-8 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center"
        >
          -
        </button>
        <span className="w-8 text-center font-medium">
          {item.quantity}
        </span>
        <button
          onClick={() => handleQuantityChange(item.quantity + 1)}
          className="w-8 h-8 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center"
        >
          +
        </button>
      </div>
      <div className="text-right">
        <p className="text-lg font-bold text-gray-900">
          ₹{(item.price * item.quantity).toFixed(2)}
        </p>
        <button
          onClick={handleRemove}
          className="text-red-600 hover:text-red-800 text-sm mt-1"
        >
          Remove
        </button>
      </div>
    </div>
  );
}
