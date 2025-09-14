
import React, { useState } from 'react';
import './styles/App.css';
import SearchBar from './components/SearchBar';
import Card from './components/Card';
import data from './data/dummyData.json';

function App() {
  const [query, setQuery] = useState("");

  const filteredData = data.filter(item =>
    item.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="app">
      <h1>Search UI Assignment</h1>
      <SearchBar query={query} setQuery={setQuery} />
      <div className="card-container">
        {filteredData.map(item => (
          <Card key={item.id} title={item.title} description={item.description} />
        ))}
      </div>
    </div>
  );
}

export default App;
