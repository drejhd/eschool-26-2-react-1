import { useRef, useState } from 'react';
import CardList from './CardList';

export const initialCards = [
  { id: 1, title: 'Солнечный свет', description: 'Доходит до Земли за 8 минут 20 секунд.' },
  { id: 2, title: 'Юпитер', description: 'В Юпитере поместилось бы больше 1300 Земель.' },
  { id: 3, title: 'Нейтронная звезда', description: 'Чайная ложка ее вещества весит миллиарды тонн.' },
  { id: 4, title: 'Сатурн', description: 'Его плотность меньше плотности воды.' },
  { id: 5, title: 'Луна', description: 'Удаляется от Земли на 3.8 см в год.' },
  { id: 6, title: 'Марс', description: 'На нём находится самая высокая гора Солнечной системы.' },
  { id: 7, title: 'Венера', description: 'Вращается вокруг своей оси в обратную сторону.' },
  { id: 8, title: 'Меркурий', description: 'Самая близкая к Солнцу планета.' },
];

export default function CardsControlled() {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  const filtered = initialCards.filter(c => {
    const q = query.toLowerCase();
    return c.title.toLowerCase().includes(q) || c.description.toLowerCase().includes(q);
  });

  function clear() {
    setQuery('');
    inputRef.current?.focus();
  }

  return (
    <section>
      <h2>Карточки (контролируемый фильтр)</h2>
      <input
        ref={inputRef}
        value={query}
        onChange={e => setQuery(e.target.value)}
        placeholder="Фильтр..."
      />
      <button onClick={clear}>Очистить</button>
      <CardList cards={filtered} />
    </section>
  );
}