import { createContext, useEffect, useState } from "react";

export const WishlistContext = createContext();

function WishlistProvider({ children }) {
  const [wishlist, setWishlist] = useState(() => {
    const savedWishlist = localStorage.getItem("wishlist");

    return savedWishlist ? JSON.parse(savedWishlist) : [];
  });

  // Wishlist ko browser me save karega
  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  const addToWishlist = (event) => {
    setWishlist((prevWishlist) => {
      const alreadyExists = prevWishlist.some(
        (item) =>
          item.id === event.id &&
          item.title === event.title
      );

      if (alreadyExists) {
        return prevWishlist;
      }

      return [...prevWishlist, event];
    });
  };

  const removeFromWishlist = (id, title) => {
    setWishlist((prevWishlist) =>
      prevWishlist.filter(
        (item) =>
          !(item.id === id && item.title === title)
      )
    );
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        addToWishlist,
        removeFromWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export default WishlistProvider;