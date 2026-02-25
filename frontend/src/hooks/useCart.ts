import { createContext, useContext, useState, useCallback, ReactNode, createElement } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { CartItem } from '../backend';

interface CartContextType {
  cartCount: number;
  cartItems: CartItem[];
  addToCart: (productId: bigint, quantity: bigint) => Promise<void>;
  isAddingToCart: boolean;
  refetchCart: () => void;
  isCartLoading: boolean;
}

const CartContext = createContext<CartContextType>({
  cartCount: 0,
  cartItems: [],
  addToCart: async () => {},
  isAddingToCart: false,
  refetchCart: () => {},
  isCartLoading: false,
});

export function CartProvider({ children }: { children: ReactNode }) {
  const { actor, isFetching } = useActor();
  const queryClient = useQueryClient();
  const [isAddingToCart, setIsAddingToCart] = useState(false);

  const { data: cartItems = [], refetch: refetchCart, isLoading: isCartLoading } = useQuery<CartItem[]>({
    queryKey: ['cart'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getCart();
    },
    enabled: !!actor && !isFetching,
  });

  const cartCount = cartItems.reduce((sum, item) => sum + Number(item.quantity), 0);

  const addToCartMutation = useMutation({
    mutationFn: async ({ productId, quantity }: { productId: bigint; quantity: bigint }) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.addToCart(productId, quantity);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cart'] });
    },
  });

  const addToCart = useCallback(
    async (productId: bigint, quantity: bigint) => {
      setIsAddingToCart(true);
      try {
        await addToCartMutation.mutateAsync({ productId, quantity });
      } finally {
        setIsAddingToCart(false);
      }
    },
    [addToCartMutation]
  );

  return createElement(CartContext.Provider, {
    value: { cartCount, cartItems, addToCart, isAddingToCart, refetchCart, isCartLoading },
    children,
  });
}

export function useCart() {
  return useContext(CartContext);
}
