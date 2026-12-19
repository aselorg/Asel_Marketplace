import { useParams } from 'react-router-dom'
import './css/ProductCard.css'
import { useSelector } from 'react-redux';
import { getProductById } from '../store/selectors/getProductById';

export default function ProductCard() {
    const { id } = useParams() // Это ID из URL. Так мы узнаем, какой продукт открыт
    const currentProduct = useSelector((state) => getProductById(state, +id));
    console.log(currentProduct);
    if (currentProduct == undefined) {
        return (
            <p>loading</p>
        )
    }


    return (
        <div className='product-card-wrapp'>
            <section>
                <img src={currentProduct.images[0]} alt="" />
            </section>
            <div className="product-card-content">
                <h3>{currentProduct.name}</h3>
                <p className='product-description'>{currentProduct.description}</p>
                <p className='product-stock'>Stock: {currentProduct.stock}</p>
                <p className='product-price'>{currentProduct.price} Rub.</p>
                <p className='product-rating'>Rate: {currentProduct.rating} ★</p>
                <p className='product-category'>Category: {currentProduct.category}</p>
                <p className='product-brand'>Brand: {currentProduct.brand}</p>
                <br />
                {currentProduct.tags.map(tag => {
                    return (
                        <span>#{tag}</span>
                    )
                })}
            </div>
        </div>
    );
};