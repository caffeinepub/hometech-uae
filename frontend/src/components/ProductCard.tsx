import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { ShoppingCart, Loader2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import type { Product } from '../backend';
import { useCart } from '../hooks/useCart';
import { toast } from 'sonner';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const [adding, setAdding] = useState(false);

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!product.inStock) return;
    setAdding(true);
    try {
      await addToCart(product.id, BigInt(1));
      toast.success(`${product.name} added to cart!`);
    } catch {
      toast.error('Failed to add to cart. Please try again.');
    } finally {
      setAdding(false);
    }
  };

  const imgSrc = product.imageUrl || '/assets/generated/product-placeholder.dim_600x600.png';

  return (
    <Link to="/product/$id" params={{ id: product.id.toString() }}>
      <div className="product-card bg-card rounded-lg overflow-hidden border border-border group cursor-pointer h-full flex flex-col">
        {/* Image */}
        <div className="relative aspect-square overflow-hidden bg-muted">
          <img
            src={imgSrc}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            onError={(e) => {
              (e.target as HTMLImageElement).src = '/assets/generated/product-placeholder.dim_600x600.png';
            }}
          />
          {product.discount > 0 && (
            <div className="absolute top-2 left-2">
              <Badge className="bg-uae-red text-white border-0 text-xs font-semibold">
                -{Math.round(product.discount)}%
              </Badge>
            </div>
          )}
          {!product.inStock && (
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <span className="text-white font-semibold text-sm bg-black/60 px-3 py-1 rounded-sm">
                Out of Stock
              </span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4 flex flex-col flex-1">
          <p className="text-xs text-muted-foreground mb-1 uppercase tracking-wide">{product.brand}</p>
          <h3 className="text-sm font-semibold text-foreground leading-snug mb-2 line-clamp-2 flex-1">
            {product.name}
          </h3>

          {/* Price */}
          <div className="flex items-baseline gap-2 mb-3">
            <span className="text-lg font-bold text-uae-green">
              AED {product.price.toLocaleString()}
            </span>
            {product.discount > 0 && (
              <span className="text-sm text-muted-foreground line-through">
                AED {product.originalPrice.toLocaleString()}
              </span>
            )}
          </div>

          <Button
            onClick={handleAddToCart}
            disabled={!product.inStock || adding}
            className="w-full bg-uae-green hover:bg-uae-green-dark text-white border-0 text-sm h-9"
            size="sm"
          >
            {adding ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <>
                <ShoppingCart className="w-4 h-4 mr-2" />
                {product.inStock ? 'Add to Cart' : 'Out of Stock'}
              </>
            )}
          </Button>
        </div>
      </div>
    </Link>
  );
}
