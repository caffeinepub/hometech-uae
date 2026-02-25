import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Product {
    id: bigint;
    specifications: string;
    inStock: boolean;
    originalPrice: number;
    name: string;
    subBadges: Array<string>;
    description: string;
    offerBadge?: string;
    imageUrl: string;
    modelNumber: string;
    discount: number;
    category: string;
    brand: string;
    price: number;
}
export interface CartItem {
    productId: bigint;
    quantity: bigint;
}
export interface ContactForm {
    name: string;
    email: string;
    message: string;
    timestamp: bigint;
    phone: string;
}
export interface backendInterface {
    addProduct(product: Product): Promise<void>;
    addToCart(productId: bigint, quantity: bigint): Promise<void>;
    clearProducts(): Promise<void>;
    getAllContacts(): Promise<Array<ContactForm>>;
    getCart(): Promise<Array<CartItem>>;
    getProduct(id: bigint): Promise<Product>;
    listProducts(category: string | null, brand: string | null, minPrice: number | null, maxPrice: number | null): Promise<Array<Product>>;
    submitContactForm(form: ContactForm): Promise<void>;
}
