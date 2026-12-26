import Card from './Card';

export default function CardList({ cards }) {
  if (cards.length === 0) return <p>Ничего не найдено</p>;

  return (
    <div className="card-list">
      {cards.map(c => (
        <Card key={c.id} title={c.title} description={c.description} background={c.background} />
      ))}
    </div>
  );
}