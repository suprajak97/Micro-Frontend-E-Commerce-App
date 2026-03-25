import { ReactNode } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { ThemeProvider } from './context/ThemeContext';
import NavbarApp from './apps/NavbarApp';
import ProductListingApp from './apps/ProductListingApp';
import CartApp from './apps/CartApp';
import AboutApp from './apps/AboutApp';
import CategoriesApp from './apps/CategoriesApp';
import { motion, AnimatePresence } from 'motion/react';

const PageWrapper = ({ children }: { children: ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    transition={{ duration: 0.3 }}
  >
    {children}
  </motion.div>
);

export default function HostApp() {
  return (
    <ThemeProvider>
      <CartProvider>
        <Router>
          <div className="min-h-screen bg-white dark:bg-zinc-950 font-sans text-gray-900 dark:text-zinc-50 transition-colors duration-300">
            <NavbarApp />
          <main className="min-h-[calc(100vh-64px)]">
            <AnimatePresence mode="wait">
              <Routes>
                <Route
                  path="/"
                  element={
                    <PageWrapper>
                      <ProductListingApp />
                    </PageWrapper>
                  }
                />
                <Route
                  path="/cart"
                  element={
                    <PageWrapper>
                      <CartApp />
                    </PageWrapper>
                  }
                />
                <Route
                  path="/categories"
                  element={
                    <PageWrapper>
                      <CategoriesApp />
                    </PageWrapper>
                  }
                />
                <Route
                  path="/about"
                  element={
                    <PageWrapper>
                      <AboutApp />
                    </PageWrapper>
                  }
                />
              </Routes>
            </AnimatePresence>
          </main>
          
          <footer className="bg-gray-50 dark:bg-zinc-900 border-t border-gray-100 dark:border-zinc-800 py-12 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 text-center">
              <div className="flex items-center justify-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-black dark:bg-white rounded-lg flex items-center justify-center">
                  <span className="text-white dark:text-black font-bold text-xs">N</span>
                </div>
                <span className="font-bold tracking-tight text-gray-900 dark:text-white">NEXUS</span>
              </div>
              <p className="text-xs text-gray-400 dark:text-zinc-500 uppercase tracking-widest">
                © 2026 Nexus Modular Commerce. All rights reserved.
              </p>
            </div>
          </footer>
        </div>
      </Router>
    </CartProvider>
  </ThemeProvider>
  );
}
