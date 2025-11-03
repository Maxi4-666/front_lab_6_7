// src/components/MyList.jsx
import React from 'react';

export default function MyList() {
  const data = [1, 2, 3, 4, 5];
  return (
    <ul>
      {data.map((n) => <li key={n}>Listitem {n}</li>)}
    </ul>
  );
}
