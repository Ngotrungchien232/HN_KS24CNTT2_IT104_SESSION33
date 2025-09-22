import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
  image: string; // URL to image
  description: string;
}

export interface ProductsState {
  products: Product[];
}

const initialState: ProductsState = {
  products: [
    {
      id: 1,
      name: "Pizza",
      price: 10,
      stock: 10,
      image:
        "https://th.bing.com/th/id/OIP.KfSQykLtC8o_IJ6MqAzmhAHaE8?w=273&h=182&c=7&r=0&o=7&pid=1.7&rm=3",
      description: "Delicious pizza with cheese and toppings",
    },
    {
      id: 2,
      name: "Hamburger",
      price: 15,
      stock: 20,
      image:
        "https://images.unsplash.com/photo-1550547660-d9450f859349?w=400&auto=format&fit=crop&q=60",
      description: "Juicy beef burger with fresh vegetables",
    },
    {
      id: 3,
      name: "Bread",
      price: 20,
      stock: 15,
      image:
        "https://images.unsplash.com/photo-1608198093002-ad4e005484ec?w=400&auto=format&fit=crop&q=60",
      description: "Freshly baked bread",
    },
    {
      id: 4,
      name: "Cake",
      price: 12,
      stock: 8,
      image:
        "https://th.bing.com/th/id/OIP.Dz4IxxrQeRNXAMuDqhUVygHaE8?w=262&h=180&c=7&r=0&o=7&pid=1.7&rm=3",
      description: "Sweet and delicious cake",
    },
  ],
};

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    addProduct: (state, action: PayloadAction<Omit<Product, "id">>) => {
      const newId = Math.max(0, ...state.products.map((p) => p.id)) + 1;
      state.products.push({
        id: newId,
        ...action.payload,
        stock: action.payload.stock || 10,
        image: action.payload.image || "https://via.placeholder.com/120",
        description: action.payload.description || "No description available",
      });
    },
    updateProduct: (state, action: PayloadAction<Product>) => {
      const index = state.products.findIndex((p) => p.id === action.payload.id);
      if (index !== -1) {
        state.products[index] = action.payload;
      }
    },
    deleteProduct: (state, action: PayloadAction<number>) => {
      state.products = state.products.filter((p) => p.id !== action.payload);
    },
    decreaseStock: (
      state,
      action: PayloadAction<{ id: number; quantity: number }>
    ) => {
      const product = state.products.find((p) => p.id === action.payload.id);
      if (product) {
        product.stock = Math.max(0, product.stock - action.payload.quantity);
      }
    },
    increaseStock: (
      state,
      action: PayloadAction<{ id: number; quantity: number }>
    ) => {
      const product = state.products.find((p) => p.id === action.payload.id);
      if (product) {
        product.stock += action.payload.quantity;
      }
    },
  },
});

export const {
  addProduct,
  updateProduct,
  deleteProduct,
  decreaseStock,
  increaseStock,
} = productsSlice.actions;

export default productsSlice.reducer;
