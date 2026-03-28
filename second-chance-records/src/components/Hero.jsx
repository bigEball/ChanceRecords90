import { VinylDecoration } from './VinylSvg';

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16">
      <VinylDecoration className="absolute -right-32 -top-32 w-96 h-96 opacity-5" />
      <VinylDecoration className="absolute -left-48 -bottom-48 w-[500px] h-[500px] opacity-5" />

      <div className="text-center px-4 max-w-3xl mx-auto fade-in">
        {/* Logo Mark */}
        <div className="mb-8 inline-block">
          <svg width="80" height="80" viewBox="0 0 80 80">
            <circle cx="40" cy="40" r="38" fill="#d16a47" />
            <circle cx="40" cy="40" r="28" fill="none" stroke="#fbfaf9" strokeWidth="0.5" opacity="0.6" />
            <circle cx="40" cy="40" r="20" fill="none" stroke="#fbfaf9" strokeWidth="0.5" opacity="0.6" />
            <circle cx="40" cy="40" r="12" fill="none" stroke="#fbfaf9" strokeWidth="0.5" opacity="0.6" />
            <circle cx="40" cy="40" r="6" fill="#fbfaf9" />
            <circle cx="40" cy="40" r="2" fill="#d16a47" />
          </svg>
        </div>

        <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl font-bold text-ink leading-tight mb-4">
          Second Chance<br />Records
        </h1>
        <p className="text-lg sm:text-xl text-ink/70 font-light mb-3 max-w-xl mx-auto">
          Second chances for humans and hi-fi.
        </p>
        <p className="text-base text-ink/50 mb-2">Portland, Oregon</p>
        <p className="inline-block bg-terra/10 text-terra font-semibold text-sm px-4 py-1.5 rounded-full mb-10">
          Yep, we buy used records!
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="https://www.discogs.com/seller/SecondChance_Records/profile" target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-terra text-white px-8 py-3 rounded-full font-medium hover:bg-terra-dark transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M9 5H2v7l6.29 6.29a1 1 0 0 0 1.42 0l5.58-5.58a1 1 0 0 0 0-1.42L9 5Z" />
              <path d="M6 9.01V9" />
            </svg>
            Shop on Discogs
          </a>
          <a href="#events" className="inline-flex items-center justify-center gap-2 border-2 border-ink/20 text-ink px-8 py-3 rounded-full font-medium hover:border-terra hover:text-terra transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            Events
          </a>
          <a href="#visit" className="inline-flex items-center justify-center gap-2 border-2 border-ink/20 text-ink px-8 py-3 rounded-full font-medium hover:border-terra hover:text-terra transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            Visit the Shop
          </a>
        </div>
      </div>
    </section>
  );
}
