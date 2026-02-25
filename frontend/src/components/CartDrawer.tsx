import { useEffect, useState } from 'react';
import { X, ShoppingCart, Trash2, Loader2, PackageOpen } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetClose,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Skeleton } from '@/components/ui/skeleton';
import { useCart } from '../hooks/useCart';
import { useActor } from '../hooks/useActor';
import type { Product } from '../backend';

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
}

interface CartItemWithProduct {
  productId: bigint;
  quantity: number;
  product: Product | null;
  loading: boolean;
}

export default function CartDrawer({ open, onClose }: CartDrawerProps) {
  const { cartItems, cartCount, isCartLoading } = useCart();
  const { actor } = useActor();
  const [itemsWithProducts, setItemsWithProducts] = useState<CartItemWithProduct[]>([]);

  // Fetch product details for each cart item
  useEffect(() => {
    if (!open || !actor) return;

    const fetchProducts = async () => {
      // Initialize with loading state
      const initial: CartItemWithProduct[] = cartItems.map((item) => ({
        productId: item.productId,
        quantity: Number(item.quantity),
        product: null,
        loading: true,
      }));
      setItemsWithProducts(initial);

      // Fetch each product
      const results = await Promise.all(
        cartItems.map(async (item) => {
          try {
            const product = await actor.getProduct(item.productId);
            return {
              productId: item.productId,
              quantity: Number(item.quantity),
              product,
              loading: false,
            };
          } catch {
            return {
              productId: item.productId,
              quantity: Number(item.quantity),
              product: null,
              loading: false,
            };
          }
        })
      );
      setItemsWithProducts(results);
    };

    fetchProducts();
  }, [open, actor, cartItems]);

  const subtotal = itemsWithProducts.reduce((sum, item) => {
    if (!item.product) return sum;
    return sum + item.product.price * item.quantity;
  }, 0);

  const formatPrice = (price: number) =>
    new Intl.NumberFormat('en-AE', { style: 'currency', currency: 'AED' }).format(price);

  return (
    <Sheet open={open} onOpenChange={(isOpen) => { if (!isOpen) onClose(); }}>
      <SheetContent
        side="right"
        className="w-full sm:max-w-md bg-uae-near-black border-l border-white/10 text-white p-0 flex flex-col"
      >
        {/* Header */}
        <SheetHeader className="px-5 py-4 border-b border-white/10 flex-shrink-0">
          <div className="flex items-center justify-between">
            <SheetTitle className="text-white flex items-center gap-2 text-lg font-semibold">
              <ShoppingCart className="w-5 h-5 text-uae-green" />
              Your Cart
              {cartCount > 0 && (
                <span className="ml-1 text-sm font-normal text-white/50">
                  ({cartCount} {cartCount === 1 ? 'item' : 'items'})
                </span>
              )}
            </SheetTitle>
            <SheetClose asChild>
              <button
                onClick={onClose}
                className="flex items-center justify-center w-8 h-8 rounded-sm text-white/60 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Close cart"
              >
                <X className="w-4 h-4" />
              </button>
            </SheetClose>
          </div>
        </SheetHeader>

        {/* Body */}
        <div className="flex-1 overflow-hidden flex flex-col">
          {isCartLoading ? (
            <div className="flex-1 px-5 py-4 space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex gap-3">
                  <Skeleton className="w-16 h-16 rounded-sm bg-white/10 flex-shrink-0" />
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-4 w-3/4 bg-white/10" />
                    <Skeleton className="h-3 w-1/2 bg-white/10" />
                    <Skeleton className="h-4 w-1/4 bg-white/10" />
                  </div>
                </div>
              ))}
            </div>
          ) : cartItems.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center px-5 py-12 text-center">
              <PackageOpen className="w-16 h-16 text-white/20 mb-4" />
              <p className="text-white/60 text-base font-medium">Your cart is empty</p>
              <p className="text-white/40 text-sm mt-1">Add some products to get started</p>
              <Button
                onClick={onClose}
                className="mt-6 bg-uae-green hover:bg-uae-green/90 text-white rounded-sm"
              >
                Continue Shopping
              </Button>
            </div>
          ) : (
            <>
              <ScrollArea className="flex-1 px-5 py-4">
                <div className="space-y-4">
                  {itemsWithProducts.map((item, index) => (
                    <div key={`${item.productId.toString()}-${index}`}>
                      <CartItemRow item={item} formatPrice={formatPrice} />
                      {index < itemsWithProducts.length - 1 && (
                        <Separator className="mt-4 bg-white/10" />
                      )}
                    </div>
                  ))}
                </div>
              </ScrollArea>

              {/* Footer */}
              <div className="flex-shrink-0 border-t border-white/10 px-5 py-4 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-white/60 text-sm">Subtotal</span>
                  <span className="text-white font-semibold text-lg">
                    {formatPrice(subtotal)}
                  </span>
                </div>
                <p className="text-white/40 text-xs">
                  Taxes and delivery calculated at checkout
                </p>
                <Button
                  className="w-full bg-uae-green hover:bg-uae-green/90 text-white font-semibold rounded-sm h-11"
                  onClick={onClose}
                >
                  Proceed to Checkout
                </Button>
                <Button
                  variant="ghost"
                  className="w-full text-white/60 hover:text-white hover:bg-white/5 rounded-sm"
                  onClick={onClose}
                >
                  Continue Shopping
                </Button>
              </div>
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}

