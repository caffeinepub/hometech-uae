import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Product, ContactForm } from '../backend';

export function useListProducts(
  category?: string | null,
  brand?: string | null,
  minPrice?: number | null,
  maxPrice?: number | null
) {
  const { actor, isFetching } = useActor();

  return useQuery<Product[]>({
    queryKey: ['products', category, brand, minPrice, maxPrice],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listProducts(
        category ?? null,
        brand ?? null,
        minPrice ?? null,
        maxPrice ?? null
      );
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetProduct(id: bigint | null) {
  const { actor, isFetching } = useActor();

  return useQuery<Product>({
    queryKey: ['product', id?.toString()],
    queryFn: async () => {
      if (!actor || id === null) throw new Error('No actor or id');
      return actor.getProduct(id);
    },
    enabled: !!actor && !isFetching && id !== null,
  });
}

export function useSubmitContactForm() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (form: ContactForm) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.submitContactForm(form);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['contacts'] });
    },
  });
}

export function useSeedProducts() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error('Actor not initialized');

      // Clear all existing products first
      await actor.clearProducts();

      const products: Omit<Product, 'id'>[] = [
        {
          name: 'Philips Essential Air Fryer HD9270/91',
          modelNumber: 'HD9270/91',
          category: 'Small Home Appliances',
          brand: 'Philips',
          price: 849,
          originalPrice: 899,
          discount: 5.6,
          description:
            'Healthy oil-free cooking with Philips Essential Air Fryer. Rapid Air Technology for crispy and tasty results — Free Delivery in Al Ain.',
          specifications:
            'Capacity: 6.2L | Technology: Rapid Air | Display: Touch Digital | Oil Reduction: 90% Less | Warranty: 1 Year | Delivery: Free in Al Ain',
          imageUrl: '/assets/generated/philips-air-fryer-hd9270.dim_600x600.png',
          inStock: true,
          offerBadge: '🌙 Ramadan 2026 Special Offer',
          subBadges: ['⏳ Limited Time Deal', '🚚 Free Delivery in Al Ain'],
        },
        {
          name: 'Philips Electric Kettle HD9350/92',
          modelNumber: 'HD9350/92',
          category: 'Small Home Appliances',
          brand: 'Philips',
          price: 149,
          originalPrice: 169,
          discount: 11.8,
          description:
            'High-quality stainless steel electric kettle with fast boiling system. Perfect for home & office use.',
          specifications:
            'Capacity: 1.7L | Material: Food-Grade Stainless Steel | Safety: Auto Shut-Off | Power: 2200W Fast Boil | Warranty: 1 Year',
          imageUrl: '/assets/generated/philips-kettle-hd9350.dim_600x600.png',
          inStock: true,
          offerBadge: '🌙 Ramadan 2026 Special Price',
          subBadges: ['Free Delivery in Al Ain'],
        },
        {
          name: 'Philips Bagless Vacuum Cleaner XB1042/10',
          modelNumber: 'XB1042/10',
          category: 'Cleaning Appliances',
          brand: 'Philips',
          price: 289,
          originalPrice: 319,
          discount: 9.4,
          description:
            'Powerful suction vacuum cleaner for deep carpet & floor cleaning. Compact design with easy storage.',
          specifications:
            'Power: 1800W | Filter: Allergy Filter System | Design: Compact & Lightweight | Disposal: Easy Dust Disposal | Warranty: 1 Year',
          imageUrl: '/assets/generated/philips-vacuum-xb1042.dim_600x600.png',
          inStock: true,
          offerBadge: '🌙 Ramadan 2026 Cleaning Deal',
          subBadges: ['Limited Stock Available'],
        },
        {
          name: 'Philips Steam Iron DST3011/26',
          modelNumber: 'DST3011/26',
          category: 'Small Home Appliances',
          brand: 'Philips',
          price: 159,
          originalPrice: 179,
          discount: 11.2,
          description:
            'Smooth ceramic soleplate steam iron for wrinkle-free clothes. Perfect for daily use.',
          specifications:
            'Power: 2000W Fast Heating | Steam: Continuous Output | Soleplate: Ceramic | Safety: Anti-Drip System | Warranty: 1 Year',
          imageUrl: '/assets/generated/philips-steam-iron-dst3011.dim_800x800.png',
          inStock: true,
          offerBadge: '🌙 Ramadan 2026 Special Offer',
          subBadges: ['Fast Delivery in Al Ain'],
        },
        {
          name: 'Philips Airfryer XXL HD9285/93',
          modelNumber: 'HD9285/93',
          category: 'Small Home Appliances',
          brand: 'Philips',
          price: 999,
          originalPrice: 1099,
          discount: 9.1,
          description:
            'Extra-large capacity air fryer for big families. Smart cooking presets and healthy frying system.',
          specifications:
            'Capacity: 7.2L XXL | Programs: Smart Preset | Display: Digital Touchscreen | Technology: Fat Removal | Warranty: 1 Year',
          imageUrl: '/assets/generated/philips-airfryer-xxl-hd9285.dim_600x600.png',
          inStock: true,
          offerBadge: '🌙 Ramadan 2026 Mega Deal',
          subBadges: ['Free Delivery in Al Ain'],
        },
        {
          name: 'Electric Coffee Beater / Milk Frother',
          modelNumber: 'MF-2026',
          category: 'Kitchen Appliances',
          brand: 'Philips, Geepas, Braun',
          price: 99,
          originalPrice: 129,
          discount: 23.3,
          description:
            'High-demand electric milk frother and coffee beater — perfect for coffee lovers at home. Small, affordable, and makes a great gift with high profit margin. Available in top brands: Philips, Geepas, and Braun small models.',
          specifications:
            'Type: Electric Milk Frother | Brands: Philips / Geepas / Braun | Use: Home & Office | Size: Compact & Portable | Cleaning: Easy Rinse | Warranty: 1 Year',
          imageUrl: '/assets/generated/milk-frother.dim_600x600.png',
          inStock: true,
          offerBadge: '🌙 Ramadan 2026 Offer',
          subBadges: ['☕ High Demand', '🚚 Free Delivery'],
        },
        {
          name: 'Electric Coffee / Kehwa Warmer Mug',
          modelNumber: 'KW-2026',
          category: 'Kitchen Appliances',
          brand: 'Philips, Generic Smart Mug',
          price: 149,
          originalPrice: 199,
          discount: 25.1,
          description:
            'Keep your kehwa and coffee warm for hours with this electric heated mug. Loved by office workers and a trending gift item. Available in Philips premium version and popular Generic China Smart Mug.',
          specifications:
            'Type: Electric Heated Mug | Brands: Philips / Generic Smart Mug | Feature: Temperature Control | Lid: Spill-Resistant | Use: Office & Home | Warranty: 1 Year',
          imageUrl: '/assets/generated/kehwa-warmer-mug.dim_600x600.png',
          inStock: true,
          offerBadge: '🌙 Ramadan 2026 Offer',
          subBadges: ['🔥 Trending Product', '🚚 Free Delivery'],
        },
      ];

      for (const product of products) {
        await actor.addProduct({ ...product, id: BigInt(0) });
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
    },
  });
}
