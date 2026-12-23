
import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { products } from '../Shop/Shop'
import './ProductDetails.css'

export default function ProductDetails({ addToCart }) {
    const { id } = useParams()

    const product = products.find(
        item => item.id === Number(id)
    )

    const [selectedSize, setSelectedSize] = useState(
        product ? product.size[0] : ""
    )

    if (!product) {
        return <h2>Товар не знайдено</h2>
    }

    return (
        <div className="page product">
            <Link to="/Shop" className="product_back">
                ← До товарів
            </Link>

            <div className="product_layout">

                <div className="product_image">
                    <img src={product.img} alt={product.name} />
                </div>

                <div className="product_info">
                    <h1>{product.name}</h1>

                    <span className="product_category">
                        {product.category}
                    </span>

                    <p className="product_price">
                        {product.price} грн
                    </p>

                    <p className="product_description">
                        {product.description}
                    </p>

                    <div className="product_sizes">
                        <strong>Розмір:</strong>

                        {product.size.map(size => (
                            <button
                                key={size}
                                className={
                                    selectedSize === size
                                        ? "size_btn active"
                                        : "size_btn"
                                }
                                onClick={() => setSelectedSize(size)}
                            >
                                {size}
                            </button>
                        ))}
                    </div>

                    <button
                        className="product_buy"
                        onClick={() => addToCart(product)}
                    >
                        До кошика
                    </button>

                    <h2>Характеристики</h2>

                    <div className="characteristics">
                        <div className="char_row">
                            <span>Матеріал</span>
                            <span>{product.characteristics.material}</span>
                        </div>

                        <div className="char_row">
                            <span>Колір</span>
                            <span>{product.characteristics.color}</span>
                        </div>

                        <div className="char_row">
                            <span>Сезон</span>
                            <span>{product.characteristics.season}</span>
                        </div>

                        <div className="char_row">
                            <span>Стиль</span>
                            <span>{product.characteristics.style}</span>
                        </div>

                        <div className="char_row">
                            <span>Країна</span>
                            <span>{product.characteristics.country}</span>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    )
}
