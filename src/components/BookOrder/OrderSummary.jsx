export default function OrderSummary({ booksCount, total }) {
    return (
      <div className="summary">
        <p>Книг: {booksCount}</p>
        <p>Итого: {total} руб.</p>
      </div>
    );
  }