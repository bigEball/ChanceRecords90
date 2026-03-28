import { useState, useEffect } from 'react';

const APIFY_DATASET = import.meta.env.VITE_APIFY_DATASET || '';
const APIFY_TOKEN = import.meta.env.VITE_APIFY_TOKEN || '';

const FILTERS = [
  { key: 'all', label: 'All Posts' },
  { key: 'event', label: 'Events' },
  { key: 'listing', label: 'New Records' },
  { key: 'update', label: 'Updates' },
];

function categorizePost(post) {
  const text = ((post.caption || '') + ' ' + (post.hashtags || []).join(' ')).toLowerCase();
  if (/event|pizza|come|live|celebrate|party|show|spinning/.test(text)) return 'event';
  if (/buytherecord|newarrivals|new arrivals|vinylfordays|just in|new stock/.test(text)) return 'listing';
  return 'update';
}

function timeAgo(ts) {
  const diff = Date.now() - new Date(ts).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return mins + 'm ago';
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return hrs + 'h ago';
  const days = Math.floor(hrs / 24);
  if (days < 7) return days + 'd ago';
  return Math.floor(days / 7) + 'w ago';
}

export default function InstagramFeed() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(
          `https://api.apify.com/v2/datasets/${APIFY_DATASET}/items?token=${APIFY_TOKEN}&format=json`
        );
        if (!res.ok) throw new Error('Apify API ' + res.status);
        const data = await res.json();
        const profile = data[0];
        if (!profile?.latestPosts?.length) {
          setLoading(false);
          return;
        }
        setPosts(profile.latestPosts.map((p) => ({ ...p, _category: categorizePost(p) })));
        setLoading(false);
      } catch {
        setError(true);
        setLoading(false);
      }
    })();
  }, []);

  const filtered = filter === 'all' ? posts : posts.filter((p) => p._category === filter);

  return (
    <section id="instagram" className="py-20 px-4 bg-cream-100">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-4 fade-in">
          <h2 className="font-serif text-4xl font-bold mb-3">Latest from the Shop</h2>
          <p className="text-ink/60 max-w-xl mx-auto">
            Fresh off the 'gram. Updates, events, and new arrivals from{' '}
            <a href="https://www.instagram.com/second_chance_recordspdx/" target="_blank" rel="noopener noreferrer"
              className="text-terra hover:underline">@second_chance_recordspdx</a>
          </p>
        </div>

        {/* Filter tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-8 fade-in">
          {FILTERS.map((f) => (
            <button key={f.key} onClick={() => setFilter(f.key)}
              className={`filter-btn px-4 py-2 rounded-full text-sm font-medium border border-cream-300 bg-cream-50 hover:bg-terra hover:text-white hover:border-terra transition-colors ${filter === f.key ? 'active' : ''}`}>
              {f.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {loading && (
            <div className="col-span-full text-center py-12">
              <svg className="w-8 h-8 mx-auto mb-3 text-terra animate-spin" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M21 12a9 9 0 1 1-6.219-8.56" />
              </svg>
              <p className="text-ink/50">Loading feed&hellip;</p>
            </div>
          )}
          {error && !loading && (
            <div className="col-span-full text-center py-12">
              <p className="text-ink/50">Couldn't load the feed right now.</p>
              <a href="https://www.instagram.com/second_chance_recordspdx/" target="_blank" rel="noopener noreferrer"
                className="text-terra text-sm hover:underline mt-2 inline-block">Visit us on Instagram &rarr;</a>
            </div>
          )}
          {!loading && !error && filtered.length === 0 && (
            <div className="col-span-full text-center py-8">
              <p className="text-ink/50">No posts in this category yet.</p>
            </div>
          )}
          {filtered.map((post, i) => {
            const caption = (post.caption || '').substring(0, 120) + ((post.caption || '').length > 120 ? '...' : '');
            const thumb = post.displayUrl || '';
            const proxiedThumb = thumb ? `https://wsrv.nl/?url=${encodeURIComponent(thumb)}&w=400&h=400&fit=cover&output=webp` : '';
            const isVideo = post.type === 'Video';
            const cat = post._category;

            return (
              <a key={i} href={post.url} target="_blank" rel="noopener noreferrer"
                className="group relative rounded-xl overflow-hidden bg-cream-200 aspect-square block">
                {proxiedThumb && (
                  <img src={proxiedThumb} alt={caption} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" />
                )}
                {cat === 'event' && (
                  <span className="absolute top-2 left-2 bg-terra text-white text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full">Event</span>
                )}
                {cat === 'listing' && (
                  <span className="absolute top-2 left-2 bg-ink text-white text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full">New Record</span>
                )}
                {isVideo && (
                  <div className="absolute top-2 right-2 bg-black/50 text-white rounded-full w-6 h-6 flex items-center justify-center">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><polygon points="5 3 19 12 5 21 5 3" /></svg>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3">
                  <p className="text-white text-xs leading-snug line-clamp-3">{caption}</p>
                  <div className="flex items-center gap-3 mt-2 text-white/70 text-[11px]">
                    <span>{post.likesCount || 0} likes</span>
                    <span>{timeAgo(post.timestamp)}</span>
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
