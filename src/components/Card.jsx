import { useMemo } from 'react';
import './css/Card.css'

export default function Card(props) {
    const {product, onClick} = props;
    const {name, price, images} = product;

    const priceForm = useMemo(() => {
        const RUB_PER_DOLLAR = 82.7;
        return `${(price*RUB_PER_DOLLAR).toFixed(2)} руб.`;
    }, [price])

    return (
        <div 
            className="card-wrapp" 
            onClick={onClick}
        >
            <img src={images[0]} alt="" />
            <h3>{name}</h3>
            <p>{priceForm}</p>
        </div>
    );
};