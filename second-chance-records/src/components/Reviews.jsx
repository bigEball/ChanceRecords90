const REVIEWS = [
  { text: "Best record shop in Portland, hands down. Tasha's notes on the bins are the best part — she turned me on to three albums I never would have found on my own.", name: 'Marcus T.', location: 'Portland, OR' },
  { text: "I was nervous to walk in anywhere after everything I'd been through. Tasha made me feel like a person again. I go in every Saturday now just to flip through the jazz section.", name: 'Darnell W.', location: 'Portland, OR' },
  { text: "Every record I've bought here is immaculate. The ultrasonic cleaning is no joke. Plus the prices are way more fair than anywhere else in town.", name: 'Sarah K.', location: 'SE Portland' },
  { text: "My daughter and I come here every weekend. She loves the listening stations and I love that she's growing up around real music. This place is special.", name: 'Amy R.', location: 'NW Portland' },
  { text: "Tasha helped Constructing Hope with a fundraiser last month. She's not just running a business, she's building a community. Portland needs more places like this.", name: 'James L.', location: 'N Portland' },
  { text: "Found a mint condition pressing of Bitches Brew here for $30. That alone would make this a five-star shop. The vibe and mission are just a bonus.", name: 'Kevin P.', location: 'Beaverton, OR' },
];

function Stars() {
  return (
    <div className="flex gap-1 mb-3">
      {[...Array(5)].map((_, i) => (
        <svg key={i} className="w-4 h-4 text-terra" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Reviews() {
  return (
    <section id="reviews" className="py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12 fade-in">
          <h2 className="font-serif text-4xl font-bold mb-3">Community Love</h2>
          <p className="text-ink/60">What our neighbors are saying about Second Chance Records.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {REVIEWS.map((r, i) => (
            <div key={i} className="bg-cream-100 rounded-2xl p-6 fade-in">
              <Stars />
              <p className="text-sm text-ink/70 italic mb-4">"{r.text}"</p>
              <p className="text-sm font-semibold">{r.name}</p>
              <p className="text-xs text-ink/40">{r.location}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-8 fade-in">
          <a href="https://www.google.com/maps/place/Second+Chance+Records" target="_blank" rel="noopener noreferrer"
            className="text-terra font-medium hover:underline">See more reviews on Google &rarr;</a>
        </div>
      </div>
    </section>
  );
}
