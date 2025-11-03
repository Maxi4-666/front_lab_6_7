import React from 'react';
import Counter from './components/Counter';
import MyForm from './components/MyForm';
import MyList from './components/MyList';
import MyTable from './components/MyTable';

function App() {
  return (
    <div style={{ padding: 20, fontFamily: 'Arial' }}>
      <h1>Lab 7 — React examples</h1>
      <section><h2>Counter</h2><Counter/></section>
      <section><h2>Form</h2><MyForm/></section>
      <section><h2>List</h2><MyList/></section>
      <section><h2>Table</h2><MyTable/></section>
    </div>
  );
}

export default App;
