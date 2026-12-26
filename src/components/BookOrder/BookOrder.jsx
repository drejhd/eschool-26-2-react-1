import { useState } from 'react';
import BookCard from './BookCard';
import DeliveryOptions from './DeliveryOptions';
import GiftSection from './GiftSection';
import OrderSummary from './OrderSummary';

const initialBooks = [
  { id: 1, title: 'Дюна', author: 'Фрэнк Герберт', price: 900, qty: 0, type: 'paper', cover: 'soft' },
  { id: 2, title: 'Мастер и Маргарита', author: 'Михаил Булгаков', price: 400, qty: 0, type: 'ebook' },
  { id: 3, title: 'Атомные привычки', author: 'Джеймс Клир', price: 650, qty: 0, type: 'paper', cover: 'soft' },
];

const initialDelivery = { method: 'pickup', address: '', giftWrap: false, point: '' };

function makeInitial() {
  return {
    books: initialBooks.map(b => ({ ...b })),
    delivery: { ...initialDelivery },
    isGift: false,
    giftNote: '',
    sent: false,
  };
}

export default function BookOrder() {
  const [order, setOrder] = useState(makeInitial);

  function changeBook(id, patch) {
    setOrder(prev => ({
      ...prev,
      sent: false,
      books: prev.books.map(b => (b.id === id ? { ...b, ...patch } : b)),
    }));
  }

  function changeDelivery(patch) {
    setOrder(prev => ({
      ...prev,
      sent: false,
      delivery: { ...prev.delivery, ...patch },
    }));
  }

  function changeGift(patch) {
    setOrder(prev => ({ ...prev, ...patch, sent: false }));
  }

  function reset() {
    setOrder(makeInitial());
  }

  function submit() {
    setOrder(prev => ({ ...prev, sent: true }));
  }

  const booksCount = order.books.reduce((s, b) => s + b.qty, 0);
  const total = order.books.reduce((s, b) => {
    const cover = b.type === 'paper' && b.cover === 'hard' ? 200 : 0;
    return s + b.qty * (b.price + cover);
  }, 0) + (order.delivery.method === 'courier' && order.delivery.giftWrap ? 100 : 0);

  return (
    <section className="book-order">
      <h2>Заказ книг</h2>

      {order.books.map(b => (
        <BookCard key={b.id} book={b} onChange={patch => changeBook(b.id, patch)} />
      ))}

      <DeliveryOptions delivery={order.delivery} onChange={changeDelivery} />
      <GiftSection
        isGift={order.isGift}
        giftNote={order.giftNote}
        onChange={changeGift}
      />

      <OrderSummary booksCount={booksCount} total={total} />

      <div>
        <button onClick={reset}>Сбросить</button>
        <button disabled={booksCount === 0} onClick={submit}>
          Оформить заказ
        </button>
      </div>

      {order.sent && <pre>{JSON.stringify(order, null, 2)}</pre>}
    </section>
  );
}