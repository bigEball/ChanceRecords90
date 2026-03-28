const VALUES = [
  { num: '01', title: 'Music First', desc: 'Treating every record and every person with respect.' },
  { num: '02', title: 'Empathy', desc: 'Leading with kindness and understanding, always.' },
  { num: '03', title: 'Community', desc: 'Connecting our neighborhood through music and support.' },
  { num: '04', title: 'Care', desc: 'Every record cleaned, every person welcomed.' },
];

const PARTNERS = [
  { name: 'Central City Concern', url: 'https://www.centralcityconcern.org/', desc: 'Comprehensive services including housing, healthcare, and employment for people experiencing homelessness and addiction.' },
  { name: 'Constructing Hope', url: 'https://constructinghope.org/', desc: 'Pre-apprenticeship construction training program helping people build new careers and new lives.' },
  { name: 'Mercy Corps NW', url: 'https://www.mercycorpsnw.org/', desc: 'Financial services and business development to help people achieve economic independence.' },
  { name: 'Metropolitan Public Defender', url: 'https://www.mpdlaw.com/', desc: 'Friendly, non-judgmental legal help for individuals navigating the justice system.' },
  { name: 'WorkSource Portland', url: 'https://www.worksourceoregon.org/', desc: 'Job training, placement, and career development resources for job seekers at all stages.' },
  { name: 'Record Relief', url: 'https://www.recordrelief.org/', desc: 'Legal assistance to help people clear their records and access new opportunities.' },
];

export default function Mission() {
  return (
    <section id="mission" className="py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16 fade-in">
          <h2 className="font-serif text-4xl font-bold mb-3">Our Values</h2>
          <p className="text-ink/60 max-w-xl mx-auto">We believe in the power of sound to connect us all.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {VALUES.map((v) => (
            <div key={v.num} className="text-center p-6 fade-in">
              <div className="text-3xl mb-3 font-serif text-terra font-bold">{v.num}</div>
              <h3 className="font-semibold text-lg mb-2">{v.title}</h3>
              <p className="text-sm text-ink/60">{v.desc}</p>
            </div>
          ))}
        </div>

        {/* Second Chances */}
        <div className="bg-cream-100 rounded-3xl p-8 sm:p-12 fade-in">
          <div className="text-center mb-10">
            <h3 className="font-serif text-3xl font-bold mb-3">Second Chances</h3>
            <p className="text-ink/60 max-w-2xl mx-auto">Everyone deserves a fresh start. We believe that people coming home face significant barriers like work, housing, and transportation, but with the right support, rebuilding trust and community is possible.</p>
          </div>

          <h4 className="font-semibold text-lg mb-6 text-center">Second Chance Community Resources</h4>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
            {PARTNERS.map((p) => (
              <a key={p.name} href={p.url} target="_blank" rel="noopener noreferrer"
                className="bg-cream-50 rounded-xl p-5 hover:shadow-md transition-shadow group">
                <h5 className="font-semibold group-hover:text-terra transition-colors">{p.name}</h5>
                <p className="text-sm text-ink/60 mt-1">{p.desc}</p>
              </a>
            ))}
          </div>

          <div className="bg-cream-50 rounded-xl p-6 text-center">
            <h4 className="font-semibold text-lg mb-2">How to Help</h4>
            <p className="text-sm text-ink/60 max-w-2xl mx-auto mb-2">If you're a business owner, consider fair chance hiring practices. Giving someone a job is one of the most powerful ways to support reentry and reduce recidivism.</p>
            <p className="text-sm text-ink/60 max-w-2xl mx-auto">Many of the organizations listed above rely on volunteer support and donations. Consider giving your time or resources to groups like Constructing Hope or Mercy Corps NW.</p>
          </div>

          <p className="text-xs text-ink/30 text-center mt-6">This page is for information purposes only and does not constitute legal advice. Please contact the organizations directly for specific assistance.</p>
        </div>
      </div>
    </section>
  );
}
