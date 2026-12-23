
import './Card.css'
import { Link } from 'react-router-dom'

export default function Card({ img, name, price, id }) {
    return (
        <div className="Card">
            <img src={img} alt={name} />

            <h2>{name}</h2>

            <span>{price} грн</span>

            <Link to={`/product/${id}`} className="link1">
                Детальніше
            </Link>
        </div>
    )
}
