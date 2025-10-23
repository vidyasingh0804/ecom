"use client";

import { useState, useEffect } from "react";
import { getCartItemCount } from "../lib/cart";
import "./globals.css";

export default function RootLayout({ children }) {
    const [cartCount, setCartCount] = useState(0);

    useEffect(() => {
        setCartCount(getCartItemCount());

        const handleStorageChange = () => {
            setCartCount(getCartItemCount());
        };

        window.addEventListener("storage", handleStorageChange);

        const handleCartUpdate = () => {
            setCartCount(getCartItemCount());
        };

        window.addEventListener("cartUpdated", handleCartUpdate);

        return () => {
            window.removeEventListener("storage", handleStorageChange);
            window.removeEventListener("cartUpdated", handleCartUpdate);
        };
    }, []);

    return (
        <html lang="en">
            <body className="bg-gray-50 min-h-screen">
                <header className="bg-white shadow-sm border-b">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex justify-between items-center py-4">
                            <h1 className="text-2xl font-bold text-gray-900">E-commerce Demo</h1>
                            <nav className="flex space-x-4">
                                <a href="/" className="text-gray-600 hover:text-gray-900">
                                    Products
                                </a>
                                <a
                                    href="/cart"
                                    className="text-gray-600 hover:text-gray-900 flex items-center"
                                >
                                    Cart
                                    {cartCount > 0 && (
                                        <span className="ml-1 bg-blue-600 text-white text-xs rounded-full px-2 py-1">
                                            {cartCount}
                                        </span>
                                    )}
                                </a>
                            </nav>
                        </div>
                    </div>
                </header>
                <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">{children}</main>
            </body>
        </html>
    );
}
