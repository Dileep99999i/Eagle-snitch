import React, { useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { AppointmentPage } from './pages/AppointmentPage';

export type Page = 'home' | 'shop' | 'appointment';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'shop':
        return <ShopPage onNavigate={setCurrentPage} />;
      case 'appointment':
        return <AppointmentPage />;
      case 'home':
      default:
        return <HomePage onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header onNavigate={setCurrentPage} />
      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8">
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
}

export default App;