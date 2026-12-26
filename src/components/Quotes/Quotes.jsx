import { useEffect, useState } from 'react';
import QuoteCard from './QuoteCard';
import CategorySelect from './CategorySelect';

export default function Quotes() {
  const [quote, setQuote] = useState(null);
  const [category, setCategory] = useState('');
  const [status, setStatus] = useState('loading'); // 'loading' | 'error' | 'ready'
  const [error, setError] = useState('');
  const [requestId, setRequestId] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    let cancelled = false;

    async function load() {
      setStatus('loading');
      setError('');
      try {
        let url;
        if (requestId === 0) {
          url = '/api/quoteoftheday';
        } else {
          url = '/api/randomquotes' + (category ? `?categories=${category}` : '');
        }

        const res = await fetch(url, { signal: controller.signal });
        if (!res.ok) throw new Error(`Ошибка ${res.status}`);

        const data = await res.json();
        if (cancelled) return;

        const item = Array.isArray(data) ? data[0] : data;
        setQuote(item);
        setStatus('ready');
      } catch (err) {
        if (err.name === 'AbortError') return;
        if (cancelled) return;
        setError(err.message || 'Ошибка загрузки');
        setStatus('error');
      }
    }

    load();

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [category, requestId]);

  function handleRandom() {
    setCategory('');
    setRequestId(id => id + 1);
  }

  function handleCategory(value) {
    setCategory(value);
    setRequestId(id => id + 1);
  }

  return (
    <section>
      <h2>Цитаты</h2>

      <CategorySelect value={category} onChange={handleCategory} />
      <button onClick={handleRandom}>Получить случайную цитату</button>

      {status === 'loading' && <p>Загрузка...</p>}
      {status === 'error' && (
        <div>
          <p>{error}</p>
          <button onClick={() => setRequestId(id => id + 1)}>Повторить</button>
        </div>
      )}
      {status === 'ready' && quote && <QuoteCard quote={quote} />}
    </section>
  );
}