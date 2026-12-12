import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { NovelProvider } from './context/NovelContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import BackToTop from './components/common/BackToTop';
import HomePage from './pages/HomePage';
import ReadChapterPage from './pages/ReadChapterPage';
import BookmarksPage from './pages/BookmarksPage';
import StudioPage from './pages/StudioPage';
import NotFoundPage from './pages/NotFoundPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

function AppShell() {
  const { pathname } = useLocation();
  const isReaderRoute = pathname.startsWith('/baca');

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF7F2] text-[#292323]">
      {!isReaderRoute && <Navbar />}
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/baca" element={<ReadChapterPage />} />
          <Route path="/baca/:slug" element={<ReadChapterPage />} />
          <Route path="/bookmark" element={<BookmarksPage />} />
          <Route path="/kelola" element={<StudioPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      {!isReaderRoute && <Footer />}
      <BackToTop />
    </div>
  );
}

export default function App() {
  return (
    <NovelProvider>
      <BrowserRouter>
        <ScrollToTop />
        <AppShell />
      </BrowserRouter>
    </NovelProvider>
  );
}
