import { Route, Routes } from 'react-router-dom';
import './css/Content.css';
import Cards from './Cards';
import Basket from './Basket';
import About from './About';
import ProductCard from './ProductCard';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { loadProducts } from '../store/services/loadProducts';

export default function Content() {
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(loadProducts());
    }, [dispatch]);

  return (
    <div className='content_wrapp'>
        <Routes>
            <Route path='/' element={<Cards />} />
            <Route path='/:id' element={<ProductCard />} />
            <Route path='/basket' element={<Basket />} />
            <Route path='/about' element={<About />} />
        </Routes>
    </div>
  );
};