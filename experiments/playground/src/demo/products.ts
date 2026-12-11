export type Product = { id: number; name: string; category: string; price: number; discontinued: boolean; [k: string]: unknown };

export const products: Product[] = [
    { id: 1, name: 'Chai', category: 'Beverages', price: 18, discontinued: false },
    { id: 2, name: 'Chang', category: 'Beverages', price: 19, discontinued: false },
    { id: 3, name: 'Aniseed Syrup', category: 'Condiments', price: 10, discontinued: false },
    { id: 4, name: "Chef Anton's Cajun Seasoning", category: 'Condiments', price: 22, discontinued: false },
    { id: 5, name: "Chef Anton's Gumbo Mix", category: 'Condiments', price: 21.35, discontinued: true },
    { id: 6, name: "Grandma's Boysenberry Spread", category: 'Condiments', price: 25, discontinued: false },
    { id: 7, name: "Uncle Bob's Organic Dried Pears", category: 'Produce', price: 30, discontinued: false },
    { id: 8, name: 'Northwoods Cranberry Sauce', category: 'Condiments', price: 40, discontinued: false },
    { id: 9, name: 'Mishi Kobe Niku', category: 'Meat/Poultry', price: 97, discontinued: true },
    { id: 10, name: 'Ikura', category: 'Seafood', price: 31, discontinued: false },
    { id: 11, name: 'Queso Cabrales', category: 'Dairy Products', price: 21, discontinued: false },
    { id: 12, name: 'Queso Manchego La Pastora', category: 'Dairy Products', price: 38, discontinued: false },
    { id: 13, name: 'Konbu', category: 'Seafood', price: 6, discontinued: false },
    { id: 14, name: 'Tofu', category: 'Produce', price: 23.25, discontinued: false },
    { id: 15, name: 'Genen Shouyu', category: 'Condiments', price: 15.5, discontinued: false },
    { id: 16, name: 'Pavlova', category: 'Confections', price: 17.45, discontinued: false },
    { id: 17, name: 'Alice Mutton', category: 'Meat/Poultry', price: 39, discontinued: true },
    { id: 18, name: 'Carnarvon Tigers', category: 'Seafood', price: 62.5, discontinued: false }
];
