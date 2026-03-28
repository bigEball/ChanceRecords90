import { useState } from 'react';
import { VinylLogo } from './VinylSvg';

const NAV_LINKS = [
  { href: '#shop', label: 'Shop' },
  { href: '#events', label: 'Events' },
  { href: '#instagram', label: 'Feed' },
  { href: '#about', label: 'About' },
  { href: '#mission', label: 'Mission' },
  { href: '#visit', label: 'Visit' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar({ cartCount, onToggleCart }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-cream-50/90 backdrop-blur-md border-b border-cream-300/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2 group">
            <span className="group-hover:rotate-45 transition-transform duration-500 inline-block">
              <VinylLogo size={36} />
            </span>
            <span className="font-serif font-bold text-lg text-ink">SCR</span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6 text-sm font-medium">
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href} className="hover:text-terra transition-colors">{l.label}</a>
            ))}
            <CartButton count={cartCount} onClick={onToggleCart} />
          </div>

          {/* Mobile */}
          <div className="flex items-center gap-2 md:hidden">
            <CartButton count={cartCount} onClick={onToggleCart} />
            <button onClick={() => setMenuOpen(!menuOpen)} className="p-2 rounded-lg hover:bg-cream-100 transition-colors" aria-label="Toggle menu">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`mobile-menu md:hidden ${menuOpen ? 'open' : ''}`}>
          <div className="py-3 space-y-1 border-t border-cream-300">
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)}
                className="block px-3 py-2 rounded-lg hover:bg-cream-100 text-sm font-medium">
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}

function CartButton({ count, onClick }) {
  return (
    <button onClick={onClick} className="relative p-2 rounded-lg hover:bg-cream-100 transition-colors" aria-label="Open cart">
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
      </svg>
      {count > 0 && (
        <span className="absolute -top-1 -right-1 w-5 h-5 bg-terra text-white text-xs font-bold rounded-full flex items-center justify-center">
          {count}
        </span>
      )}
    </button>
  );
}
