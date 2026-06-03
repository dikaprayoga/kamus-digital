export default function ErrorState({ errorData, searchedWord }) {
  const title = errorData?.title || 'Kata Tidak Ditemukan';
  const message = errorData?.message || `Kami tidak dapat menemukan definisi untuk "${searchedWord}".`;
  const resolution = errorData?.resolution || 'Periksa kembali ejaan Anda atau coba cari kata lain.';

  return (
    <div className="error-card glass-card animate-fade-in" role="alert">
      <div className="error-icon-wrapper">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <path d="m15 9-6 6M9 9l6 6" />
        </svg>
      </div>
      <h2 className="error-title serif-text">{title}</h2>
      <p className="error-message">{message}</p>
      <p className="error-resolution">{resolution}</p>
    </div>
  );
}
