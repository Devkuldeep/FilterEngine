/**
 * Product Domain
 * Example collection with price, category, rating
 */

import type { CollectionConfig, AttributeConfig } from "@/lib/collection-types";

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  rating: number;
  inStock: boolean;
  image: string;
}

export const PRODUCT_CATEGORIES = [
  { value: "electronics", label: "Electronics" },
  { value: "clothing", label: "Clothing" },
  { value: "home", label: "Home & Garden" },
  { value: "sports", label: "Sports" },
  { value: "books", label: "Books" },
];

export const productAttributes: AttributeConfig<Product>[] = [
  {
    id: "name",
    label: "Product Name",
    accessorKey: "name",
    enableGlobalSearch: true,
    enableSorting: true,
    sortingFn: "alphanumeric",
  },
  {
    id: "description",
    label: "Description",
    accessorKey: "description",
    enableGlobalSearch: true,
    enableSorting: false,
  },
  {
    id: "price",
    label: "Price",
    accessorKey: "price",
    enableColumnFilter: true,
    enableSorting: true,
    sortingFn: "basic",
    filterType: "range",
  },
  {
    id: "category",
    label: "Category",
    accessorKey: "category",
    enableColumnFilter: true,
    enableSorting: true,
    sortingFn: "alphanumeric",
    filterType: "select",
    filterOptions: PRODUCT_CATEGORIES,
  },
  {
    id: "rating",
    label: "Rating",
    accessorKey: "rating",
    enableColumnFilter: true,
    enableSorting: true,
    sortingFn: "basic",
    filterType: "select",
    filterOptions: [
      { value: "5", label: "5 Stars" },
      { value: "4", label: "4+ Stars" },
      { value: "3", label: "3+ Stars" },
    ],
  },
];

export const productConfig: CollectionConfig<Product> = {
  attributes: productAttributes,
  searchPlaceholder: "Search products by name or description...",
  pageSize: 12,
};

// Mock data
export const mockProducts: Product[] = [
  {
    id: "1",
    name: "Wireless Headphones",
    description: "Premium noise-cancelling Bluetooth headphones",
    price: 199.99,
    category: "electronics",
    rating: 4.8,
    inStock: true,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
  },
  {
    id: "2",
    name: "Running Shoes",
    description: "Lightweight, breathable running shoes for all terrains",
    price: 89.99,
    category: "sports",
    rating: 4.5,
    inStock: true,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
  },
  {
    id: "3",
    name: "Yoga Mat",
    description: "Non-slip, eco-friendly yoga mat",
    price: 29.99,
    category: "sports",
    rating: 4.3,
    inStock: true,
    image: "https://images.unsplash.com/photo-1577720643272-265f434f5c7a?w=400",
  },
  {
    id: "4",
    name: "Desk Lamp",
    description: "LED desk lamp with adjustable brightness",
    price: 49.99,
    category: "home",
    rating: 4.6,
    inStock: true,
    image: "https://images.unsplash.com/photo-1565636192335-14c46fa1120d?w=400",
  },
  {
    id: "5",
    name: "Coffee Maker",
    description: "Programmable coffee maker with thermal carafe",
    price: 79.99,
    category: "home",
    rating: 4.7,
    inStock: true,
    image: "https://images.unsplash.com/photo-1517668808822-9ebb02ae2a0e?w=400",
  },
  {
    id: "6",
    name: "Smartphone Case",
    description: "Protective TPU case with shock absorption",
    price: 24.99,
    category: "electronics",
    rating: 4.4,
    inStock: true,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400",
  },
  {
    id: "7",
    name: "Cotton T-Shirt",
    description: "100% organic cotton t-shirt",
    price: 34.99,
    category: "clothing",
    rating: 4.2,
    inStock: true,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400",
  },
  {
    id: "8",
    name: "JavaScript Book",
    description: "Complete guide to modern JavaScript",
    price: 44.99,
    category: "books",
    rating: 4.9,
    inStock: true,
    image: "https://images.unsplash.com/photo-1507842217343-583f7270a69f?w=400",
  },
  {
    id: "9",
    name: "Water Bottle",
    description: "Insulated stainless steel water bottle",
    price: 34.99,
    category: "sports",
    rating: 4.5,
    inStock: true,
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e9?w=400",
  },
  {
    id: "10",
    name: "Portable Speaker",
    description: "Waterproof Bluetooth speaker",
    price: 59.99,
    category: "electronics",
    rating: 4.6,
    inStock: false,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400",
  },
  {
    id: "11",
    name: "Winter Jacket",
    description: "Warm, waterproof winter jacket",
    price: 149.99,
    category: "clothing",
    rating: 4.7,
    inStock: true,
    image: "https://images.unsplash.com/photo-1551028719-00167b16ebc5?w=400",
  },
  {
    id: "12",
    name: "Plant Pot",
    description: "Modern ceramic plant pot with drainage",
    price: 19.99,
    category: "home",
    rating: 4.3,
    inStock: true,
    image: "https://images.unsplash.com/photo-1578500494198-246f612d03b3?w=400",
  },
];
