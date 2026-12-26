export default function Greeting({ name, wasChanged }) {
    return wasChanged
      ? <p>Привет! У тебя поменялось имя, теперь ты... {name}! О_О</p>
      : <p>Привет, {name}!</p>;
  }