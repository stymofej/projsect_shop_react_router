import './Shop.css'
import Card from '../Card/Card'
import hImg from '../../assets/hudi.webp'
import cImg from '../../assets/crosi.webp'
import bImg from '../../assets/bag.webp'
import greenKurtkaImg from '../../assets/green_kurtka.png'
import kepkaImg from '../../assets/kepka.png'
import kurtkaImg from '../../assets/kurtka.png'
import litnyaImg from '../../assets/litnya_suk.png'
import shortiImg from '../../assets/shorti.png'
import sweaterImg from '../../assets/sweater.png'
import blackImg from '../../assets/black_suk.png'
import bordoImg from '../../assets/bordo_suk.png'
import { useState } from "react";

export const products = [
    {
        id: 1,
        img: hImg,
        name: 'Худі оверсайз',
        price: 1299,
        size: ["S", "M", "L", "XL"],
        category: "Кофти",
        description: "Тепле худі вільного крою з капюшоном. Підходить для прохолодної погоди та повсякденного використання.",
        characteristics: {
            material: "80% бавовна, 20% поліестер",
            color: "Сірий",
            season: "Осінь / зима",
            style: "Streetwear",
            country: "Україна"
        }
    },
    {
        id: 2,
        img: cImg,
        name: 'Кросівки',
        price: 4599,
        size: ["S", "M", "L", "XL"],
        category: "Взуття",
        description: "Зручні кросівки на товстій підошві. Добре амортизують і підходять для щоденних прогулянок.",
        characteristics: {
            material: "Екошкіра, текстиль",
            color: "Білий",
            season: "Весна / осінь",
            style: "Casual",
            country: "В'єтнам"
        }
    },
    {
        id: 3,
        img: bImg,
        name: 'Рюкзак урбан',
        price: 1499,
        size: ["S", "M", "L", "XL"],
        category: "Аксесуари",
        description: "Місткий міський рюкзак з відділенням для ноутбука. Витримує щоденне навантаження.",
        characteristics: {
            material: "Водовідштовхувальний поліестер",
            color: "Чорний",
            season: "Всесезонний",
            style: "Urban",
            country: "Китай"
        }
    },
    // {
    //     id: 4,
    //     img: hImg,
    //     name: 'Футболка базова',
    //     price: 799,
    //     size: ["S", "M", "L", "XL"],
    //     category: "Футболки",
    //     description: "Базова бавовняна футболка вільного крою. Легко поєднується з будь-яким одягом.",
    //     characteristics: {
    //         material: "100% бавовна",
    //         color: "Білий",
    //         season: "Весна / літо",
    //         style: "Casual",
    //         country: "Україна"
    //     }
    // },
    // {
    //     id: 5,
    //     img: hImg,
    //     name: 'Джинси wide leg',
    //     price: 1899,
    //     size: ["S", "M", "L", "XL"],
    //     category: "Штани",
    //     description: "Джинси широкого крою з високою посадкою. Щільна тканина добре тримає форму.",
    //     characteristics: {
    //         material: "100% деним",
    //         color: "Синій",
    //         season: "Весна / осінь",
    //         style: "Streetwear",
    //         country: "Туреччина"
    //     }
    // },
    {
        id: 6,
        img: kepkaImg,
        name: 'Кепка streetwear',
        price: 599,
        size: ["S", "M", "L", "XL"],
        category: "Аксесуари",
        description: "Кепка з прямим козирком і регульованою застібкою ззаду. Підходить під різний стиль одягу.",
        characteristics: {
            material: "100% бавовна",
            color: "Чорний",
            season: "Весна / літо",
            style: "Streetwear",
            country: "Україна"
        }
    },
        {
        id: 7,
        img: kurtkaImg,
        name: 'Джинсова куртка',
        price: 2299,
        size: ["S", "M", "L", "XL"],
        category: "Куртки",
        description: "Класична джинсова куртка прямого крою. Підходить для прохолодних весняних і осінніх днів.",
        characteristics: {
            material: "100% бавовна",
            color: "Блакитний",
            season: "Весна / осінь",
            style: "Casual",
            country: "Туреччина"
        }
    },
    {
        id: 8,
        img: greenKurtkaImg,
        name: 'Бомбер',
        price: 2599,
        size: ["S", "M", "L"],
        category: "Куртки",
        description: "Легкий бомбер з трикотажними манжетами та блискавкою. Зручний у повсякденних образах.",
        characteristics: {
            material: "Поліестер, підкладка з бавовни",
            color: "Оливковий",
            season: "Весна / осінь",
            style: "Streetwear",
            country: "Китай"
        }
    },
    {
        id: 9,
        img: litnyaImg,
        name: 'Літня сукня',
        price: 1100,
        size: ["XS", "S", "M", "L"],
        category: "Сукні",
        description: "Легка сукня вільного крою з коротким рукавом. Приємна до тіла навіть у спеку.",
        characteristics: {
            material: "100% віскоза",
            color: "Бежевий",
            season: "Літо",
            style: "Casual",
            country: "Україна"
        }
    },
    {
        id: 10,
        img: blackImg,
        name: 'Сукня міді',
        price: 1650,
        size: ["XS", "S", "M", "L"],
        category: "Сукні",
        description: "Елегантна сукня довжини міді з поясом. Підходить для офісу та вечірніх виходів.",
        characteristics: {
            material: "70% віскоза, 30% поліестер",
            color: "Чорний",
            season: "Весна / осінь",
            style: "Classic",
            country: "Польща"
        }
    },
    {
        id: 11,
        img: shortiImg,
        name: 'Шорти карго',
        price: 899,
        size: ["S", "M", "L", "XL"],
        category: "Шорти",
        description: "Просторі шорти з бічними кишенями. Не сковують рухів і добре тримають форму.",
        characteristics: {
            material: "100% бавовна",
            color: "Хакі",
            season: "Літо",
            style: "Streetwear",
            country: "Україна"
        }
    },
    {
        id: 12,
        img: bordoImg,
        name: 'Сукня бордова',
        price: 749,
        size: ["XS", "S", "M"],
        category: "Сукні",
        description: "Стильна бордова сукня. Підходить для прогулянок та святкових виходів.",
        characteristics: {
            material: "100% поліестер",
            color: "Бордовий",
            season: "Весна / осінь",
            style: "Classic",
            country: "Польща"
        }
    },
    {
        id: 13,
        img: sweaterImg,
        name: 'Светр oversize',
        price: 1399,
        size: ["M", "L", "XL"],
        category: "Кофти",
        description: "М'який светр вільного крою з круглим вирізом. Добре зігріває в холодну пору року.",
        characteristics: {
            material: "60% акрил, 40% вовна",
            color: "Молочний",
            season: "Осінь / зима",
            style: "Casual",
            country: "Туреччина"
        }
    },
    // {
    //     id: 14,
    //     img: bImg,
    //     name: 'Шкарпетки (набір 3 пари)',
    //     price: 249,
    //     size: ["S", "M", "L"],
    //     category: "Аксесуари",
    //     description: "Набір бавовняних шкарпеток на щодень. Не втрачають форму після прання.",
    //     characteristics: {
    //         material: "80% бавовна, 20% еластан",
    //         color: "Білий, сірий, чорний",
    //         season: "Всесезонний",
    //         style: "Basic",
    //         country: "Україна"
    //     }
    // }
];

