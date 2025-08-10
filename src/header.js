import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [timeLeft, setTimeLeft] = useState(10); // Start with 10 seconds
  const [cardNumber, setCardNumber] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvc, setCvc] = useState('');
  const [alertShown, setAlertShown] = useState(false); // Track if alert has been shown

  useEffect(() => {
    // Only start the interval if timeLeft is greater than 0
    if (timeLeft <= 0) {
      if (!alertShown) {
        window.alert('Payment unsuccessful'); // Show alert when timer reaches 0
        setAlertShown(true); // Prevent multiple alerts
      }
      return;
    }

    const timerId = setInterval(() => {
      setTimeLeft((prevTime) => prevTime - 1);
    }, 1000);

    // Cleanup interval on component unmount or when timeLeft reaches 0
    return () => clearInterval(timerId);
  }, [timeLeft, alertShown]); // Include alertShown to re-run effect if needed

  // Format time to MM:SS
  const formatTime = (seconds) => {
    const minutes = String(Math.floor(seconds / 60)).padStart(2, '0');
    const secs = String(seconds % 60).padStart(2, '0');
    return `${minutes}:${secs}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Payment submitted:', { cardNumber, expiryDate, cvc });
  };

  return (
    <div className="app-container">
      <nav className="navbar">
        <div className="logo">PayEase</div>
        <ul className="nav-links">
          <li>Overview</li>
          <li>Transactions</li>
          <li>Reports</li>
          <li>Customers</li>
          <li>Balance</li>
        </ul>
        <div className="profile-icon">👤</div>
      </nav>

      <div className="payment-container">
        <h2>Pay with Card</h2>
        <p className="amount-due">Total amount due: $125.00</p>
        <p>Time left: {formatTime(timeLeft)}</p>

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <input
              type="text"
              placeholder="Card number"
              value={cardNumber}
              onChange={(e) => setCardNumber(e.target.value)}
              className="input-field"
            />
          </div>

          <div className="input-group">
            <input
              type="text"
              placeholder="MM/YY"
              value={expiryDate}
              onChange={(e) => setExpiryDate(e.target.value)}
              className="input-field half"
            />
            <input
              type="text"
              placeholder="CVC"
              value={cvc}
              onChange={(e) => setCvc(e.target.value)}
              className="input-field half"
            />
          </div>

          <button type="submit" className="pay-button" disabled={timeLeft <= 0}>
            Pay $125.00
          </button>
        </form>

        <p className="security-note">Secured by SSL encryption</p>
      </div>
    </div>
  );
}

export default App;