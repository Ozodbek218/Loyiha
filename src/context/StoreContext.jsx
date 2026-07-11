import { createContext, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { useLocalStorage } from '../hooks/useLocalStorage.js';
import { SEED_PRODUCTS, mockReviews, mockOrders, mockMessages } from '../data/products.js';
import { useAuth } from './AuthContext.jsx';

const StoreCtx = createContext({});

const mergeCartItems = (existing, incoming) => {
  const merged = [...existing];
  incoming.forEach(item => {
    const found = merged.find(x => x.productId === item.productId);
    if (found) {
      merged[merged.indexOf(found)] = { ...found, qty: found.qty + item.qty };
    } else {
      merged.push(item);
    }
  });
  return merged;
};

const mergeIds = (existing, incoming) => {
  const merged = [...existing];
  incoming.forEach(item => {
    if (!merged.includes(item)) merged.push(item);
  });
  return merged;
};

export function StoreProvider({ children }) {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [products, setProducts] = useLocalStorage('elite_products', SEED_PRODUCTS);

  useEffect(() => {
    if (products.length < SEED_PRODUCTS.length) {
      setProducts(SEED_PRODUCTS);
    }
  }, []);

  const [cart, setCart] = useLocalStorage('elite_cart', []);
  const [wishlist, setWishlist] = useLocalStorage('elite_wishlist', []);
  const [compare, setCompare] = useLocalStorage('elite_compare', []);
  const [guestCart, setGuestCart] = useLocalStorage('elite_guest_cart', []);
  const [guestWishlist, setGuestWishlist] = useLocalStorage('elite_guest_wishlist', []);
  const [guestCompare, setGuestCompare] = useLocalStorage('elite_guest_compare', []);
  const [orders, setOrders] = useLocalStorage('elite_orders', mockOrders);
  const [reviews, setReviews] = useLocalStorage('elite_reviews', mockReviews);
  const [messages, setMessages] = useLocalStorage('elite_messages', mockMessages);
//

  useEffect(() => {
  if (!user) {
    setCart([]);
    setWishlist([]);
    setCompare([]);
  }
}, [user]);

  const logout = () => {
  localStorage.removeItem("currentUser");
  localStorage.removeItem("cart");
  localStorage.removeItem("likedItems");
  localStorage.clear();

  setUser(null);
  setCart([]);
  setLikedItems([]);
};

useEffect(() => {
  if (!user) return;

  localStorage.setItem(`cart_${user.id}`, JSON.stringify(cart));
  localStorage.setItem(`liked_${user.id}`, JSON.stringify(wishlist));
}, [user, cart, wishlist]);
//
  useEffect(() => {
    if (!user) return;
    if (guestCart.length || guestWishlist.length || guestCompare.length) {
      setCart(prev => mergeCartItems(prev, guestCart));
      setWishlist(prev => mergeIds(prev, guestWishlist));
      setCompare(prev => mergeIds(prev, guestCompare));
      setGuestCart([]);
      setGuestWishlist([]);
      setGuestCompare([]);
      toast.success('Your saved cart and favorites have been synced.');
    }
  }, [user?.id]);

  const addToCart = (id) => {
    if (user?.role === 'admin') {
      toast.error('Siz adminsiz');
      return;
    }
    if (!user) {
      setGuestCart(c => {
        const found = c.find(x => x.productId === id);
        if (found) return c.map(x => x.productId === id ? { ...x, qty: x.qty + 1 } : x);
        return [...c, { productId: id, qty: 1 }];
      });
      toast.error('Please sign in first to add items to your cart. They will sync after login.');
      navigate('/login');
      return;
    }

    setCart(c => {
      const found = c.find(x => x.productId === id);
      if (found) return c.map(x => x.productId === id ? { ...x, qty: x.qty + 1 } : x);
      return [...c, { productId: id, qty: 1 }];
    });
    toast.success('Added to cart');
  };

  const toggleWishlist = (id) => {
    if (user?.role === 'admin') {
      toast.error('Siz adminsiz');
      return;
    }
    if (!user) {
      setGuestWishlist(w => w.includes(id) ? w.filter(x => x !== id) : [...w, id]);
      toast.error('Please sign in first to save favorites. They will sync after login.');
      navigate('/login');
      return;
    }
    setWishlist(w => w.includes(id) ? w.filter(x => x !== id) : [...w, id]);
  };

  const toggleCompare = (id) => {
    if (user?.role === 'admin') {
      toast.error('Siz adminsiz');
      return;
    }
    if (!user) {
      setGuestCompare(cs => cs.includes(id) ? cs.filter(x => x !== id) : cs.length >= 3 ? cs : [...cs, id]);
      toast.error('Please sign in first to compare items. They will sync after login.');
      navigate('/login');
      return;
    }
    setCompare(cs => cs.includes(id) ? cs.filter(x => x !== id) : cs.length >= 3 ? cs : [...cs, id]);
  };

  const placeOrder = (form, cartItems, total) => {
    if (user?.role === 'admin') {
      toast.error('Siz adminsiz');
      return;
    }
    const newOrder = {
      id: `ED-${1043 + orders.length}`,
      date: new Date().toISOString().slice(0, 10),
      total,
      status: 'pending',
      items: cartItems.map(x => ({ productId: x.productId, qty: x.qty })),
      customer: form.name,
      phone: form.phone,
      address: form.address,
      note: form.note,
    };
    setOrders(prev => [newOrder, ...prev]);
    setCart([]);
    toast.success('Buyurtma qabul qilindi!');
  };

  return (
    <StoreCtx.Provider value={{
      products, setProducts,
      cart, setCart, addToCart,
      wishlist, toggleWishlist,
      compare, toggleCompare,
      orders, setOrders, placeOrder,
      reviews, setReviews,
      messages, setMessages,
    }}>
      {children}
    </StoreCtx.Provider>
  );
}

export const useStore = () => useContext(StoreCtx);