export default function Shop() {

    const [selectedCategory, setSelectedCategory] = useState("all");
    const [selectedPrice, setSelectedPrice] = useState("all");
    const [search, setSearch] = useState("");
    const categories = [...new Set(
    products.map(item => item.category)
)];




    const filteredClothes = products.filter(function (clothing) {
        if (selectedCategory === "all") {
            return true;
        } else {
            return clothing.category === selectedCategory;
        }
    });


    const priceClothes = filteredClothes.filter(function (clothing) {
        if (selectedPrice === "all") {
            return true;
        } else if (selectedPrice === "cheap") {
            return clothing.price < 500;
        } else if (selectedPrice === "medium") {
            return clothing.price >= 500 && clothing.price <= 1000;
        } else {
            return clothing.price > 1000;
        }
    });


    const finalClothes = priceClothes.filter(clothing =>
        clothing.name
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    return (
        <div className="page shop">

            <div className="filters">
                <input
                    type="text"
                    placeholder="Пошук одягу..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <h3 className="filter-title">Категорії:</h3>

<button
    className={selectedCategory === "all" ? "active" : ""}
    onClick={() => setSelectedCategory("all")}
>
    Всі
</button>

{categories.map(category => (
    <button
        key={category}
        className={selectedCategory === category ? "active" : ""}
        onClick={() => setSelectedCategory(category)}
    >
        {category}
    </button>
))}

               {/* <button
    className={selectedCategory === "all" ? "active" : ""}
    onClick={() => setSelectedCategory("all")}
>
    Всі
</button>

<button
    className={selectedCategory === "Футболки" ? "active" : ""}
    onClick={() => setSelectedCategory("Футболки")}
>
    Футболки
</button>

<button
    className={selectedCategory === "Кофти" ? "active" : ""}
    onClick={() => setSelectedCategory("Кофти")}
>
    Кофти
</button>

<button
    className={selectedCategory === "Штани" ? "active" : ""}
    onClick={() => setSelectedCategory("Штани")}
>
    Штани
</button>

<button
    className={selectedCategory === "Аксесуари" ? "active" : ""}
    onClick={() => setSelectedCategory("Аксесуари")}
>
    Аксесуари
</button> */}

                <h3 className="filter-title">Ціна:</h3>

                <button
    className={selectedPrice === "all" ? "active" : ""}
    onClick={() => setSelectedPrice("all")}
>
    Всі ціни
</button>

<button
    className={selectedPrice === "cheap" ? "active" : ""}
    onClick={() => setSelectedPrice("cheap")}
>
    До 500 грн
</button>

<button
    className={selectedPrice === "medium" ? "active" : ""}
    onClick={() => setSelectedPrice("medium")}
>
    500–1000 грн
</button>

<button
    className={selectedPrice === "expensive" ? "active" : ""}
    onClick={() => setSelectedPrice("expensive")}
>
    Більше 1000 грн
</button>
            </div>

            <h1>ТОВАРИ</h1>

            <div className="products">
                {finalClothes.map((item) => (
                    <Card
                        key={item.id}
                        id={item.id}
                        img={item.img}
                        name={item.name}
                        price={item.price}
/>          
                ))}
            </div>

        </div>
    )
}