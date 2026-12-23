import './App.css'
import './preloader.css'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import { useState } from 'react'
import { useEffect } from "react";
import { Toaster } from 'sonner';
import { toast } from 'sonner';



import Home from './components/Home/Home'
import Shop from './components/Shop/Shop'
import AboutUs from './components/AboutUs/AboutUs'
import Contacts from './components/Contacts/Contacts'
import ProductDetails from './components/ProductDetails/ProductDetails'
import Cart from './components/Cart/Cart'
import Checkout from './components/Checkout/Checkout';
import './responsive.css'

function App() {
   const [cart, setCart] = useState(() => {
  const savedCart = localStorage.getItem("cart");
  return savedCart ? JSON.parse(savedCart) : [];
});



useEffect(() => {
  localStorage.setItem("cart", JSON.stringify(cart));
}, [cart]);




  function addToCart(product) {
    const existingProduct = cart.find(
        item => item.id === product.id
    );

    if (existingProduct) {
        setCart(cart.map(item =>
            item.id === product.id
                ? { ...item, quantity: item.quantity + 1 }
                : item
        ));
    } else {
        setCart([
            ...cart,
            { id: product.id, quantity: 1 }
        ]);
    }

    toast.success('Товар добавлен в корзину!');
}





    function removeFromCart(id) {
        // Оставляем всё, кроме товара с этим id
        setCart(cart.filter(item => item.id !== id));
    }

    // Общее количество штук (а не количество разных товаров)
    const cartCount = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );






    function increaseQuantity(id) {
  setCart(cart.map(item =>
    item.id === id
      ? { ...item, quantity: item.quantity + 1 }
      : item
  ));
}


function decreaseQuantity(id) {
  setCart(cart.map(item =>
    item.id === id && item.quantity > 1
      ? { ...item, quantity: item.quantity - 1 }
      : item
  ));
}







const [loading, setLoading] = useState(true)   // true = загружается

useEffect(() => {
    const timer = setTimeout(() => {
        setLoading(false)                      // загрузка закончилась
    }, 1000)                                   // 1000 мс = 1 секунда

    return () => clearTimeout(timer)           // убираем таймер
}, [])                                         // [] = запустить при открытии


if (loading) {
    return (
        <div className="preloader">
            <h1>SHOP.<span>CO</span></h1>
            <div className="loader"></div>
            <p>Завантаження магазину...</p>
        </div>
    )
}

    return (



        
        <BrowserRouter>
         <Toaster position="top-right" richColors />

            <div className="box">
                <nav>
                    <Link to="/" className="logo">
                        SHOP.<span>CO</span>
                    </Link>

                    <div className="nav_item">
                        <Link to="/">Головна</Link>
                        <Link to="/Shop">Товари</Link>
                        <Link to="/AboutUs">Про нас</Link>
                        <Link to="/Contacts">Контакти</Link>
                        <Link to="/Cart">
                            Корзина ({cartCount})
                        </Link>
                    </div>
                </nav>
            </div>

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/Shop" element={<Shop />} />
                <Route path="/AboutUs" element={<AboutUs />} />
                <Route path="/Contacts" element={<Contacts />} />
                <Route
    path="/Checkout"
    element={
        <Checkout
            cart={cart}
            setCart={setCart}
        />
    }
/>
                <Route
                    path="/product/:id"
                    element={<ProductDetails addToCart={addToCart} />}
                />

                
                <Route
    path="/Cart"
    element={
        <Cart
            cart={cart}
            removeFromCart={removeFromCart}
            increaseQuantity={increaseQuantity}
            decreaseQuantity={decreaseQuantity}
        />
    }
/>
            </Routes>

        </BrowserRouter>
    )
}

export default App