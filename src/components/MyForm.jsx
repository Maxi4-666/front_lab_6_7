// src/components/MyForm.jsx
import React, { useState } from 'react';

export default function MyForm() {
  const [text, setText] = useState('');

  const handleChange = (e) => setText(e.target.value);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`You typed: ${text}`);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input type="text" value={text} onChange={handleChange} placeholder="Type something"/>
      <button type="submit">Submit</button>
    </form>
  );
}
