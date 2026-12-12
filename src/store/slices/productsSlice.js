import { createSlice } from "@reduxjs/toolkit";
import { loadProducts } from "../services/loadProducts";

const productsSlice = createSlice({
    name: 'products',
    initialState: {
        products: [],
        error: '',
        isLoading: true,
    },
    reducers: {
        // Функции для обработка продуктов
        // Может быть сортировка, фильтрация
    },
    extraReducers: (builder) => {
        builder
            .addCase(loadProducts.pending, (state) => {
                console.log('Сервис запущен');
                state.isLoading = true;
                state.error = undefined;
            })
            .addCase(loadProducts.fulfilled, (state, actions) => {
                console.log('Сервис выполнен успешно');
                state.isLoading = false;
                state.products = actions.payload.products.map((el) => {
                    return {
                        id: el.id,
                        name: el.title,
                        description: el.description,
                        category: el.category,
                        price: el.price,
                        rating: el.rating,
                        stock: el.stock,
                        tags: el.tags,
                        brand: el.brand,
                        images: el.images,
                    }
                })
            })
            .addCase(loadProducts.rejected, (state, actions) => {
                console.log('Сервис выполнен с ошибкой');
                state.isLoading = false;
                state.error = actions.payload;
            });
    },
})

export const productsActions = productsSlice.actions;
export const productsReducers = productsSlice.reducer;