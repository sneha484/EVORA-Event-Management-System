import { useContext } from "react";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { WishlistContext } from "../context/WishlistContext";
import "./WishlistButton.css";

function WishlistButton({ item }) {
  const {
    wishlist,
    addToWishlist,
    removeFromWishlist,
  } = useContext(WishlistContext);

  // Item nahi mila toh button render mat karo
  if (!item) {
    return null;
  }

  const liked = wishlist.some(
    (wish) =>
      wish &&
      wish.id === item.id &&
      wish.title === item.title
  );

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (liked) {
      removeFromWishlist(item.id, item.title);
    } else {
      addToWishlist(item);
    }
  };

  return (
    <button
      className={`wishlist-btn ${liked ? "liked" : ""}`}
      onClick={handleWishlist}
      type="button"
      aria-label="Add to wishlist"
    >
      {liked ? <FaHeart /> : <FaRegHeart />}
    </button>
  );
}

export default WishlistButton;