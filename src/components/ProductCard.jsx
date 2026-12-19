import { useParams } from 'react-router-dom'
import './css/ProductCard.css'
import { useSelector } from 'react-redux';
import { getProductById } from '../store/selectors/getProductById';

export default function ProductCard() {
    const { id } = useParams() // Это ID из URL. Так мы узнаем, какой продукт открыт
    const currentProduct = useSelector((state) => getProductById(state, +id));
    console.log(currentProduct);
    

    return (
        <div className='product-card-wrapp'>
            <img src="https://catalog-cdn.detmir.st/media/gajhLTiYGdN8iXdOZ6nXvK7QlHooRB56VtAxofRCw7U=.jpeg" alt="" />
            <div className="product-card-content">
                <h3>Фламинго</h3>
                <p>Мягкая подушка-игрушка Ферлинго, кукла-птичка с длинными лапками, розовый Ферлинго, мультяшная кукла-животное, украшение для дома.
                </p>
                <p>Количество: 256 штук</p>
                <p>Цена: 120 руб.</p>
                <p>Рэйтинг: 3.05 звёзд</p>
                <p>Категория: мягкие игрушки</p>
                <p>Врэнд: Хуолиняо</p>
                <br />
                <span>#игрушки</span>
            </div>
        </div>
    );
};