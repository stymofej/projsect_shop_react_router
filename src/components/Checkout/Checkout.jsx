import './Checkout.css'
import { Link } from 'react-router-dom'
import { products } from '../Shop/Shop'
import emailjs from '@emailjs/browser'
import Swal from 'sweetalert2'
import { emailConfig } from '../../emailConfig'
import { useState, useEffect } from 'react'

export default function Checkout({ cart, setCart }) {

    const [name, setName] = useState('')
    const [phone, setPhone] = useState('')
    const [email, setEmail] = useState('')
    const [city, setCity] = useState('')
    const [cities, setCities] = useState([]);
     const [selectedCity, setSelectedCity] = useState(null);
    const [vid, setVid] = useState('')
    const [warehouses, setWarehouses] = useState([])
    const [vidSearch, setVidSearch] = useState('')
    const [delivery, setDelivery] = useState('Нова пошта')
    const [payment, setPayment] = useState('При отриманні')



    async function searchCities(value) {
  try {
    const response = await fetch(
      "https://api.novaposhta.ua/v2.0/json/",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
  body: JSON.stringify({
  apiKey: "5543d3f63a80cde63ab5f229ba09dbda",
  modelName: "Address",
  calledMethod: "searchSettlements",
  methodProperties: {
    CityName: value,
    Limit: "10",
    Page: "1"
  }
})
      }
    );

    const result = await response.json();
    if (result.success) {
      setCities(result.data[0]?.Addresses || []);
    } else {
      console.log(result.errors);
      setCities([]);
    }
  } catch (error) {
    console.log("Помилка:", error);
  }
}

// Поиск отделений по выбранному городу
async function searchWarehouses(cityRef) {
    const response = await fetch("https://api.novaposhta.ua/v2.0/json/", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            apiKey: "5543d3f63a80cde63ab5f229ba09dbda",
            modelName: "Address",
            calledMethod: "getWarehouses",
            methodProperties: {
                CityRef: cityRef
            }
        })
    })

    const result = await response.json()
    setWarehouses(result.data)
}


    // Отбираем отделения по тому, что ввёл покупатель
    const foundWarehouses = warehouses.filter(item => {
        const text = vidSearch.trim().toLowerCase()

        // Если введены только цифры, ищем по номеру отделения
        if (/^\d+$/.test(text)) {
            return item.Number === text
        }

        return item.Description.toLowerCase().includes(text)
    })

    // Получаем полную информацию о товарах
    const cartProducts = cart.map(item => {
        const product = products.find(
            product => product.id === item.id
        )

        return {
            ...product,
            quantity: item.quantity
        }
    })

    // Считаем стоимость товаров
    const totalPrice = cartProducts.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    )

    // Статичная стоимость доставки
    const deliveryPrice = 80

    const total = totalPrice + deliveryPrice








    async function handleSubmit(e) {
    e.preventDefault()

    if (cart.length === 0) {
        alert('Кошик порожній!')
        return
    }

    if (delivery === 'Нова пошта' && vid === '') {
        alert('Оберіть відділення зі списку!')
        return
    }

    // Формируем список товаров
    const orderItems = cartProducts.map(item =>
        `${item.name} — ${item.quantity} шт. — ${item.price * item.quantity} грн`
    ).join('\n')

    // Собираем данные заказа
   const order = {
    customer_name: name,
    customer_phone: phone,
    customer_email: email,

    delivery_service: delivery,
    delivery_city: selectedCity?.Present || '',
    delivery_city_ref: selectedCity?.Ref || '',
    delivery_branch: vid,
    payment_method: payment,

    order_items: orderItems,
    total_price: total
}

    try {
        // Отправляем письмо через EmailJS
        await emailjs.send(
            emailConfig.serviceID,
            emailConfig.templateID,
            order,
            emailConfig.publicKey
        )

        // Показываем успешное уведомление
       await Swal.fire({
    icon: 'success',
    title: 'Замовлення оформлено!',
    text: 'Ваше замовлення успішно надіслано.',
    confirmButtonText: 'Чудово!',
    customClass: {
        popup: 'shop-alert'
    }
})

        // Очищаем корзину только после отправки
        setCart([])

    } catch (error) {
        console.error('Помилка відправки:', error)

      Swal.fire({
    icon: 'error',
    title: 'Помилка!',
    text: 'Не вдалося надіслати замовлення. Спробуйте ще раз.',
    confirmButtonText: 'Зрозуміло',
    customClass: {
        popup: 'shop-alert'
    }
})
    }
}


