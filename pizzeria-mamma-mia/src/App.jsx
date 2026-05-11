import { useState } from 'react';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Register from './components/Register';
import Login from './components/Login';
import Cart from './components/Cart';
import Pizza from './components/Pizza';
import Footer from './components/Footer';

function App() {
  const [page, setPage] = useState('home');
  const [selectedPizzaId, setSelectedPizzaId] = useState('p001');

  return (
    <>
      <Navbar setPage={setPage} />

      {page === 'home' && (
        <Home
          setPage={setPage}
          setSelectedPizzaId={setSelectedPizzaId}
        />
      )}

      {page === 'login' && <Login />}
      {page === 'register' && <Register />}
      {page === 'cart' && <Cart />}
      {page === 'pizza' && <Pizza pizzaId={selectedPizzaId} />}

      <Footer />
    </>
  );
}

export default App;