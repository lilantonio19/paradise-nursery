import { useState } from 'react';
import AboutUs from './AboutUs.jsx';
import ProductList from './ProductList.jsx';
import './App.css';

function App() {
  // 'home' = landing page, 'plants' = product listing, 'cart' = shopping cart
  const [page, setPage] = useState('home');

  const navigate = (nextPage) => {
    setPage(nextPage);
    window.scrollTo(0, 0);
  };

  if (page !== 'home') {
    return <ProductList page={page} onNavigate={navigate} />;
  }

  return (
    <main className="landing-page">
      <div className="landing-content">
        <section className="landing-hero">
          <h1>Paradise Nursery</h1>
          <button type="button" className="get-started-button" onClick={() => navigate('plants')}>
            Get Started
          </button>
        </section>
        <AboutUs />
      </div>
    </main>
  );
}

export default App;
