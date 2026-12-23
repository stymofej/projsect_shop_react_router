
import { Link } from 'react-router-dom'
import './Home.css'

export default function Home() {
    return (
        <div className="page home">
            <section className="hero">
                <div className="hero_content">
                    <h1>
                        СТИЛЬНИЙ ОДЯГ
                        <br />
                        НА КОЖЕН ДЕНЬ
                    </h1>
                    <p>
                        Сучасні колекції для тих,
                        <br />
                        хто цінує комфорт і стиль.
                    </p>
                    <Link to="/Shop" className="btn">
                        Перейти до товарів →
                    </Link>
                </div>
                <div className="hero_image">
                    {}
                </div>
            </section>
            <section className="brands">
                <span>NIKE</span>
                <span>adidas</span>
                <span>PUMA</span>
                <span>ZARA</span>
                <span>H&M</span>
            </section>

        </div>
    )
}
