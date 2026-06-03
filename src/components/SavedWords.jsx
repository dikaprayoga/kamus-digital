import { useState } from 'react';
import ThemeToggle from './ThemeToggle';

export default function SavedWords({ 
  bookmarks, 
  history, 
  onSearch, 
  onRemoveBookmark, 
  onClearHistory,
  theme,
  setTheme
}) {
  const [activeTab, setActiveTab] = useState('bookmarks'); // 'bookmarks' or 'history'

  return (
    <aside className="sidebar">
      {/* Brand Header */}
      <div className="brand-container">
        <div className="brand-logo">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z" />
            <path d="M6 6h10M6 10h10M6 14h6" />
          </svg>
          <span className="brand-name">LexiFlow</span>
        </div>
        <ThemeToggle theme={theme} setTheme={setTheme} />
      </div>

      {/* Navigation tabs */}
      <div className="sidebar-tabs">
        <button
          type="button"
          className={`sidebar-tab ${activeTab === 'bookmarks' ? 'active' : ''}`}
          onClick={() => setActiveTab('bookmarks')}
        >
          Disimpan ({bookmarks.length})
        </button>
        <button
          type="button"
          className={`sidebar-tab ${activeTab === 'history' ? 'active' : ''}`}
          onClick={() => setActiveTab('history')}
        >
          Riwayat ({history.length})
        </button>
      </div>

      {/* Tabs Content */}
      <div className="sidebar-content">
        {activeTab === 'bookmarks' ? (
          <div className="tab-pane animate-fade-in">
            {bookmarks.length === 0 ? (
              <div className="empty-state">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" />
                </svg>
                <p>Belum ada kata disimpan</p>
                <span>Klik ikon bookmark untuk menyimpan kata.</span>
              </div>
            ) : (
              <ul className="word-list">
                {bookmarks.map((word) => (
                  <li key={word} className="word-item">
                    <button
                      type="button"
                      className="word-link-btn"
                      onClick={() => onSearch(word)}
                    >
                      {word}
                    </button>
                    <button
                      type="button"
                      className="remove-item-btn"
                      onClick={() => onRemoveBookmark(word)}
                      title="Hapus dari bookmark"
                      aria-label={`Hapus ${word} dari bookmark`}
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
                      </svg>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ) : (
          <div className="tab-pane animate-fade-in">
            <div className="pane-header">
              <span>Aktivitas Pencarian</span>
              {history.length > 0 && (
                <button
                  type="button"
                  className="clear-all-btn"
                  onClick={onClearHistory}
                >
                  Bersihkan
                </button>
              )}
            </div>
            
            {history.length === 0 ? (
              <div className="empty-state">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                <p>Riwayat masih kosong</p>
                <span>Kata yang Anda cari akan muncul di sini.</span>
              </div>
            ) : (
              <ul className="word-list">
                {history.map((word, idx) => (
                  <li key={`${word}-${idx}`} className="word-item">
                    <button
                      type="button"
                      className="word-link-btn"
                      onClick={() => onSearch(word)}
                    >
                      {word}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </aside>
  );
}
