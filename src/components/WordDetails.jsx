import { useState } from 'react';

export default function WordDetails({ data, isBookmarked, onToggleBookmark, onSearch }) {
  const [isPlaying, setIsPlaying] = useState(false);

  if (!data) return null;

  const { word, phonetic, phonetics, meanings, sourceUrls } = data;

  // Find the first valid audio URL
  const audioObject = phonetics?.find((p) => p.audio && p.audio.trim() !== '');
  const audioUrl = audioObject ? audioObject.audio : null;

  // Normalize audio URL (handling protocols like "//ssl.gstatic.com")
  const getFullAudioUrl = (url) => {
    if (!url) return '';
    if (url.startsWith('//')) {
      return `https:${url}`;
    }
    return url;
  };

  const handlePlayAudio = () => {
    if (!audioUrl) return;
    
    setIsPlaying(true);
    const fullUrl = getFullAudioUrl(audioUrl);
    const audio = new Audio(fullUrl);
    
    audio.play()
      .then(() => {
        // Stop playing animation when audio ends
        audio.onended = () => setIsPlaying(false);
      })
      .catch((err) => {
        console.error('Gagal memutar audio:', err);
        setIsPlaying(false);
      });
  };

  return (
    <div className="word-details-card glass-card animate-fade-in">
      {/* Header: Word & Actions */}
      <div className="word-header-row">
        <div>
          <h1 className="word-title serif-text">{word}</h1>
          {phonetic && <p className="word-phonetic serif-text">{phonetic}</p>}
        </div>
        
        <div className="word-actions">
          {/* Audio Button */}
          {audioUrl && (
            <button
              type="button"
              className={`audio-btn ${isPlaying ? 'playing' : ''}`}
              onClick={handlePlayAudio}
              title="Putar pengucapan"
              aria-label="Putar pengucapan audio"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                <path className="audio-wave wave-1" d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                <path className="audio-wave wave-2" d="M19.07 4.93a10 10 0 0 1 0 14.14" />
              </svg>
            </button>
          )}

          {/* Bookmark Button */}
          <button
            type="button"
            className={`bookmark-btn ${isBookmarked ? 'active' : ''}`}
            onClick={() => onToggleBookmark(word)}
            title={isBookmarked ? 'Hapus dari bookmark' : 'Simpan ke bookmark'}
            aria-label={isBookmarked ? 'Hapus kata ini dari bookmark' : 'Simpan kata ini ke bookmark'}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Divider */}
      <div className="word-divider"></div>

      {/* Meanings */}
      <div className="meanings-container">
        {meanings?.map((meaning, index) => (
          <section key={`${meaning.partOfSpeech}-${index}`} className="meaning-section">
            {/* Part of speech header */}
            <div className="pos-header-row">
              <h2 className="pos-title">{meaning.partOfSpeech}</h2>
              <div className="pos-line"></div>
            </div>

            {/* Definitions */}
            <div className="definitions-block">
              <h3 className="section-subtitle">Definisi</h3>
              <ul className="definition-list">
                {meaning.definitions?.map((def, idx) => (
                  <li key={idx} className="definition-item">
                    <p className="definition-text">{def.definition}</p>
                    {def.example && (
                      <blockquote className="definition-example serif-text">
                        "{def.example}"
                      </blockquote>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            {/* Synonyms & Antonyms (if available in meaning) */}
            {meaning.synonyms && meaning.synonyms.length > 0 && (
              <div className="tags-block">
                <h3 className="tags-subtitle">Sinonim:</h3>
                <div className="tags-container">
                  {meaning.synonyms.map((syn) => (
                    <button
                      key={syn}
                      type="button"
                      className="tag-btn synonym-tag"
                      onClick={() => onSearch(syn)}
                    >
                      {syn}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {meaning.antonyms && meaning.antonyms.length > 0 && (
              <div className="tags-block">
                <h3 className="tags-subtitle">Antonim:</h3>
                <div className="tags-container">
                  {meaning.antonyms.map((ant) => (
                    <button
                      key={ant}
                      type="button"
                      className="tag-btn antonym-tag"
                      onClick={() => onSearch(ant)}
                    >
                      {ant}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </section>
        ))}
      </div>

      {/* Source Link */}
      {sourceUrls && sourceUrls.length > 0 && (
        <div className="word-source-block">
          <span className="source-label">Sumber:</span>
          <div className="source-links">
            {sourceUrls.map((url, idx) => (
              <a
                key={idx}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="source-link"
              >
                {url}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3" />
                </svg>
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
