import { useParams } from 'react-router-dom'
import './css/ProductCard.css'

export default function ProductCard() {
    const { id } = useParams() // Это ID из URL. Так мы узнаем, какой продукт открыт

    return (
        <div className='product-card-wrapp'>
            <h3>ProductCard</h3>
            <p>Личная страничка продукта</p>
        </div>
    );
};