// Селектор нужен для получения данных по определенному продукту
export const getProductById = (state, id) => {
    // state.названиеСлайса.навзаниеПоля
    const products = state.products.products;
    return products.find(el => el.id == id);
};