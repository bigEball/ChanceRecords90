export default function CartPanel({ open, cart, onToggle, onRemove, onClear }) {
  const total = cart.reduce((sum, item) => sum + (item.price || 0), 0);

  return (
    <div className={`cart-overlay fixed inset-0 z-[60] bg-black/40 ${open ? 'open' : ''}`} onClick={onToggle}>
      <div className="cart-panel absolute top-0 right-0 h-full w-full max-w-md bg-cream-50 shadow-2xl flex flex-col" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-cream-300">
          <h2 className="font-serif text-xl font-bold">Your Cart</h2>
          <button onClick={onToggle} className="p-2 rounded-lg hover:bg-cream-100 transition-colors" aria-label="Close cart">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-16">
              <svg className="w-16 h-16 text-cream-300 mb-4" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
              </svg>
              <p className="text-ink/50 font-medium">Your cart is empty</p>
              <p className="text-ink/40 text-sm mt-1">Browse records and add them here</p>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="flex gap-3 py-3 border-b border-cream-200 last:border-0">
                <div className="w-16 h-16 rounded-lg overflow-hidden bg-cream-200 flex-shrink-0">
                  {item.thumb ? (
                    <img src={item.thumb} alt="" className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <svg className="w-8 h-8 opacity-20" viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" fill="#262626" /><circle cx="50" cy="50" r="8" fill="#fbfaf9" /></svg>
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-semibold leading-snug line-clamp-1">{item.title || 'Untitled'}</h4>
                  {item.artist && <p className="text-xs text-ink/60 line-clamp-1">{item.artist}</p>}
                  <div className="flex items-center gap-3 mt-1">
                    {item.price > 0 && <span className="text-sm font-bold text-terra">${item.price.toFixed(0)}</span>}
                    <a href={item.url || '#'} target="_blank" rel="noopener noreferrer" className="text-xs text-terra hover:underline">Buy on Discogs</a>
                  </div>
                </div>
                <button onClick={() => onRemove(item.id)} className="self-start p-1 rounded hover:bg-cream-200 transition-colors flex-shrink-0" aria-label="Remove">
                  <svg className="w-4 h-4 text-ink/40 hover:text-terra" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="border-t border-cream-300 px-6 py-4">
            <div className="flex items-center justify-between mb-4">
              <span className="font-semibold text-lg">Total</span>
              <span className="font-bold text-xl text-terra">${total.toFixed(0)}</span>
            </div>
            <p className="text-xs text-ink/50 mb-3">Items will be purchased individually on Discogs. Prices may vary.</p>
            <button onClick={onClear}
              className="w-full border-2 border-ink/20 text-ink py-2 rounded-lg font-medium hover:border-terra hover:text-terra transition-colors text-sm">
              Clear Cart
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
