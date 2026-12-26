import { useState } from 'react';
import Greeting from './Greeting';
import NameChangeButton from './NameChangeButton';

const NAMES = ['Аня', 'Борис', 'Вера', 'Глеб', 'Даша', 'Егор'];

function pickRandom(exclude) {
  let next;
  do {
    next = NAMES[Math.floor(Math.random() * NAMES.length)];
  } while (next === exclude);
  return next;
}

export default function Container() {
  const [name, setName] = useState(() => pickRandom());
  const [wasChanged, setWasChanged] = useState(false);

  function handleChange() {
    setName(prev => pickRandom(prev));
    setWasChanged(true);
  }

  return (
    <section>
      <Greeting name={name} wasChanged={wasChanged} />
      <NameChangeButton onNameChange={handleChange} />
    </section>
  );
}