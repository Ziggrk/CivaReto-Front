// src/router/AppRouter.tsx

import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from '../components/Header';
import BusList from './BusList';
import BusDetail from './BusDetail';

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Header />
      
      <main className="container mx-auto p-6"> 
        <Routes>
          <Route path="/" element={<BusList />} />
          <Route
            path="/bus/:id"
            element={
              <BusDetail />
            }
          />
          <Route path="*" element={<h1>404 | Página No Encontrada</h1>} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}