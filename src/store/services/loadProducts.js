import { createAsyncThunk } from "@reduxjs/toolkit";

// Здесь загружаем продукты
export const loadProducts = createAsyncThunk(
    'products/load',
    async () => {
        // Асихнронный запрос...
        
    }
);