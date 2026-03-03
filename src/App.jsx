import './App.css';
import { useState, useEffect } from 'react';

function App() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          "https://bookish-doodle-g47p9q5r4rprfvp74-5000.app.github.dev/books"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch books");
        }

        const data = await response.json();
        setBooks(data.books);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const formatPrice = (price) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(price);
  };

  const addToCart = () => {
    setCartCount(cartCount + 1);
  };

  if (loading) {
    return <div className="center">Loading...</div>;
  }

  if (error) {
    return <div className="center">Error: {error}</div>;
  }

  return (
    <div className="app">
      <header className="header">
        <h1>Anime E-Book Store</h1>
        <div className="cart">🛒 {cartCount}</div>
      </header>

      <div className="grid">
        {books.map((b) => (
          <div className="card" key={b.id}>
            <div className="image-wrapper">
              <img src={b.image_url} alt={b.title} />
              <span className="price">{formatPrice(b.price)}</span>
            </div>

            <div className="content">
              <h3>{b.title}</h3>
              <p>{b.author}</p>
              <button onClick={addToCart}>Add to Cart</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
