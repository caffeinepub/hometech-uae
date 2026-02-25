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

      const products: Product[] = [
        {
          id: BigInt(0),
          name: 'Samsung 4-Door French Door Refrigerator',
          category: 'Kitchen Appliances',
          brand: 'Samsung',
          price: 3299,
          originalPrice: 3999,
          discount: 17.5,
          description: 'Spacious 4-door French door refrigerator with smart cooling technology, twin cooling plus system, and digital inverter compressor for energy efficiency.',
          specifications: 'Capacity: 636L | Color: Stainless Steel | Energy Rating: A++ | Dimensions: 91.2 x 73.4 x 178.5 cm | Warranty: 2 Years',
          imageUrl: '',
          inStock: true,
        },
        {
          id: BigInt(0),
          name: 'LG NeoChef Microwave Oven 42L',
          category: 'Kitchen Appliances',
          brand: 'LG',
          price: 649,
          originalPrice: 799,
          discount: 18.8,
          description: 'Smart inverter microwave with NeoChef technology for even cooking. Features auto cook menu, easy clean interior, and smart diagnosis.',
          specifications: 'Capacity: 42L | Power: 1200W | Color: Stainless Steel | Dimensions: 51.9 x 42.4 x 30.8 cm | Warranty: 1 Year',
          imageUrl: '',
          inStock: true,
        },
        {
          id: BigInt(0),
          name: 'Bosch Series 6 Dishwasher',
          category: 'Kitchen Appliances',
          brand: 'Bosch',
          price: 2199,
          originalPrice: 2199,
          discount: 0,
          description: 'Fully integrated dishwasher with PerfectDry technology using zeolite minerals. Ultra-quiet operation at 44 dB with 14 place settings.',
          specifications: 'Capacity: 14 Place Settings | Noise Level: 44 dB | Programs: 6 | Energy Rating: A+++ | Warranty: 2 Years',
          imageUrl: '',
          inStock: true,
        },
        {
          id: BigInt(0),
          name: 'Dyson V15 Detect Cordless Vacuum',
          category: 'Cleaning Appliances',
          brand: 'Dyson',
          price: 2499,
          originalPrice: 2799,
          discount: 10.7,
          description: 'Laser detects invisible dust. Automatically adapts suction power. Piezo sensor counts and sizes dust particles. Up to 60 minutes run time.',
          specifications: 'Run Time: 60 min | Suction: 230 AW | Weight: 3.1 kg | Bin Volume: 0.77L | Warranty: 2 Years',
          imageUrl: '',
          inStock: true,
        },
        {
          id: BigInt(0),
          name: 'Karcher WD 3 Wet & Dry Vacuum',
          category: 'Cleaning Appliances',
          brand: 'Karcher',
          price: 449,
          originalPrice: 549,
          discount: 18.2,
          description: 'Versatile wet and dry vacuum cleaner with 17L container capacity. Suitable for both wet and dry dirt. Includes blowing function.',
          specifications: 'Container: 17L | Power: 1000W | Suction: 17 kPa | Weight: 4.6 kg | Warranty: 1 Year',
          imageUrl: '',
          inStock: true,
        },
        {
          id: BigInt(0),
          name: 'iRobot Roomba i7+ Robot Vacuum',
          category: 'Cleaning Appliances',
          brand: 'iRobot',
          price: 3199,
          originalPrice: 3199,
          discount: 0,
          description: 'Smart robot vacuum with automatic dirt disposal. Learns your home layout and cleans on a schedule. Compatible with Alexa and Google Assistant.',
          specifications: 'Battery: 75 min | Dirt Disposal: Automatic | Connectivity: Wi-Fi | Suction: 10x | Warranty: 1 Year',
          imageUrl: '',
          inStock: true,
        },
        {
          id: BigInt(0),
          name: 'Daikin 2.5 Ton Split AC Inverter',
          category: 'Cooling & Heating',
          brand: 'Daikin',
          price: 3899,
          originalPrice: 4499,
          discount: 13.3,
          description: 'Energy-efficient inverter split AC with R-32 refrigerant. Features intelligent eye sensor, coanda airflow, and self-cleaning function.',
          specifications: 'Capacity: 2.5 Ton | EER: 3.8 | Refrigerant: R-32 | Noise: 19 dB | Warranty: 5 Years Compressor',
          imageUrl: '',
          inStock: true,
        },
        {
          id: BigInt(0),
          name: 'Midea 1.5 Ton Window AC',
          category: 'Cooling & Heating',
          brand: 'Midea',
          price: 1299,
          originalPrice: 1499,
          discount: 13.3,
          description: 'Reliable window air conditioner with turbo cool function. Easy installation and operation with remote control and 24-hour timer.',
          specifications: 'Capacity: 1.5 Ton | EER: 2.9 | Cooling: 18000 BTU | Noise: 52 dB | Warranty: 1 Year',
          imageUrl: '',
          inStock: true,
        },
        {
          id: BigInt(0),
          name: 'Dyson Hot+Cool Fan Heater',
          category: 'Cooling & Heating',
          brand: 'Dyson',
          price: 1899,
          originalPrice: 1899,
          discount: 0,
          description: 'Purifies, heats, and cools all year round. HEPA + activated carbon filter captures 99.97% of particles. Air Multiplier technology.',
          specifications: 'Modes: Heat/Cool/Purify | Filter: HEPA+Carbon | Noise: 63 dB | Coverage: 80 m² | Warranty: 2 Years',
          imageUrl: '',
          inStock: true,
        },
        {
          id: BigInt(0),
          name: 'Philips Air Fryer XXL 7.3L',
          category: 'Small Home Appliances',
          brand: 'Philips',
          price: 899,
          originalPrice: 1099,
          discount: 18.2,
          description: 'Extra large air fryer with Rapid Air technology. Cook for the whole family with 7.3L capacity. Up to 90% less fat than deep frying.',
          specifications: 'Capacity: 7.3L | Power: 2225W | Temperature: 80-200°C | Timer: 60 min | Warranty: 2 Years',
          imageUrl: '',
          inStock: true,
        },
        {
          id: BigInt(0),
          name: 'Nespresso Vertuo Next Coffee Machine',
          category: 'Small Home Appliances',
          brand: 'Nespresso',
          price: 699,
          originalPrice: 849,
          discount: 17.7,
          description: 'Brew 5 cup sizes with Centrifusion technology. Bluetooth connected for personalized coffee experience. 1.1L water tank.',
          specifications: 'Cup Sizes: 5 | Water Tank: 1.1L | Pressure: 19 bar | Heat-up: 30 sec | Warranty: 2 Years',
          imageUrl: '',
          inStock: true,
        },
        {
          id: BigInt(0),
          name: 'Braun Series 9 Pro Electric Shaver',
          category: 'Small Home Appliances',
          brand: 'Braun',
          price: 1299,
          originalPrice: 1299,
          discount: 0,
          description: '5 synchronized shaving elements. ProLift trimmer lifts and cuts flat-lying hairs. 100% waterproof for wet & dry use.',
          specifications: 'Battery: 60 min | Charge Time: 1 hr | Waterproof: Yes | Heads: 5 | Warranty: 2 Years',
          imageUrl: '',
          inStock: false,
        },
      ];

      for (const product of products) {
        await actor.addProduct(product);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
    },
  });
}
