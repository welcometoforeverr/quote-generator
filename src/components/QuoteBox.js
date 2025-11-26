import React from 'react';
import './QuoteBox.css';

const QuoteBox = ({ currentQuote, getRandomQuote, color }) => {
  const handleNewQuote = () => {
    getRandomQuote();
  };

  const handleCopyQuote = async () => {
    try {
      const quoteText = `"${currentQuote.text}" - ${currentQuote.author}`;
      await navigator.clipboard.writeText(quoteText);
      alert('Цитата скопирована в буфер обмена!');
    } catch (err) {
      console.error('Ошибка копирования: ', err);
      // Fallback для старых браузеров
      const textArea = document.createElement('textarea');
      textArea.value = `"${currentQuote.text}" - ${currentQuote.author}`;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      alert('Цитата скопирована!');
    }
  };

  return (
    <div id="quote-box" className="quote-box">
      <div className="quote-content">
        <p 
          id="text" 
          className="quote-text"
          style={{ color: color }}
        >
          "{currentQuote.text}"
        </p>
        <p 
          id="author" 
          className="quote-author"
          style={{ color: color }}
        >
          - {currentQuote.author}
        </p>
      </div>
      <div className="quote-actions">
        <button
          id="new-quote"
          onClick={handleNewQuote}
          className="new-quote-button"
          style={{ backgroundColor: color }}
        >
          Новая цитата
        </button>
        <button
          onClick={handleCopyQuote}
          className="copy-button"
          style={{ backgroundColor: color }}
          title="Скопировать цитату"
        >
          📋
        </button>
      </div>
    </div>
  );
};

export default QuoteBox;