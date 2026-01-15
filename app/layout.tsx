// Added React import to fix 'Cannot find namespace React' error
import React from 'react';
import './globals.css';
import { CartProvider } from '../lib/context';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export const metadata = {
  title: 'Gamikey - Marketplace Tài Khoản Cao Cấp',
  description: 'Thế giới tài khoản số và phần mềm bản quyền',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi" className="dark">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/icon?family=Material+Icons+Round" rel="stylesheet" />
      </head>
      <body className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 transition-colors duration-300">
        <CartProvider>
          <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-grow">
              {children}
            </main>
            <Footer />
            <button 
              className="fixed bottom-6 right-6 z-50 bg-primary text-white w-14 h-14 rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all"
              title="Support Chat"
            >
              <span className="material-icons-round text-3xl">chat</span>
            </button>
          </div>
        </CartProvider>
      </body>
    </html>
  );
}