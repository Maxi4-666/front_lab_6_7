// src/components/Counter.jsx
import React, { useState, useEffect } from 'react';
import useTitle from './useTitle';

export default function Counter() {
  const [count, setCount] = useState(0);

  // пример useEffect: лог в консоль при изменении count
  useEffect(() => {
    console.log('Counter value is now', count);
  }, [count]);

  // пример кастомного хука — обновляем title
  useTitle(`Clicked ${count} times`);

  return (
    <div>
      <p>Counter = {count}</p>
      <button onClick={() => setCount(prev => prev + 1)}>Increment</button>
    </div>
  );
}
