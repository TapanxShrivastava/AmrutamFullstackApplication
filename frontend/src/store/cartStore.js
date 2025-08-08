import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import toast from 'react-hot-toast';

const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      isLoading: false,

      get totalItems() {
        return get().items.reduce((total, item) => total + item.quantity, 0);
      },

      get subtotal() {
        return get().items.reduce((total, item) => {
          const price = item.discount > 0 
            ? item.price - (item.price * item.discount / 100)
            : item.price;
          return total + (price * item.quantity);
        }, 0);
      },

      get total() {
        return get().subtotal;
      },

      addItem: (product, quantity = 1) => {
        const { items } = get();
        const existingItem = items.find(item => item._id === product._id);

        if (existingItem) {
          const updatedItems = items.map(item =>
            item._id === product._id
              ? { ...item, quantity: item.quantity + quantity }
              : item
          );
          set({ items: updatedItems });
          toast.success(`Updated ${product.name} quantity`);
        } else {
          const newItem = {
            _id: product._id,
            name: product.name,
            price: product.price,
            discount: product.discount || 0,
            image: product.images?.[0]?.url || '',
            weight: product.weight,
            quantity,
            stock: product.stock,
          };
          set({ items: [...items, newItem] });
          toast.success(`${product.name} added to cart`);
        }
      },

      removeItem: (productId) => {
        const { items } = get();
        const item = items.find(item => item._id === productId);
        const updatedItems = items.filter(item => item._id !== productId);
        set({ items: updatedItems });
        toast.success(`${item?.name} removed from cart`);
      },

      updateQuantity: (productId, quantity) => {
        const { items } = get();
        if (quantity <= 0) {
          get().removeItem(productId);
          return;
        }

        const updatedItems = items.map(item =>
          item._id === productId
            ? { ...item, quantity }
            : item
        );
        set({ items: updatedItems });
      },

      clearCart: () => {
        set({ items: [] });
        toast.success('Cart cleared');
      },

      isInCart: (productId) => {
        return get().items.some(item => item._id === productId);
      },

      getItemQuantity: (productId) => {
        const item = get().items.find(item => item._id === productId);
        return item ? item.quantity : 0;
      },

      validateCart: () => {
        const { items } = get();
        const errors = [];

        items.forEach(item => {
          if (item.quantity > item.stock) {
            errors.push(`${item.name} - Only ${item.stock} available`);
          }
        });

        return errors;
      },

      getCartItems: () => {
        return get().items.map(item => ({
          product: item._id,
          quantity: item.quantity,
        }));
      },

      loadFromOrder: (orderItems) => {
        const items = orderItems.map(item => ({
          _id: item.product._id,
          name: item.name,
          price: item.price,
          discount: item.discount || 0,
          image: item.image,
          weight: item.weight,
          quantity: item.quantity,
          stock: 999,
        }));
        set({ items });
      },
    }),
    {
      name: 'cart-storage',
      partialize: (state) => ({
        items: state.items,
      }),
    }
  )
);

export default useCartStore; 