interface CartItemRowProps {
  item: CartItemWithProduct;
  formatPrice: (price: number) => string;
}

function CartItemRow({ item, formatPrice }: CartItemRowProps) {
  if (item.loading) {
    return (
      <div className="flex gap-3">
        <Skeleton className="w-16 h-16 rounded-sm bg-white/10 flex-shrink-0" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-4 w-3/4 bg-white/10" />
          <Skeleton className="h-3 w-1/2 bg-white/10" />
          <Skeleton className="h-4 w-1/4 bg-white/10" />
        </div>
      </div>
    );
  }

  if (!item.product) {
    return (
      <div className="flex gap-3 items-center">
        <div className="w-16 h-16 rounded-sm bg-white/5 flex items-center justify-center flex-shrink-0">
          <PackageOpen className="w-6 h-6 text-white/20" />
        </div>
        <div className="flex-1">
          <p className="text-white/40 text-sm">Product unavailable</p>
          <p className="text-white/30 text-xs">Qty: {item.quantity}</p>
        </div>
      </div>
    );
  }

  const { product } = item;
  const lineTotal = product.price * item.quantity;
  const hasImage = product.imageUrl && product.imageUrl.trim() !== '';

  return (
    <div className="flex gap-3">
      {/* Product Image */}
      <div className="w-16 h-16 rounded-sm bg-white/5 overflow-hidden flex-shrink-0 border border-white/10">
        {hasImage ? (
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <img
            src="/assets/generated/product-placeholder.dim_600x600.png"
            alt={product.name}
            className="w-full h-full object-cover opacity-50"
          />
        )}
      </div>

      {/* Product Info */}
      <div className="flex-1 min-w-0">
        <p className="text-white text-sm font-medium leading-tight line-clamp-2">
          {product.name}
        </p>
        <p className="text-white/40 text-xs mt-0.5">{product.brand}</p>
        <div className="flex items-center justify-between mt-1.5">
          <span className="text-white/50 text-xs">Qty: {item.quantity}</span>
          <span className="text-uae-green text-sm font-semibold">
            {formatPrice(lineTotal)}
          </span>
        </div>
        {item.quantity > 1 && (
          <p className="text-white/30 text-xs mt-0.5">
            {formatPrice(product.price)} each
          </p>
        )}
      </div>
    </div>
  );
}
