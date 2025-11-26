import React, { useState, useEffect } from 'react';
import QuoteBox from './components/QuoteBox';
import { quotes } from './data/quotes';
import './App.css';

function App() {
  const [currentQuote, setCurrentQuote] = useState(quotes[0]);
  const [color, setColor] = useState('#16a085');

  const getRandomColor = () => {
    const colors = [
      '#16a085', '#27ae60', '#2c3e50', '#f39c12', 
      '#e74c3c', '#9b59b6', '#FB6964', '#342224', 
      '#472E32', '#BDBB99', '#77B1A9', '#73A857'
    ];
    return colors[Math.floor(Math.random() * colors.length)];
  };

  const getRandomQuote = () => {
    let randomIndex;
    do {
      randomIndex = Math.floor(Math.random() * quotes.length);
    } while (quotes[randomIndex].text === currentQuote.text && quotes.length > 1);
    
    setCurrentQuote(quotes[randomIndex]);
    setColor(getRandomColor());
  };

  useEffect(() => {
    getRandomQuote();
  }, []);

  return (
    <div 
      className="app" 
      style={{ backgroundColor: color }}
    >
      <div className="container">
        <header className="header">
          <h1>Генератор случайных цитат</h1>
          <p>Нажмите на кнопку, чтобы получить новую вдохновляющую цитату</p>
        </header>
        
        <QuoteBox 
          currentQuote={currentQuote}
          getRandomQuote={getRandomQuote}
          color={color}
        />
        
        <footer className="footer">
          <p>Создано с помощью React</p>
        </footer>
      </div>
    </div>
  );
}

export default App;