import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Items from './Items';
import ItemDetail from './ItemDetail';
import { DataProvider } from '../state/DataContext';
import Navigation from '../components/Navigation';

function App() {
  return (
    <DataProvider>
      <Navigation />
      <main style={{ minHeight: 'calc(100vh - 80px)', backgroundColor: '#f9fafb' }}>
        <Routes>
          <Route path="/" element={<Items />} />
          <Route path="/items/:id" element={<ItemDetail />} />
        </Routes>
      </main>
    </DataProvider>
  );
}

export default App;
