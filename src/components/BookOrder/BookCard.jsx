export default function BookCard({ book, onChange }) {
    const { title, author, price, qty, type, cover } = book;
  
    function patch(fields) {
      onChange(fields);
    }
  
    return (
      <div className="book-card">
        <h3>{title}</h3>
        <p>{author}</p>
        <p>Цена: {price} руб.</p>
  
        <div>
          <button onClick={() => patch({ qty: Math.max(0, qty - 1) })}>−</button>
          <span> {qty} </span>
          <button onClick={() => patch({ qty: qty + 1 })}>+</button>
        </div>
  
        <div>
          <label>
            <input
              type="radio"
              checked={type === 'paper'}
              onChange={() => patch({ type: 'paper', cover: cover || 'soft' })}
            />
            Бумажная
          </label>
          <label>
            <input
              type="radio"
              checked={type === 'ebook'}
              onChange={() => patch({ type: 'ebook', cover: undefined })}
            />
            Электронная
          </label>
        </div>
  
        {type === 'paper' && (
          <div>
            <label>
              <input
                type="radio"
                checked={cover === 'soft'}
                onChange={() => patch({ cover: 'soft' })}
              />
              Мягкая (+0)
            </label>
            <label>
              <input
                type="radio"
                checked={cover === 'hard'}
                onChange={() => patch({ cover: 'hard' })}
              />
              Твёрдая (+200)
            </label>
          </div>
        )}
      </div>
    );
  }