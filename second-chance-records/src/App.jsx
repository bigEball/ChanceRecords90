import { useState } from 'react';
import { useCart } from './hooks/useCart';
import { useFadeIn } from './hooks/useFadeIn';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Shop from './components/Shop';
import Events from './components/Events';
import InstagramFeed from './components/InstagramFeed';
import About from './components/About';
import Mission from './components/Mission';
import Visit from './components/Visit';
import Reviews from './components/Reviews';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CartPanel from './components/CartPanel';
import ScrollToTop from './components/ScrollToTop';
import AdminPanel, { AdminLoginModal } from './components/AdminPanel';

export default function App() {
  const { cart, addToCart, removeFromCart, clearCart, isInCart } = useCart();
  const [cartOpen, setCartOpen] = useState(false);
  const [adminLoginOpen, setAdminLoginOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const fadeRef = useFadeIn();

  function toggleCart() {
    setCartOpen((prev) => !prev);
  }

  function handleAdminClick() {
    if (adminOpen) return;
    setAdminLoginOpen(true);
  }

  function handleAdminSuccess() {
    setAdminLoginOpen(false);
    setAdminOpen(true);
  }

  return (
    <div ref={fadeRef} className="bg-cream-50 text-ink font-sans leading-relaxed">
      <Navbar cartCount={cart.length} onToggleCart={toggleCart} />
      <Hero />
      <Shop isInCart={isInCart} onAddToCart={addToCart} />
      <Events />
      <InstagramFeed />
      <About />
      <Mission />
      <Visit />
      <Reviews />
      <Contact />
      <Footer onAdminClick={handleAdminClick} />
      <CartPanel open={cartOpen} cart={cart} onToggle={toggleCart} onRemove={removeFromCart} onClear={clearCart} />
      <ScrollToTop />
      <AdminLoginModal open={adminLoginOpen} onClose={() => setAdminLoginOpen(false)} onSuccess={handleAdminSuccess} />
      {adminOpen && <AdminPanel cart={cart} onClose={() => setAdminOpen(false)} />}
    </div>
  );
}
