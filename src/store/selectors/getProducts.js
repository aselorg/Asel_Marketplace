// Селектор нужен для получения данных из стора
export const getProducts = (state) => {
    // state.названиеСлайса.навзаниеПоля
    const products = state.products.products;
    const error = state.products.error;
    const isLoading = state.products.isLoading;
    return { products, error, isLoading };
};