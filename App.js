import React, { useState } from 'react';
import './App.css';

function App() {
  const [longUrl, setLongUrl] = useState('');
  const [shortUrl, setShortUrl] = useState('');

  const generateShortCode = () => {
    return Math.random().toString(36).substring(2, 8);
  };

  const handleShorten = () => {
    if (!longUrl) {
      alert('Please enter a URL');
      return;
    }

    try {
      new URL(longUrl);
    } catch {
      alert('Invalid URL');
      return;
    }

    const code = generateShortCode();
    const short = `${window.location.origin}/${code}`;
    setShortUrl(short);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(shortUrl).then(() => {
      alert('Short URL copied to clipboard!');
    });
  };

  return (
    <div className="container">
      <h1>React URL Shortener</h1>
      <input
        type="text"
        placeholder="Enter long URL"
        value={longUrl}
        onChange={(e) => setLongUrl(e.target.value)}
      />
      <button onClick={handleShorten}>Shorten</button>

      {shortUrl && (
        <div className="result">
          <p>Short URL:</p>
          <input type="text" readOnly value={shortUrl} />
          <button onClick={copyToClipboard}>Copy</button>
        </div>
      )}
    </div>
  );
}

export default App;