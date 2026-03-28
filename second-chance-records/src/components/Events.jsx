import { events } from '../data/events';

export default function Events() {
  return (
    <section id="events" className="py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12 fade-in">
          <h2 className="font-serif text-4xl font-bold mb-3">Community Events</h2>
          <p className="text-ink/60">Connect with neighbors, discover local art, and support the community.</p>
          <p className="text-sm text-ink/40 mt-2">Event list updated monthly</p>
        </div>

        <div className="space-y-4">
          {events.map((event, i) => (
            <div key={i} className="bg-cream-100 rounded-2xl p-6 flex flex-col sm:flex-row gap-4 items-start fade-in">
              <div className="bg-terra text-white rounded-xl p-3 text-center min-w-[70px]">
                <div className="text-2xl font-bold leading-none">{event.day}</div>
                <div className="text-xs uppercase tracking-wide mt-1">{event.month}</div>
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-lg">{event.title}</h3>
                <p className="text-ink/60 text-sm mt-1">{event.description}</p>
                <p className="text-sm text-ink/40 mt-2">{event.location}</p>
              </div>
              {event.link ? (
                <a href={event.link} target="_blank" rel="noopener noreferrer"
                  className="text-terra text-sm font-medium hover:underline whitespace-nowrap">
                  Learn more &rarr;
                </a>
              ) : (
                <span className="text-terra text-sm font-medium whitespace-nowrap">Free admission</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
