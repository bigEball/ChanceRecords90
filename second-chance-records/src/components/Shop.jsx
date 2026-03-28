import { useState, useEffect } from 'react';
import { VinylPlaceholder } from './VinylSvg';

const DISCOGS_USER = 'SecondChance_Records';
const PER_PAGE = 20;

const GENRE_LINKS = [
  { label: 'Rock', genre: 'Rock' },
  { label: 'Jazz', genre: 'Jazz' },
  { label: 'Soul', genre: 'Soul' },
  { label: 'Electronic', genre: 'Electronic' },
  { label: 'Funk / Soul', genre: 'Funk+%2F+Soul' },
  { label: 'Psych Rock', genre: 'Rock&style=Psychedelic+Rock' },
];

function shortCondition(c) {
  if (!c) return '';
  const map = {
    'Mint (M)': 'M', 'Near Mint (NM or M-)': 'NM', 'Very Good Plus (VG+)': 'VG+',
    'Very Good (VG)': 'VG', 'Good Plus (G+)': 'G+', 'Good (G)': 'G',
    'Fair (F)': 'F', 'Poor (P)': 'P',
  };
  return map[c] || c;
}

function parseListing(listing) {
  const rel = listing.release || {};
  const desc = rel.description || '';
  const parts = desc.split(' - ');
  const artist = parts.length > 1 ? parts[0].trim() : '';
  const rest = parts.length > 1 ? parts.slice(1).join(' - ').trim() : desc;
  const title = rest.replace(/\s*\(.*$/, '') || 'Untitled';
  const thumb = rel.thumbnail || '';
  const priceVal = listing.price ? parseFloat(listing.price.value) : 0;
  const cond = shortCondition(listing.condition);
  const format = rel.format || '';
  const url = listing.uri
    ? 'https://www.discogs.com' + listing.uri
    : 'https://www.discogs.com/seller/SecondChance_Records/profile';
  return { id: listing.id, title, artist, thumb, price: priceVal, cond, format, url };
}

function RecordCard({ record, isInCart, onAddToCart }) {
  return (
    <div className="record-card bg-cream-50 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      <div className="aspect-square bg-gradient-to-br from-cream-200 to-cream-300 relative flex items-center justify-center overflow-hidden">
        {record.thumb ? (
          <img src={record.thumb} alt={record.title} className="w-full h-full object-cover" loading="lazy" />
        ) : (
          <VinylPlaceholder className="w-24 h-24 opacity-15" />
        )}
        {record.cond && (
          <span className="absolute top-3 right-3 bg-white/90 text-ink text-xs font-semibold px-2 py-1 rounded-full">
            {record.cond}
          </span>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-sm leading-snug line-clamp-2">{record.title}</h3>
        {record.artist && <p className="text-ink/60 text-sm mt-0.5 line-clamp-1">{record.artist}</p>}
        <div className="flex items-center justify-between mt-3">
          <span className="text-xs text-ink/40 uppercase tracking-wide line-clamp-1 max-w-[60%]">{record.format}</span>
          {record.price > 0 && <span className="font-bold text-terra">${record.price.toFixed(0)}</span>}
        </div>
        <a href={record.url} target="_blank" rel="noopener noreferrer"
          className="mt-3 block text-center bg-terra text-white text-sm py-2 rounded-lg hover:bg-terra-dark transition-colors">
          Buy on Discogs
        </a>
        {isInCart ? (
          <span className="mt-2 block w-full text-center border-2 border-terra text-terra text-sm py-2 rounded-lg font-medium cursor-default">
            In Cart
          </span>
        ) : (
          <button onClick={() => onAddToCart(record)}
            className="mt-2 block w-full text-center border-2 border-ink/20 text-ink text-sm py-2 rounded-lg font-medium hover:border-terra hover:text-terra transition-colors">
            Add to Cart
          </button>
        )}
      </div>
    </div>
  );
}

export default function Shop({ isInCart, onAddToCart }) {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    loadInventory(1);
  }, []);

  async function loadInventory(pageNum) {
    if (pageNum === 1) setLoading(true);
    try {
      const res = await fetch(
        `https://api.discogs.com/users/${DISCOGS_USER}/inventory?sort=listed&sort_order=desc&per_page=${PER_PAGE}&page=${pageNum}`
      );
      if (!res.ok) throw new Error('Discogs API returned ' + res.status);
      const data = await res.json();
      setTotalPages(data.pagination?.pages || 1);
      const parsed = (data.listings || []).map(parseListing);
      setRecords((prev) => (pageNum === 1 ? parsed : [...prev, ...parsed]));
      setPage(pageNum);
      setLoading(false);
    } catch {
      setError(true);
      setLoading(false);
    }
  }

  return (
    <section id="shop" className="py-20 px-4 bg-cream-100">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 fade-in">
          <h2 className="font-serif text-4xl font-bold mb-3">Shop Our Records</h2>
          <p className="text-ink/60 max-w-xl mx-auto">Our inventory lives on Discogs. Browse by genre, or see what's currently for sale below.</p>
        </div>

        {/* Discogs CTA */}
        <div className="bg-cream-50 rounded-3xl p-8 sm:p-10 mb-14 fade-in">
          <div className="flex flex-col lg:flex-row items-center gap-8">
            <div className="flex-1 text-center lg:text-left">
              <h3 className="font-serif text-2xl font-bold mb-3">Browse the Full Catalog on Discogs</h3>
              <p className="text-ink/60 mb-6">Our complete inventory lives on Discogs — thousands of records across every genre, with detailed grading and photos.</p>
              <a href="https://www.discogs.com/seller/SecondChance_Records/profile" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-ink text-white px-6 py-3 rounded-full font-medium hover:bg-ink/80 transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                  <polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" />
                </svg>
                Browse All on Discogs
              </a>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-sm">
              {GENRE_LINKS.map((g) => (
                <a key={g.label}
                  href={`https://www.discogs.com/seller/SecondChance_Records/profile?genre=${g.genre}`}
                  target="_blank" rel="noopener noreferrer"
                  className="px-4 py-2 rounded-full border border-cream-300 bg-cream-100 text-center hover:bg-terra hover:text-white hover:border-terra transition-colors font-medium">
                  {g.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Live inventory */}
        <div className="mb-6 fade-in">
          <h3 className="font-serif text-2xl font-bold text-center mb-2">What's For Sale</h3>
          <p className="text-ink/60 text-center text-sm mb-8">Live from our Discogs store. Click any record to buy.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {loading && (
            <div className="col-span-full text-center py-16">
              <svg className="w-10 h-10 mx-auto mb-4 text-terra animate-spin" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M21 12a9 9 0 1 1-6.219-8.56" />
              </svg>
              <p className="text-ink/50">Loading inventory from Discogs&hellip;</p>
            </div>
          )}
          {error && !loading && (
            <div className="col-span-full text-center py-16">
              <p className="text-ink/50 mb-4">Couldn't load inventory right now.</p>
              <a href="https://www.discogs.com/seller/SecondChance_Records/profile" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-terra font-medium hover:underline">
                Browse our Discogs store directly &rarr;
              </a>
            </div>
          )}
          {!loading && !error && records.length === 0 && (
            <div className="col-span-full text-center py-16">
              <h3 className="font-serif text-xl font-bold mb-2">New listings coming soon</h3>
              <p className="text-ink/50 max-w-md mx-auto mb-4">We're adding records to our online inventory. Check back soon.</p>
            </div>
          )}
          {records.map((r) => (
            <RecordCard key={r.id} record={r} isInCart={isInCart(r.id)} onAddToCart={onAddToCart} />
          ))}
        </div>

        {page < totalPages && !loading && (
          <div className="text-center mb-12">
            <button onClick={() => loadInventory(page + 1)}
              className="inline-flex items-center gap-2 border-2 border-ink/20 text-ink px-8 py-3 rounded-full font-medium hover:border-terra hover:text-terra transition-colors">
              Load More Records
            </button>
          </div>
        )}

        {/* Curated sections */}
        <div className="mt-6 grid sm:grid-cols-3 gap-6 fade-in">
          <a href="https://www.discogs.com/seller/SecondChance_Records/profile?sort=listed%2Cdesc" target="_blank" rel="noopener noreferrer"
            className="bg-cream-50 rounded-2xl p-6 text-center hover:shadow-md transition-shadow group">
            <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-terra/10 flex items-center justify-center">
              <svg className="w-6 h-6 text-terra" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M12 5v14" /><path d="M5 12h14" />
              </svg>
            </div>
            <h4 className="font-semibold text-lg group-hover:text-terra transition-colors">New Arrivals</h4>
            <p className="text-sm text-ink/60 mt-1">Fresh stock just added to the shelves.</p>
          </a>
          <a href="https://www.discogs.com/seller/SecondChance_Records/profile" target="_blank" rel="noopener noreferrer"
            className="bg-cream-50 rounded-2xl p-6 text-center hover:shadow-md transition-shadow group">
            <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-terra/10 flex items-center justify-center">
              <svg className="w-6 h-6 text-terra" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
              </svg>
            </div>
            <h4 className="font-semibold text-lg group-hover:text-terra transition-colors">Staff Picks</h4>
            <p className="text-sm text-ink/60 mt-1">Tasha's personal recommendations.</p>
          </a>
          <a href="https://www.discogs.com/seller/SecondChance_Records/profile" target="_blank" rel="noopener noreferrer"
            className="bg-cream-50 rounded-2xl p-6 text-center hover:shadow-md transition-shadow group">
            <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-terra/10 flex items-center justify-center">
              <svg className="w-6 h-6 text-terra" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" />
              </svg>
            </div>
            <h4 className="font-semibold text-lg group-hover:text-terra transition-colors">Local Artists</h4>
            <p className="text-sm text-ink/60 mt-1">Portland musicians and PNW labels.</p>
          </a>
        </div>
      </div>
    </section>
  );
}
