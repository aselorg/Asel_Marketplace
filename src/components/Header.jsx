import { Link } from 'react-router-dom';
import './css/Header.css';
import { useCallback, useEffect, useState } from 'react';
import { productsActions } from '../store/slices/productsSlice';
import { useDispatch } from 'react-redux';

export default function Header() {
    const [searchРhrase, setSearchРhrase] = useState('');
    const dispatch = useDispatch();

    const handleInput = useCallback((event) => {
        const text = event.target.value;
        setSearchРhrase(text);
    }, []);

    useEffect(() => {
        // При изменении searchРhrase срабатывает searchProducts в slice
        dispatch(productsActions.searchProducts({ searchРhrase }));
    }, [dispatch, searchРhrase]);

    return (
        <div className='header_wrapp'>
            <section className='header_section'>
                <h3 className='header_h3'>𓅝 Сообщество фламингосов</h3>
                <input 
                    className='header_input' 
                    type="text" 
                    placeholder='Поиск'
                    onInput={handleInput}
                />
            </section>
            <nav className='header_nav'>
                <Link to='/'>🏠︎ Главная</Link>
                <Link to='/basket'>✉ Корзина</Link>
                <Link to='/about'>🛈 О нас</Link>
            </nav>
        </div>
    )
}