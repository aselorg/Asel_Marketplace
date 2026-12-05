import { createSlice } from "@reduxjs/toolkit";

const productsSlice = createSlice({
    name: 'products',
    initialState: {
        products: [1,2,3,4],
        error: '',
        isLoading: false,
    },
    reducers: {
        // Функции для обработка продуктов
        // Может быть сортировка, фильтрация
    },
    extraReducers: () => {
        // Обработка асинхронного запроса
    },
})

export const productsActions = productsSlice.actions;
export const productsReducers = productsSlice.reducer;