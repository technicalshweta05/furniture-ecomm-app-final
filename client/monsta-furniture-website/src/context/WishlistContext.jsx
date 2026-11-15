"use client";

import { createContext, useContext, useMemo, useState } from "react";

const WishlistContext = createContext();

export function WishlistProvider({ children }) {
  const [wishlistItems, setWishlistItems] = useState([]);

  // Toggle Wishlist
  const toggleWishlist = (product) => {
    const exists = wishlistItems.find(
      (item) => item.id === product.id
    );

    if (exists) {
      setWishlistItems(
        wishlistItems.filter(
          (item) => item.id !== product.id
        )
      );
    } else {
      setWishlistItems([
        ...wishlistItems,
        product,
      ]);
    }
  };

  // Check if product exists
  const isInWishlist = (id) => {
    return wishlistItems.some(
      (item) => item.id === id
    );
  };

  // Remove Product
  const removeFromWishlist = (id) => {
    setWishlistItems(
      wishlistItems.filter(
        (item) => item.id !== id
      )
    );
  };

  // Clear Wishlist
  const clearWishlist = () => {
    setWishlistItems([]);
  };

  // Wishlist Count
  const wishlistCount = useMemo(() => {
    return wishlistItems.length;
  }, [wishlistItems]);

  return (
    <WishlistContext.Provider
      value={{
        wishlistItems,
        wishlistCount,
        toggleWishlist,
        removeFromWishlist,
        clearWishlist,
        isInWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export const useWishlist = () => useContext(WishlistContext);