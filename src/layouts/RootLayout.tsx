import React from 'react';
import { Outlet } from 'react-router-dom';
import { Header, Footer } from '../components';

const RootLayout: React.FC = () => {
  return (
    <div className="app-layout">
      <Header />
      <main className="main-content">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default RootLayout;
