export type ProductCategory = 'verduras' | 'frutas' | 'zumos';


export interface Product {
    id: number;
    name: string;
    price: number;
    description: string;
    image: string;
    category: ProductCategory
}