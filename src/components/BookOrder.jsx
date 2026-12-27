import { useState } from 'react';
import BookCard from './BookCard';
import DeliveryOptions, { PICKUP_POINTS } from './DeliveryOptions';
import GiftSection from './GiftSection';
import OrderSummary from './OrderSummary';

const INITIAL_BOOKS = [
    { id: 1, title: 'Дюна', author: 'Фрэнк Герберт', price: 900, qty: 0, type: 'paper', cover: 'soft' },
    { id: 2, title: 'Мастер и Маргарита', author: 'Михаил Булгаков', price: 400, qty: 0, type: 'ebook' },
    { id: 3, title: 'Атомные привычки', author: 'Джеймс Клир', price: 650, qty: 0, type: 'paper', cover: 'soft' },
];

const INITIAL_DELIVERY = {
    method: 'pickup',
    point: PICKUP_POINTS[0],
    address: '',
    giftWrap: false,
};

function BookOrder() {
    const [books, setBooks] = useState(INITIAL_BOOKS);
    const [delivery, setDelivery] = useState(INITIAL_DELIVERY);
    const [isGift, setIsGift] = useState(false);
    const [giftNote, setGiftNote] = useState('');
    const [sent, setSent] = useState(false);

    const handleBookChange = (bookId, patch) => {
        setBooks((prevBooks) =>
            prevBooks.map((book) =>
                book.id === bookId ? { ...book, ...patch } : book
            )
        );
        setSent(false);
    };

    const handleDeliveryChange = (patch) => {
        setDelivery((prev) => ({ ...prev, ...patch }));
        setSent(false);
    };

    const handleGiftChange = (patch) => {
        if ('isGift' in patch) setIsGift(patch.isGift);
        if ('giftNote' in patch) setGiftNote(patch.giftNote);
        setSent(false);
    };

    const handleReset = () => {
        setBooks(INITIAL_BOOKS);
        setDelivery(INITIAL_DELIVERY);
        setIsGift(false);
        setGiftNote('');
        setSent(false);
    };

    const booksCount = books.reduce((sum, book) => sum + book.qty, 0);

    const booksTotal = books.reduce((sum, book) => {
        const coverExtra = book.type === 'paper' && book.cover === 'hard' ? 200 : 0;
        return sum + book.qty * (book.price + coverExtra);
    }, 0);

    const wrapCost = delivery.method === 'courier' && delivery.giftWrap ? 100 : 0;
    const total = booksTotal + wrapCost;

    const handleSubmit = (e) => {
        e.preventDefault();
        if (booksCount === 0) return;
        setSent(true);
    };

    const order = {
        books: books.filter((b) => b.qty > 0),
        delivery:
            delivery.method === 'pickup'
            ? { method: 'pickup', point: delivery.point}
            : { method: 'courier', address: delivery.address, giftWrap: delivery.giftWrap },
        isGift,
        ...(isGift ? { giftNote } : {}),
        booksCount,
        total,
    };

    return (
        <section className='section'>
            <h2>Задача 2. Заказ книг</h2>

            <form onSubmit={handleSubmit}>
                <div className='books-list'>
                    {books.map((book) => (
                        <BookCard
                            key={book.id}
                            book={book}
                            onChange={(patch) => handleBookChange(book.id, patch)}
                        />
                    ))}
                </div>

                <DeliveryOptions 
                    delivery={delivery}
                    onChange={handleDeliveryChange}
                />

                <GiftSection 
                    isGift={isGift}
                    giftNote={giftNote}
                    onChange={handleGiftChange}
                />

                <OrderSummary booksCount={booksCount} total={total} />

                <div className='order-actions'>
                    <button
                        type='submit'
                        className='btn btn-primary'
                        disabled={booksCount === 0}
                    >
                        Оформить заказ
                    </button>

                    <button type='button' className='btn' onClick={handleReset}>
                        Сбросить
                    </button>
                </div>
            </form>

            {sent && (
                <div className='order-result'>
                    <h3>Заказ оформлен!</h3>
                    <pre>{JSON.stringify(order, null, 2)}</pre>
                </div>
            )}
        </section>
    );
}

export default BookOrder