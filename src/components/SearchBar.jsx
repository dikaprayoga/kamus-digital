import { useState, useEffect, useRef } from 'react';

export default function SearchBar({ onSearch, history }) {
  const [query, setQuery] = useState('');
  const [showHistory, setShowHistory] = useState(false);
  const inputRef = useRef(null);
  const containerRef = useRef(null);

  // Focus input on Ctrl+K (or Cmd+K)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Close history dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setShowHistory(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
      setShowHistory(false);
      inputRef.current?.blur();
    }
  };

  const handleHistoryItemClick = (word) => {
    setQuery(word);
    onSearch(word);
    setShowHistory(false);
  };

  const handleClear = () => {
    setQuery('');
    inputRef.current?.focus();
  };

  return (
    <div className="search-container" ref={containerRef}>
      <form onSubmit={handleSubmit} className="search-form">
        <div className="search-input-wrapper">
          {/* Search Icon */}
          <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>

          <input
            ref={inputRef}
            type="text"
            className="search-input"
            placeholder="Cari kata bahasa Inggris..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setShowHistory(true);
            }}
            onFocus={() => setShowHistory(true)}
            aria-label="Cari kata"
          />

          {/* Clear Button */}
          {query && (
            <button
              type="button"
              className="clear-btn"
              onClick={handleClear}
              aria-label="Hapus pencarian"
              title="Hapus"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          )}

          {/* Shortcut Badge */}
          <span className="shortcut-badge" title="Tekan Ctrl+K untuk mencari">
            Ctrl+K
          </span>
        </div>

        <button type="submit" className="search-submit-btn">
          Cari
        </button>
      </form>

      {/* History Dropdown */}
      {showHistory && history && history.length > 0 && (
        <div className="history-dropdown animate-fade-in">
          <div className="history-header">Pencarian Terakhir</div>
          <ul className="history-list">
            {history.map((word, idx) => (
              <li key={`${word}-${idx}`} className="history-item">
                <button
                  type="button"
                  onClick={() => handleHistoryItemClick(word)}
                  className="history-item-btn"
                >
                  <svg className="history-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                  <span>{word}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
