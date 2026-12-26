import { useRef, useState } from 'react';
import CardList from './CardList';
import { initialCards } from './CardsControlled';

export default function CardsUncontrolled() {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  const filtered = initialCards.filter(c => {
    const q = query.toLowerCase();
    return c.title.toLowerCase().includes(q) || c.description.toLowerCase().includes(q);
  });

  function handleChange(e) {
    setQuery(e.target.value);
  }

  function clear() {
    setQuery('');
    if (inputRef.current) inputRef.current.value = '';
    inputRef.current?.focus();
  }

  return (
    <section>
      <h2>Карточки (неконтролируемый фильтр)</h2>
      <input
        ref={inputRef}
        defaultValue=""
        onChange={handleChange}
        placeholder="Фильтр..."
      />
      <button onClick={clear}>Очистить</button>
      <CardList cards={filtered} />
    </section>
  );
}