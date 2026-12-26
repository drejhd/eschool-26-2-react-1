import Header from './components/Header';
import Container from './components/Container/Container';
import BookOrder from './components/BookOrder/BookOrder';
import CardsControlled from './components/Cards/CardsControlled';
import CardsUncontrolled from './components/Cards/CardsUncontrolled';
import Timer from './components/Timer/Timer';
import Quotes from './components/Quotes/Quotes';
import './App.css';

export default function App() {
  return (
    <div className="app">
      <Header />
      <Container />
      <BookOrder />
      <CardsControlled />
      <CardsUncontrolled />
      <Timer />
      <Quotes />
    </div>
  );
}