useEffect(() => {
  if (city.length < 2 || selectedCity) {
    setCities([]);
    return;
  }

  const timer = setTimeout(() => {
    searchCities(city);
  }, 500);

  return () => clearTimeout(timer);

}, [city, selectedCity]);


    return (
        <div className="page checkout">

            <h1>ОФОРМЛЕННЯ ЗАМОВЛЕННЯ</h1>

            <form onSubmit={handleSubmit}>

                {/* ТОВАРЫ */}
                <div className="checkout_block">
                    <h2>1. Товари в замовленні</h2>

                    {cartProducts.map(product => (
                        <div className="checkout_product" key={product.id}>

                            <img src={product.img} alt={product.name} />

                            <div>
                                <h3>{product.name}</h3>
                                <p>Кількість: {product.quantity}</p>
                                <p>
                                    {product.price * product.quantity} грн
                                </p>
                            </div>

                        </div>
                    ))}
                </div>

                {/* ДАННЫЕ ПОЛУЧАТЕЛЯ */}
<div className="checkout_block">
    <h2>2. Дані отримувача</h2>

    <input
        type="text"
        placeholder="Прізвище та ім'я"
        value={name}
        onChange={e => setName(e.target.value)}
        required
    />

    <input
        type="tel"
        placeholder="Номер телефону"
        value={phone}
        onChange={e => setPhone(e.target.value)}
        required
    />

    <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
        required
    />

    <div className="delivery">
        <h3>Місто доставки</h3>

        <input
            type="text"
            placeholder="Введіть назву міста"
            value={city}
            onChange={e => {
                setCity(e.target.value)
                setSelectedCity(null)
                setWarehouses([])
                setVid('')
                setVidSearch('')
            }}
            required
        />

        {cities.length > 0 && (
            <ul className="cities-list">
                {cities.map(item => (
                    <li key={item.Ref}>
                        <button
                            type="button"
                            onClick={() => {
  setSelectedCity(item)
  setCity(item.Present)
  setCities([])
  setVid('')
  setVidSearch('')
  searchWarehouses(item.DeliveryCity)
}}
                        >
                            {item.Present}
                        </button>
                    </li>
                ))}
            </ul>
        )}
    </div>

    <div className="delivery">
        <h3>Відділення</h3>

        <input
            type="text"
            placeholder="Номер відділення або вулиця"
            value={vidSearch}
            onChange={e => {
                setVidSearch(e.target.value)
                setVid('')
            }}
        />

        {vidSearch !== '' && vid === '' && (
            <ul className="cities-list">
                {foundWarehouses.slice(0, 10).map(item => (
                    <li key={item.Ref}>
                        <button
                            type="button"
                            onClick={() => {
                                setVid(item.Description)
                                setVidSearch(item.Description)
                            }}
                        >
                            {item.Description}
                        </button>
                    </li>
                ))}
            </ul>
        )}
    </div>
</div>

                {/* ДОСТАВКА И ОПЛАТА */}
                <div className="checkout_block">
                    <h2>3. Доставка та оплата</h2>

                    <label>Спосіб доставки:</label>

                    <select
                        value={delivery}
                        onChange={e => setDelivery(e.target.value)}
                    >
                        <option>Нова пошта</option>
                        <option>Укрпошта</option>
                    </select>

                    <label>Спосіб оплати:</label>

                    <select
                        value={payment}
                        onChange={e => setPayment(e.target.value)}
                    >
                        <option>При отриманні</option>
                        <option>Карткою онлайн</option>
                    </select>

                </div>

                {/* ИТОГ */}
                <div className="checkout_block">
                    <h2>4. Підсумок замовлення</h2>

                    <p>Товари: {totalPrice} грн</p>
                    <p>Доставка: {deliveryPrice} грн</p>

                    <h2>Разом: {total} грн</h2>

                    <button type="submit" >
                        Підтвердити замовлення
                    </button>

                    <Link to="/Cart">
                        Повернутися до кошика
                    </Link>
                </div>

            </form>

        </div>
    )
}