import React, { useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { DataProvider } from './context/DataContext';
import { ThemeProvider } from './context/ThemeContext';
import { ADMIN_SECRET_PATH } from './lib/supabase';
import { RouteSeoHead } from './components/RouteSeoHead';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ViewerAuthModal } from './components/ViewerAuthModal';
import { HomePage } from './pages/HomePage';
import { LibraryPage } from './pages/LibraryPage';
import { LibraryDetailPage } from './pages/LibraryDetailPage';
import { CoursesPage } from './pages/CoursesPage';
import { AdminPage } from './pages/AdminPage';

export function App() {
  const [viewerAuthOpen, setViewerAuthOpen] = useState(false);

  return (
    <ThemeProvider>
      <BrowserRouter>
        <DataProvider>
          <RouteSeoHead />
          <div className="min-h-screen flex flex-col">
            <Navbar onOpenViewerAuth={() => setViewerAuthOpen(true)} />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/library" element={<LibraryPage />} />
                <Route path="/library/:slug" element={<LibraryDetailPage />} />
                <Route path="/courses" element={<CoursesPage />} />
                <Route path={ADMIN_SECRET_PATH} element={<AdminPage />} />
                <Route path="*" element={<HomePage />} />
              </Routes>
            </main>
            <Footer />
          </div>
          <ViewerAuthModal open={viewerAuthOpen} onClose={() => setViewerAuthOpen(false)} />
        </DataProvider>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
