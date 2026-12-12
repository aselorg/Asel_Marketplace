import { useCallback, useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import './css/Cards.css'
import Card from './Card';
import { useSelector } from 'react-redux';
import { getProducts } from '../store/selectors/getProducts';
import { loadProducts } from '../store/services/loadProducts';
import { useNavigate } from 'react-router-dom';

const URLS = [
  'https://avatars.mds.yandex.net/i?id=9d232fb1744468dc1deddd9ac4d0481b_l-4893408-images-thumbs&n=13',
  'https://avatars.mds.yandex.net/i?id=1966cac168d9b170537f0270eec03240_l-9217732-images-thumbs&n=13',
  'https://good.kz/wp-content/uploads/2024/01/Pomegranate_4.webp',
  'https://i.pinimg.com/originals/b8/2f/69/b82f69a0e74be6bffdb4199813c1597b.jpg',
  'https://i.pinimg.com/originals/7e/a8/a9/7ea8a90133ce49d785b6067890631364.jpg',
  'https://www.sertifike.com/wp-content/uploads/2025/04/Oyuncaklar-1.jpg',
]

export default function Cards() {
    const [urlAddress, setUrlAddress] = useState(URLS[0]);
    const { products, error, isLoading } = useSelector(getProducts);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    
    const handleOpenCard = useCallback((id) => {
        console.log(id);
        navigate(`/${id}`)
    }, [navigate]);

    useEffect(() => {
        dispatch(loadProducts())

        let nowIs = 0;
        setInterval(() => {
        nowIs += 1;
        if (nowIs == URLS.length) {
            nowIs = 0
        }
        setUrlAddress(URLS[nowIs])
        }, 2000);
    }, [dispatch])

    if (isLoading) {
        return (
        <div className="loader_wrapp">
            <div className="loader" />
        </div>
        );
    };

    if (error) {
        return (
        <div className="error_wrapp">
            <div className="error">
            <h3>Произошла ошибка</h3>
            <p>{error}</p>
            </div>
        </div>
        );
    };

    return (
        <div className="cards_wrapp">
            <div className="cards_banner">
                <img src={urlAddress} alt="" />
            </div>
            <div className="cards_container">
                <h1>Наши продукты</h1>
                <div className="cards_grid">
                {products.map((product, index) => {
                    return (
                    <Card
                        key={index}
                        product={product}
                        onClick={() => handleOpenCard(product.id)}
                    />
                    );
                })}
                </div>
            </div>
        </div>
    );
};