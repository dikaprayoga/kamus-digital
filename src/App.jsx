import { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar';
import SavedWords from './components/SavedWords';
import SkeletonLoader from './components/SkeletonLoader';
import ErrorState from './components/ErrorState';
import WordDetails from './components/WordDetails';
import './App.css';

export default function App() {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('lexiflow_theme');
    if (saved) return saved;
    const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    return isDark ? 'dark' : 'light';
  });

  const [bookmarks, setBookmarks] = useState(() => {
    const saved = localStorage.getItem('lexiflow_bookmarks');
    return saved ? JSON.parse(saved) : [];
  });

  const [history, setHistory] = useState(() => {
    const saved = localStorage.getItem('lexiflow_history');
    return saved ? JSON.parse(saved) : [];
  });

  const [searchedWord, setSearchedWord] = useState('');
  const [definitionData, setDefinitionData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errorData, setErrorData] = useState(null);

  // Synchronize theme to document body
  useEffect(() => {
    document.body.className = '';
    if (theme !== 'light') {
      document.body.classList.add(theme);
    }
    localStorage.setItem('lexiflow_theme', theme);
  }, [theme]);

  const fetchWord = async (word) => {
    if (!word || word.trim() === '') return;
    const cleanWord = word.trim();
    
    setIsLoading(true);
    setErrorData(null);
    setSearchedWord(cleanWord);
    
    try {
      const res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(cleanWord.toLowerCase())}`);
      
      if (res.status === 404) {
        const errorJson = await res.json();
        setErrorData(errorJson);
        setDefinitionData(null);
      } else if (!res.ok) {
        throw new Error('Gagal mengambil data dari server.');
      } else {
        const data = await res.json();
        setDefinitionData(data[0]); // store the first entry mapping
        
        // Add word to search history
        setHistory((prev) => {
          const filtered = prev.filter((w) => w.toLowerCase() !== cleanWord.toLowerCase());
          const newHistory = [cleanWord, ...filtered].slice(0, 15);
          localStorage.setItem('lexiflow_history', JSON.stringify(newHistory));
          return newHistory;
        });
      }
    } catch {
      setErrorData({
        title: 'Kesalahan Koneksi',
        message: 'Tidak dapat terhubung ke server kamus.',
        resolution: 'Silakan periksa koneksi internet Anda atau coba lagi beberapa saat.'
      });
      setDefinitionData(null);
    } finally {
      setIsLoading(false);
    }
  };

  const handleToggleBookmark = (wordToBookmark) => {
    setBookmarks((prev) => {
      let updated;
      if (prev.includes(wordToBookmark)) {
        updated = prev.filter((w) => w !== wordToBookmark);
      } else {
        updated = [...prev, wordToBookmark];
      }
      localStorage.setItem('lexiflow_bookmarks', JSON.stringify(updated));
      return updated;
    });
  };

  const handleRemoveBookmark = (wordToRemove) => {
    setBookmarks((prev) => {
      const updated = prev.filter((w) => w !== wordToRemove);
      localStorage.setItem('lexiflow_bookmarks', JSON.stringify(updated));
      return updated;
    });
  };

  const handleClearHistory = () => {
    setHistory([]);
    localStorage.removeItem('lexiflow_history');
  };

  return (
    <div className="app-container">
      {/* Sidebar: brand, theme, history, bookmarks */}
      <SavedWords
        bookmarks={bookmarks}
        history={history}
        onSearch={fetchWord}
        onRemoveBookmark={handleRemoveBookmark}
        onClearHistory={handleClearHistory}
        theme={theme}
        setTheme={setTheme}
      />

      {/* Main Content Area */}
      <main className="main-content">
        <header className="dashboard-header">
          <h1 className="serif-text">Kamus Digital</h1>
          <p className="dashboard-tagline">Temukan definisi, pengucapan, dan relasi kata bahasa Inggris</p>
        </header>

        {/* Search Input */}
        <SearchBar onSearch={fetchWord} history={history} />

        {/* Results Sections */}
        {isLoading && <SkeletonLoader />}
        
        {!isLoading && errorData && (
          <ErrorState errorData={errorData} searchedWord={searchedWord} />
        )}

        {!isLoading && !errorData && definitionData && (
          <WordDetails
            data={definitionData}
            isBookmarked={bookmarks.includes(definitionData.word)}
            onToggleBookmark={handleToggleBookmark}
            onSearch={fetchWord}
          />
        )}

        {/* Landing Page Layout (when no word is searched and not loading/error) */}
        {!isLoading && !errorData && !definitionData && (
          <div className="landing-container animate-fade-in">
            <div className="welcome-card">
              <h2 className="welcome-title serif-text">Selamat Datang di LexiFlow</h2>
              <p className="welcome-desc">
                Cari kata apa saja dalam bahasa Inggris untuk mendapatkan definisi lengkap, 
                cara pengucapan bersuara, sinonim, antonim, dan contoh penggunaannya.
              </p>

              <div className="features-grid">
                <div className="feature-item">
                  <div className="feature-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10" />
                      <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                      <line x1="12" y1="17" x2="12.01" y2="17" />
                    </svg>
                  </div>
                  <h3 className="feature-title">Pencarian Cepat</h3>
                  <p className="feature-text">Gunakan shortcut Ctrl+K untuk fokus pencarian secara instan.</p>
                </div>

                <div className="feature-item">
                  <div className="feature-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                  </div>
                  <h3 className="feature-title">Bookmark Kata</h3>
                  <p className="feature-text">Simpan kosakata penting agar dapat diakses kembali dengan mudah.</p>
                </div>

                <div className="feature-item">
                  <div className="feature-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10" />
                      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                      <path d="M2 12h20" />
                    </svg>
                  </div>
                  <h3 className="feature-title">Interaktif</h3>
                  <p className="feature-text">Klik pada kata sinonim atau antonim untuk mencari kata tersebut.</p>
                </div>
              </div>
            </div>

            {/* Word of the Day (Kata Hari Ini) */}
            <div 
              className="word-of-the-day-card" 
              onClick={() => fetchWord('serendipity')}
              title="Klik untuk mencari kata ini"
            >
              <span className="wotd-label">Kata Hari Ini</span>
              <div className="wotd-header">
                <h3 className="wotd-word serif-text">serendipity</h3>
                <span className="wotd-phonetic serif-text">/ˌserənˈdipədē/</span>
              </div>
              <p className="wotd-meaning">
                Kemampuan atau kejadian menemukan hal-hal yang menyenangkan atau berharga secara kebetulan atau tidak terduga.
              </p>
              <div className="wotd-prompt">
                <span>Cari definisi lengkap</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
