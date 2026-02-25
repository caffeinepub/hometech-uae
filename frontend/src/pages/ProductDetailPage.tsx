import { useState } from 'react';
import { useParams, useNavigate } from '@tanstack/react-router';
import {
  ShoppingCart, ArrowLeft, CheckCircle, XCircle,
  Truck, CreditCard, Shield, Loader2, Package
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Separator } from '@/components/ui/separator';
import { useGetProduct } from '../hooks/useQueries';
import { useCart } from '../hooks/useCart';
import { toast } from 'sonner';

function parseSpecifications(specs: string): { key: string; value: string }[] {
  if (!specs) return [];
  return specs.split('|').map((item) => {
    const [key, ...rest] = item.split(':');
    return {
      key: key?.trim() ?? '',
      value: rest.join(':').trim(),
    };
  }).filter((s) => s.key && s.value);
}

export default function ProductDetailPage() {
  const { id } = useParams({ strict: false }) as { id: string };
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [adding, setAdding] = useState(false);
  const [quantity, setQuantity] = useState(1);

  const productId = id ? BigInt(id) : null;
  const { data: product, isLoading, error } = useGetProduct(productId);

  const handleAddToCart = async () => {
    if (!product || !product.inStock) return;
    setAdding(true);
    try {
      await addToCart(product.id, BigInt(quantity));
      toast.success(`${product.name} added to cart!`);
    } catch {
      toast.error('Failed to add to cart. Please try again.');
    } finally {
      setAdding(false);
    }
  };

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <Skeleton className="aspect-square rounded-lg" />
          <div className="space-y-4">
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-6 w-1/2" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-12 w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <p className="text-muted-foreground text-lg mb-4">Product not found</p>
        <Button onClick={() => navigate({ to: '/shop' })} variant="outline">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Shop
        </Button>
      </div>
    );
  }

  const specs = parseSpecifications(product.specifications);
  const imgSrc = product.imageUrl || '/assets/generated/product-placeholder.dim_600x600.png';
  const savings = product.discount > 0 ? product.originalPrice - product.price : 0;

  return (
    <div className="bg-background min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-muted/30 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <button onClick={() => navigate({ to: '/' })} className="hover:text-uae-green transition-colors">
              Home
            </button>
            <span>/</span>
            <button onClick={() => navigate({ to: '/shop' })} className="hover:text-uae-green transition-colors">
              Shop
            </button>
            <span>/</span>
            <span className="text-foreground truncate max-w-xs">{product.name}</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <button
          onClick={() => navigate({ to: '/shop' })}
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-uae-green transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Shop
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Image */}
          <div className="space-y-4">
            <div className="relative aspect-square rounded-lg overflow-hidden bg-muted border border-border">
              <img
                src={imgSrc}
                alt={product.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/assets/generated/product-placeholder.dim_600x600.png';
                }}
              />
              {product.discount > 0 && (
                <div className="absolute top-4 left-4">
                  <Badge className="bg-uae-red text-white border-0 text-sm font-bold px-3 py-1">
                    -{Math.round(product.discount)}% OFF
                  </Badge>
                </div>
              )}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="secondary" className="text-xs uppercase tracking-wide">
                  {product.brand}
                </Badge>
                <Badge variant="secondary" className="text-xs">
                  {product.category}
                </Badge>
              </div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-foreground leading-tight">
                {product.name}
              </h1>
            </div>

            {/* Price */}
            <div className="space-y-1">
              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-bold text-uae-green">
                  AED {product.price.toLocaleString()}
                </span>
                {product.discount > 0 && (
                  <span className="text-lg text-muted-foreground line-through">
                    AED {product.originalPrice.toLocaleString()}
                  </span>
                )}
              </div>
              {savings > 0 && (
                <p className="text-sm text-uae-red font-medium">
                  You save AED {savings.toLocaleString()} ({Math.round(product.discount)}% off)
                </p>
              )}
            </div>

            {/* Stock Status */}
            <div className="flex items-center gap-2">
              {product.inStock ? (
                <>
                  <CheckCircle className="w-4 h-4 text-uae-green" />
                  <span className="text-sm font-medium text-uae-green">In Stock</span>
                </>
              ) : (
                <>
                  <XCircle className="w-4 h-4 text-uae-red" />
                  <span className="text-sm font-medium text-uae-red">Out of Stock</span>
                </>
              )}
            </div>

            <Separator />

            {/* Description */}
            <div>
              <h3 className="font-semibold text-foreground mb-2">Description</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{product.description}</p>
            </div>

            {/* Quantity + Add to Cart */}
            {product.inStock && (
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium text-foreground">Quantity:</span>
                  <div className="flex items-center border border-border rounded-sm">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-8 h-8 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                    >
                      −
                    </button>
                    <span className="w-10 text-center text-sm font-medium">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-8 h-8 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                    >
                      +
                    </button>
                  </div>
                </div>

                <Button
                  onClick={handleAddToCart}
                  disabled={adding}
                  className="w-full bg-uae-green hover:bg-uae-green-dark text-white h-12 text-base font-semibold rounded-sm shadow-green-glow"
                >
                  {adding ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <>
                      <ShoppingCart className="w-5 h-5 mr-2" />
                      Add to Cart
                    </>
                  )}
                </Button>
              </div>
            )}

            {/* Badges */}
            <div className="grid grid-cols-3 gap-3">
              <div className="flex flex-col items-center gap-1 p-3 bg-muted/50 rounded-lg text-center">
                <Package className="w-5 h-5 text-uae-green" />
                <span className="text-xs text-muted-foreground font-medium">Cash on Delivery</span>
              </div>
              <div className="flex flex-col items-center gap-1 p-3 bg-muted/50 rounded-lg text-center">
                <Truck className="w-5 h-5 text-uae-green" />
                <span className="text-xs text-muted-foreground font-medium">Fast UAE Delivery</span>
              </div>
              <div className="flex flex-col items-center gap-1 p-3 bg-muted/50 rounded-lg text-center">
                <Shield className="w-5 h-5 text-uae-green" />
                <span className="text-xs text-muted-foreground font-medium">Genuine Product</span>
              </div>
            </div>
          </div>
        </div>

        {/* Specifications */}
        {specs.length > 0 && (
          <div className="mt-12">
            <h2 className="font-display text-2xl font-bold text-foreground mb-6">Specifications</h2>
            <div className="border border-border rounded-lg overflow-hidden">
              <table className="w-full text-sm">
                <tbody>
                  {specs.map((spec, i) => (
                    <tr
                      key={i}
                      className={i % 2 === 0 ? 'bg-muted/30' : 'bg-background'}
                    >
                      <td className="px-6 py-3 font-medium text-foreground w-1/3 border-r border-border">
                        {spec.key}
                      </td>
                      <td className="px-6 py-3 text-muted-foreground">{spec.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
