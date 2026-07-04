import { createContext, useContext } from 'react';
import { toast } from 'sonner';
import { useLocalStorage } from '../hooks/useLocalStorage.js';
import { SEED_PRODUCTS, mockReviews, mockOrders, mockMessages } from '../data/products.js';

const StoreCtx = createContext({});

export function StoreProvider({ children }) {
  const [products, setProducts] = useLocalStorage('elite_products', SEED_PRODUCTS);
  const [cart, setCart] = useLocalStorage('elite_cart', []);
  const [wishlist, setWishlist] = useLocalStorage('elite_wishlist', []);
  const [compare, setCompare] = useLocalStorage('elite_compare', []);
  const [orders] = useLocalStorage('elite_orders', mockOrders);
  const [reviews, setReviews] = useLocalStorage('elite_reviews', mockReviews);
  const [messages, setMessages] = useLocalStorage('elite_messages', mockMessages);

  const addToCart = (id) => {
    setCart(c => {
      const found = c.find(x => x.productId === id);
      if (found) return c.map(x => x.productId === id ? { ...x, qty: x.qty + 1 } : x);
      return [...c, { productId: id, qty: 1 }];
    });
    toast.success('Added to cart');
  };

  const toggleWishlist = (id) => {
    setWishlist(w => w.includes(id) ? w.filter(x => x !== id) : [...w, id]);
  };

  const toggleCompare = (id) => {
    setCompare(cs => cs.includes(id) ? cs.filter(x => x !== id) : cs.length >= 3 ? cs : [...cs, id]);
  };

  return (
    <StoreCtx.Provider value={{
      products, setProducts,
      cart, setCart, addToCart,
      wishlist, toggleWishlist,
      compare, toggleCompare,
      orders,
      reviews, setReviews,
      messages, setMessages,
    }}>
      {children}
    </StoreCtx.Provider>
  );
}

export const useStore = () => useContext(StoreCtx);
