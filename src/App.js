import React from 'react';
import Header from './Header';
import UserCard from './UserCard';
import Counter from './Counter'; // 👈 import it

function App() {
  return (
    <div className="App">
      <Header />
      <UserCard name="Simrah Tariq" role="Volunteer" />
      <UserCard name="Sarah" role="React Developer" />
      <Counter /> {/* 👈 render the counter */}
    </div>
  );
}

export default App;

