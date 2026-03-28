export default function Visit() {
  return (
    <section id="visit" className="py-20 px-4 bg-cream-100">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12 fade-in">
          <h2 className="font-serif text-4xl font-bold mb-3">Visit Us</h2>
          <p className="text-ink/60">We're located in the heart of Portland, ready for you to browse, listen, and connect.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Map + Building */}
          <div className="space-y-6 fade-in">
            <div className="rounded-2xl overflow-hidden shadow-sm h-64">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2795.5!2d-122.5963!3d45.5228!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x5495a0f1b4e4b5e7%3A0x0!2s5744+E+Burnside+St%2C+Portland%2C+OR+97215!5e0!3m2!1sen!2sus!4v1"
                width="100%" height="100%" style={{ border: 0 }} allowFullScreen="" loading="lazy"
                referrerPolicy="no-referrer-when-downgrade" title="Second Chance Records location" />
            </div>

            {/* Building illustration */}
            <div className="bg-cream-50 rounded-2xl p-6">
              <p className="text-sm font-medium text-center mb-4 text-ink/60">How to find us</p>
              <svg viewBox="0 0 400 220" className="w-full max-w-md mx-auto" xmlns="http://www.w3.org/2000/svg">
                <rect x="0" y="180" width="400" height="40" fill="#dddad5" rx="2" />
                <line x1="30" y1="200" x2="80" y2="200" stroke="#e8e6e3" strokeWidth="3" strokeLinecap="round" />
                <line x1="120" y1="200" x2="170" y2="200" stroke="#e8e6e3" strokeWidth="3" strokeLinecap="round" />
                <line x1="210" y1="200" x2="260" y2="200" stroke="#e8e6e3" strokeWidth="3" strokeLinecap="round" />
                <line x1="300" y1="200" x2="350" y2="200" stroke="#e8e6e3" strokeWidth="3" strokeLinecap="round" />
                <text x="200" y="215" textAnchor="middle" fill="#262626" fontSize="9" fontFamily="Inter" opacity="0.4">E BURNSIDE ST</text>
                <rect x="20" y="100" width="80" height="80" fill="#e8e6e3" rx="3" />
                <rect x="35" y="115" width="20" height="20" fill="#dddad5" rx="1" />
                <rect x="65" y="115" width="20" height="20" fill="#dddad5" rx="1" />
                <rect x="35" y="145" width="20" height="20" fill="#dddad5" rx="1" />
                <rect x="65" y="145" width="20" height="20" fill="#dddad5" rx="1" />
                <rect x="120" y="50" width="160" height="130" fill="#d16a47" rx="4" />
                <rect x="120" y="46" width="160" height="8" fill="#b8593c" rx="3" />
                <rect x="140" y="58" width="120" height="28" fill="#fbfaf9" rx="3" />
                <text x="200" y="71" textAnchor="middle" fill="#d16a47" fontSize="8" fontWeight="700" fontFamily="Inter">SECOND CHANCE</text>
                <text x="200" y="81" textAnchor="middle" fill="#262626" fontSize="6" fontFamily="Inter">RECORDS</text>
                <rect x="135" y="95" width="35" height="35" fill="#fbfaf9" rx="2" opacity="0.9" />
                <rect x="230" y="95" width="35" height="35" fill="#fbfaf9" rx="2" opacity="0.9" />
                <line x1="152.5" y1="95" x2="152.5" y2="130" stroke="#dddad5" strokeWidth="1" />
                <line x1="135" y1="112.5" x2="170" y2="112.5" stroke="#dddad5" strokeWidth="1" />
                <line x1="247.5" y1="95" x2="247.5" y2="130" stroke="#dddad5" strokeWidth="1" />
                <line x1="230" y1="112.5" x2="265" y2="112.5" stroke="#dddad5" strokeWidth="1" />
                <circle cx="152" cy="112" r="8" fill="#262626" opacity="0.3" />
                <circle cx="152" cy="112" r="3" fill="#fbfaf9" opacity="0.3" />
                <circle cx="248" cy="112" r="8" fill="#262626" opacity="0.3" />
                <circle cx="248" cy="112" r="3" fill="#fbfaf9" opacity="0.3" />
                <rect x="182" y="120" width="36" height="60" fill="#b8593c" rx="2" />
                <rect x="185" y="123" width="30" height="30" fill="#fbfaf9" rx="1" opacity="0.7" />
                <circle cx="211" cy="155" r="2" fill="#fbfaf9" />
                <rect x="188" y="128" width="24" height="10" fill="#d16a47" rx="2" />
                <text x="200" y="136" textAnchor="middle" fill="#fbfaf9" fontSize="5" fontWeight="600" fontFamily="Inter">OPEN</text>
                <text x="200" y="170" textAnchor="middle" fill="#fbfaf9" fontSize="5" fontFamily="Inter" opacity="0.8">Suite 104</text>
                <polygon points="118,90 282,90 275,100 125,100" fill="#b8593c" opacity="0.5" />
                <text x="200" y="30" textAnchor="middle" fill="#d16a47" fontSize="10" fontWeight="600" fontFamily="Inter">WE'RE HERE!</text>
                <line x1="200" y1="33" x2="200" y2="44" stroke="#d16a47" strokeWidth="2" markerEnd="url(#arrowhead)" />
                <defs><marker id="arrowhead" markerWidth="6" markerHeight="4" refX="0" refY="2" orient="auto"><polygon points="0 0, 6 2, 0 4" fill="#d16a47" /></marker></defs>
                <rect x="300" y="110" width="80" height="70" fill="#e8e6e3" rx="3" />
                <rect x="315" y="125" width="20" height="20" fill="#dddad5" rx="1" />
                <rect x="345" y="125" width="20" height="20" fill="#dddad5" rx="1" />
                <rect x="330" y="155" width="20" height="25" fill="#dddad5" rx="1" />
              </svg>
            </div>
          </div>

          {/* Store info */}
          <div className="space-y-6 fade-in">
            <div className="bg-cream-50 rounded-2xl p-8 space-y-6">
              <InfoBlock
                icon={<><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></>}
                title="Hours">
                <div className="text-sm space-y-1 text-ink/70">
                  <div className="flex justify-between"><span>Monday - Wednesday</span><span className="text-ink/40">Closed</span></div>
                  <div className="flex justify-between"><span>Thursday - Sunday</span><span>12:00 PM - 8:00 PM</span></div>
                </div>
              </InfoBlock>

              <hr className="border-cream-300" />

              <InfoBlock
                icon={<><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></>}
                title="Location">
                <p className="text-sm text-ink/70">5744 E Burnside St, Suite 104<br />Portland, OR 97215</p>
                <a href="https://maps.google.com/?q=5744+E+Burnside+St+Suite+104+Portland+OR+97215" target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-terra text-sm font-medium mt-2 hover:underline">
                  Open in Google Maps &rarr;
                </a>
              </InfoBlock>

              <hr className="border-cream-300" />

              <InfoBlock
                icon={<><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><path d="M3 9h18"/><path d="M9 3v18"/></>}
                title="Parking">
                <p className="text-sm text-ink/70">Street parking is available on E Burnside and adjacent side streets.</p>
              </InfoBlock>

              <hr className="border-cream-300" />

              <InfoBlock
                icon={<><circle cx="16" cy="4" r="1"/><path d="m18 19 1-7-6 1"/><path d="m5 8 3-3 5.5 3-2.36 3.5"/><path d="M4.24 14.5a5 5 0 0 0 6.88 6"/><path d="M13.76 17.5a5 5 0 0 0-6.88-6"/></>}
                title="Accessibility">
                <p className="text-sm text-ink/70">Our shop is wheelchair accessible with a ramp at the main entrance.</p>
              </InfoBlock>

              <hr className="border-cream-300" />

              <InfoBlock
                icon={<><path d="M9 5H2v7l6.29 6.29a1 1 0 0 0 1.42 0l5.58-5.58a1 1 0 0 0 0-1.42L9 5Z"/><path d="M6 9.01V9"/></>}
                title="We Buy Records">
                <p className="text-sm text-ink/70">Got vinyl you want to sell? Bring it in! We buy used records Thursday through Sunday during store hours.</p>
              </InfoBlock>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoBlock({ icon, title, children }) {
  return (
    <div>
      <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
        <svg className="w-5 h-5 text-terra" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">{icon}</svg>
        {title}
      </h3>
      {children}
    </div>
  );
}
