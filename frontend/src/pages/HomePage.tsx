import { useEffect, useRef } from 'react';
import { Link, useNavigate } from '@tanstack/react-router';
import {
  Truck, ShieldCheck, CreditCard, Headphones,
  ArrowRight, ChevronRight, Star
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import ProductCard from '../components/ProductCard';
import { useListProducts, useSeedProducts } from '../hooks/useQueries';
import { useActor } from '../hooks/useActor';

const CATEGORIES = [
  {
    name: 'Kitchen Appliances',
    image: '/assets/generated/category-kitchen.dim_600x400.png',
    description: 'Refrigerators, microwaves, dishwashers & more',
  },
  {
    name: 'Cleaning Appliances',
    image: '/assets/generated/category-cleaning.dim_600x400.png',
    description: 'Vacuums, steam cleaners & robot cleaners',
  },
  {
    name: 'Cooling & Heating',
    image: '/assets/generated/category-cooling.dim_600x400.png',
    description: 'Air conditioners, fans & heaters',
  },
  {
    name: 'Small Home Appliances',
    image: '/assets/generated/category-small.dim_600x400.png',
    description: 'Air fryers, coffee machines & more',
  },
];

const WHY_CHOOSE_US = [
  {
    icon: Truck,
    title: 'Fast Delivery in UAE',
    description: 'Same-day delivery in Dubai. Next-day delivery across all Emirates.',
  },
  {
    icon: ShieldCheck,
    title: '100% Genuine Products',
    description: 'All products are sourced directly from authorized distributors.',
  },
  {
    icon: CreditCard,
    title: 'Secure Payment',
    description: 'Multiple secure payment options including Cash on Delivery.',
  },
  {
    icon: Headphones,
    title: 'Customer Support',
    description: '24/7 support via WhatsApp, phone, and email for all your needs.',
  },
];

function SectionReveal({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal ${className}`}>
      {children}
    </div>
  );
}

export default function HomePage() {
  const navigate = useNavigate();
  const { actor } = useActor();
  const { data: allProducts, isLoading } = useListProducts();
  const seedMutation = useSeedProducts();

  // Seed products if none exist
  useEffect(() => {
    if (actor && allProducts && allProducts.length === 0 && !seedMutation.isPending) {
      seedMutation.mutate();
    }
  }, [actor, allProducts]);

  const featuredProducts = allProducts?.slice(0, 4) ?? [];
  const discountedProducts = allProducts?.filter((p) => p.discount > 0).slice(0, 4) ?? [];

  return (
    <div className="overflow-x-hidden">
      {/* Hero Banner */}
      <section className="relative w-full" style={{ aspectRatio: '16/9', maxHeight: '85vh', minHeight: '400px' }}>
        <img
          src="/assets/generated/hero-banner.dim_1920x1080.png"
          alt="Smart Living Starts Here"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/50 to-transparent" />
        <div className="absolute inset-0 flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="max-w-xl animate-fade-in-up">
              <Badge className="bg-uae-green/20 text-uae-green border-uae-green/30 mb-4 text-xs tracking-widest uppercase">
                🇦🇪 Serving All UAE Emirates
              </Badge>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4">
                Smart Living
                <br />
                <span className="text-uae-green">Starts Here</span>
              </h1>
              <p className="text-white/80 text-base sm:text-lg mb-8 leading-relaxed">
                Premium home appliances delivered to your door across Dubai, Abu Dhabi, Sharjah & all UAE.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button
                  onClick={() => navigate({ to: '/shop' })}
                  className="bg-uae-green hover:bg-uae-green-dark text-white px-8 py-3 h-auto text-base font-semibold rounded-sm shadow-green-glow"
                >
                  Shop Now
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
                <Button
                  variant="outline"
                  onClick={() => navigate({ to: '/about' })}
                  className="border-white/40 text-white hover:bg-white/10 hover:border-white px-8 py-3 h-auto text-base font-semibold rounded-sm bg-transparent"
                >
                  Learn More
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <div className="text-center mb-10">
              <h2 className="font-display text-3xl font-bold text-foreground mb-2">
                Shop by Category
              </h2>
              <p className="text-muted-foreground">Find the perfect appliance for every room</p>
            </div>
          </SectionReveal>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {CATEGORIES.map((cat, i) => (
              <SectionReveal key={cat.name} className={`animate-delay-${(i + 1) * 100}`}>
                <Link
                  to="/shop"
                  search={{ category: cat.name }}
                  className="group block rounded-lg overflow-hidden border border-border hover:border-uae-green transition-all duration-300 bg-card shadow-card hover:shadow-card-hover"
                >
                  <div className="aspect-video overflow-hidden">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-sm text-foreground mb-1 group-hover:text-uae-green transition-colors">
                      {cat.name}
                    </h3>
                    <p className="text-xs text-muted-foreground leading-snug">{cat.description}</p>
                    <div className="flex items-center gap-1 mt-2 text-uae-green text-xs font-medium">
                      <span>Browse</span>
                      <ChevronRight className="w-3 h-3" />
                    </div>
                  </div>
                </Link>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <div className="flex items-center justify-between mb-10">
              <div>
                <h2 className="font-display text-3xl font-bold text-foreground mb-1">
                  Featured Products
                </h2>
                <p className="text-muted-foreground">Top picks for your home</p>
              </div>
              <Link
                to="/shop"
                className="hidden sm:flex items-center gap-1 text-uae-green hover:text-uae-green-dark text-sm font-medium transition-colors"
              >
                View All <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </SectionReveal>

          {isLoading ? (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="space-y-3">
                  <Skeleton className="aspect-square rounded-lg" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {featuredProducts.map((product) => (
                <SectionReveal key={product.id.toString()}>
                  <ProductCard product={product} />
                </SectionReveal>
              ))}
            </div>
          )}

          <div className="text-center mt-8 sm:hidden">
            <Link to="/shop">
              <Button variant="outline" className="border-uae-green text-uae-green hover:bg-uae-green hover:text-white">
                View All Products
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Special Offers */}
      {discountedProducts.length > 0 && (
        <section className="py-16 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionReveal>
              <div className="flex items-center justify-between mb-10">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <Star className="w-5 h-5 text-uae-red fill-current" />
                    <h2 className="font-display text-3xl font-bold text-foreground">
                      Special Offers
                    </h2>
                  </div>
                  <p className="text-muted-foreground">Limited time deals — don't miss out!</p>
                </div>
                <Link
                  to="/shop"
                  className="hidden sm:flex items-center gap-1 text-uae-red hover:text-uae-red-dark text-sm font-medium transition-colors"
                >
                  All Deals <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </SectionReveal>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {discountedProducts.map((product) => (
                <SectionReveal key={product.id.toString()}>
                  <ProductCard product={product} />
                </SectionReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Why Choose Us */}
      <section className="py-16 bg-uae-near-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <div className="text-center mb-12">
              <h2 className="font-display text-3xl font-bold text-white mb-2">
                Why Choose HomeTech UAE?
              </h2>
              <p className="text-white/60">We're committed to delivering the best experience</p>
            </div>
          </SectionReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_CHOOSE_US.map((item, i) => (
              <SectionReveal key={item.title} className={`animate-delay-${(i + 1) * 100}`}>
                <div className="text-center p-6 rounded-lg bg-white/5 border border-white/10 hover:border-uae-green/50 transition-all duration-300 group">
                  <div className="flex items-center justify-center w-14 h-14 rounded-lg bg-uae-green/20 mx-auto mb-4 group-hover:bg-uae-green/30 transition-colors">
                    <item.icon className="w-7 h-7 text-uae-green" />
                  </div>
                  <h3 className="font-semibold text-white mb-2">{item.title}</h3>
                  <p className="text-white/60 text-sm leading-relaxed">{item.description}</p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 bg-uae-green">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionReveal>
            <h2 className="font-display text-3xl font-bold text-white mb-3">
              Ready to Upgrade Your Home?
            </h2>
            <p className="text-white/80 mb-6 text-lg">
              Cash on Delivery available across all UAE Emirates
            </p>
            <Link to="/shop">
              <Button className="bg-white text-uae-green hover:bg-white/90 px-10 py-3 h-auto text-base font-semibold rounded-sm">
                Shop Now
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </SectionReveal>
        </div>
      </section>
    </div>
  );
}
