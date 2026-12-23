import { products } from '../Shop/Shop'
import { Link } from 'react-router-dom'
import './Cart.css'

function Cart({  cart, removeFromCart, increaseQuantity, decreaseQuantity }) {

    console.log(cart)
    // Для каждой записи кошика { id, quantity } находим полный товар
    // в products и добавляем к нему quantity
    const cartProducts = cart.map(item => {
        const product = products.find(
            product => product.id === item.id
        );

        return {
            ...product,
            quantity: item.quantity
        };
    });





    let totalPrice = 0;
    for (let i = 0; i < cartProducts.length; i++) {
        totalPrice += cartProducts[i].price * cartProducts[i].quantity;
    }


    return (
        <div className="page cart">
            <h1 className="cart_title">МІЙ КОШИК</h1>

            
            <div className="cart_total">
                        <h2>Разом: {totalPrice} грн</h2>
                        <Link to="/Checkout">Оформити замовлення</Link>
                    </div>
                    

            {cartProducts.length === 0 ? (
                <p className="cart_empty">
                    Ваш кошик поки порожній
                </p>
            ) : (
                <div className="cart_products">
                    {cartProducts.map(product => (
                        <div className="cart_item" key={product.id}>

                            <div className="cart_image">
                                <img
                                    src={product.img}
                                    alt={product.name}
                                />
                            </div>

                            <div className="cart_info">
                                <h2>{product.name}</h2>

                                <p className="cart_price">
                                    {product.price} грн
                                </p>
                            </div>

                            <p>Кількість: {product.quantity}</p>
            <div className="cart_quantity">
                <button onClick={() => decreaseQuantity(product.id)}>−</button>
                <span>{product.quantity}</span>
                <button onClick={() => increaseQuantity(product.id)}>+</button>
            </div>
                            <button
                                className="product_delete"
                                onClick={() => removeFromCart(product.id)}
                            >
                                Видалити
                            </button>

                        </div>
                    ))}
                </div>
                
            )}
        </div>
    )
}

export default Cart