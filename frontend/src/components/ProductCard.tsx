import { Link } from '@tanstack/react-router';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import type { Product } from '../backend';
import { SiWhatsapp } from 'react-icons/si';

const WHATSAPP_NUMBER = '971552535847';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const handleWhatsApp = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const message = encodeURIComponent(
      `Hi, I'm interested in buying:\n*${product.name}*\nPrice: AED ${product.price.toLocaleString()}\nPlease confirm availability.`
    );
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank');
  };

  const imgSrc = product.imageUrl || '/assets/generated/product-placeholder.dim_600x600.png';
  const hasOffer = !!product.offerBadge;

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

        {/* Ramadan Offer Badge */}
        {hasOffer && (
          <div className="px-3 pt-3 pb-0 flex flex-col gap-1">
            <span className="inline-flex items-center gap-1 bg-amber-50 border border-amber-300 text-amber-800 text-xs font-semibold px-2 py-1 rounded-sm w-fit">
              {product.offerBadge}
            </span>
            {product.subBadges && product.subBadges.length > 0 && (
              <div className="flex flex-wrap gap-1">
                {product.subBadges.map((sub, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center bg-amber-50/60 border border-amber-200 text-amber-700 text-xs px-2 py-0.5 rounded-sm"
                  >
                    {sub}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}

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
            onClick={handleWhatsApp}
            disabled={!product.inStock}
            className="w-full bg-[#25D366] hover:bg-[#1ebe5d] text-white border-0 text-sm h-9"
            size="sm"
          >
            <SiWhatsapp className="w-4 h-4 mr-2" />
            {product.inStock ? 'Order on WhatsApp' : 'Out of Stock'}
          </Button>
        </div>
      </div>
    </Link>
  );
}
