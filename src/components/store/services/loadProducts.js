import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from 'axios';

// Здесь загружаем продукты
export const loadProducts = createAsyncThunk(
    'products/load',
    async (params, thunkApi) => {
        // Асихнронный запрос...
        const { rejectWithValue } = thunkApi;

        try {
            const response = await axios.get('https://dummyjson.com/products');

            if (!response.data) {
                throw new Error();
            };

            return response.data;
        } catch (error) {
            return rejectWithValue("Не удалось загрузить список продуктов");
        }
        
    }
);